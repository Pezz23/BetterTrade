// LE REGOLE DELL'EXPORT PER IL CONTABILE DI AROS (04/12/2026)
//
// Briefing: `AroS/briefing/da-applicare/export-bettertrade.md` (v2). Mattia:
// «lo scopo è automatizzare la lettura dei movimenti tipster, che sono tanti».
// Qui solo le regole, senza database: `scripts/prova-export-aros.js` le prova
// su eventi finti, `scripts/export-aros.js` le applica agli eventi veri.
//
// ⚠️⚠️ **Solo i soldi di MattiaP** (Mattia, 4/12: «dobbiamo passare solo i
// numeri di MattiaP»), dal **26/11/2026**. L'utente e la data stanno in
// `btscout/.env` (`AROS_UTENTE`, `AROS_DAL`), non nel codice.
// ⚠️ **Gli eventi vengono da `eventi_soldi`** (`app/sql/67`), cioè dal registro
// dei soldi dell'app: lo stesso calcolo, non una copia (regola del progetto).
// ⚠️ **Non tutto il registro è un risultato di gioco**: un trasferimento cassa ↔
// RTW resta dentro il conto Tipster e non entra; una correzione (soldi passati
// fra utenti, allineamenti) non è né ricavo né perdita e va **decisa da Mattia**.
// ⚠️ **L'id è per sempre**: il Contabile non registra due volte un id che ha già.
// Per questo un id esportato in un mese non può ricomparire in un altro (un
// passo a cui si toglie l'esito con la matita e si risegna cambia giorno).

export const INTESTAZIONE = 'id,data,tipo,categoria,importo,cosa';

const centesimi = (x) => Math.round(Number(x) * 100);
const euro = (c) => (c / 100).toFixed(2);

/** Il testo di `cosa`: niente virgole né «|», e i decimali col punto. */
export function pulisci(t) {
  return String(t)
    .replace(/(\d),(\d)/g, '$1.$2')
    .replace(/[,|"\r\n]+/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

/** Il mese (`aaaa-mm`) che contiene il giorno `aaaa-mm-gg`. */
export const meseDi = (giorno) => giorno.slice(0, 7);

/** Il mese prima di `aaaa-mm`. */
export function mesePrima(mese) {
  const [a, m] = mese.split('-').map(Number);
  return m === 1 ? `${a - 1}-12` : `${a}-${String(m - 1).padStart(2, '0')}`;
}

/** I mesi da `da` a `a` compresi, `aaaa-mm`. */
export function mesiFra(da, a) {
  const out = [];
  for (let x = a; x >= da; x = mesePrima(x)) out.unshift(x);
  return out;
}

/**
 * Traduce gli eventi di un mese nelle righe del CSV.
 *
 * `eventi`: righe di `eventi_soldi` con in più `giorno` (aaaa-mm-gg, ora di
 * Roma) e, per le slot, `giornata_id`. `lettera`: la lettera fissa
 * dell'utente nell'id. `utente`: l'unico `user_id` ammesso.
 *
 * Torna `{ righe, correzioni, errori }`: con un errore non si scrive niente.
 */
export function traduci(eventi, { utente, lettera }) {
  const righe = [], correzioni = [], errori = [];
  const trasferimenti = new Map();

  for (const e of eventi) {
    if (e.user_id !== utente) { errori.push(`una riga di un altro utente (${e.rif})`); continue; }
    const c = centesimi(e.importo);
    if (c === 0) continue;
    const numero = String(e.rif).slice(1);
    const riga = (id, tipo, cosa) => righe.push({ id: `bt-${id}-${lettera}`, data: e.giorno, tipo, categoria: '', importo: euro(c), cosa: pulisci(cosa) });

    switch (e.tipo) {
      case 'passo':
        riga(`passo-${numero}`, c > 0 ? 'ricavo' : 'perdita', `passo ${String(e.motivo ?? '').replace(/^[✓✗]\s*/, '')}`);
        break;
      case 'slot':
        if (e.giornata_id == null) { errori.push(`la giornata ${e.rif} non ha una riga in giornate`); break; }
        riga(`giornata-${e.giornata_id}`, c > 0 ? 'ricavo' : 'perdita', String(e.motivo ?? '').replace(/^Slot/, 'slot'));
        break;
      case 'deposito':
      case 'prelievo': {
        if ((e.tipo === 'deposito') !== (c > 0)) { errori.push(`${e.tipo} ${e.rif} col segno sbagliato (${euro(c)})`); break; }
        // in cassa sono movimenti, in RTW le ricariche di prima del banco
        const tabella = e.conto === 'rtw' ? 'ricarica' : 'mov';
        riga(`${tabella}-${numero}`, e.tipo === 'deposito' ? 'versamento' : 'prelievo', e.tipo);
        break;
      }
      case 'trasferimento': {
        const t = trasferimenti.get(e.rif) ?? { somma: 0, n: 0 };
        t.somma += c; t.n += 1;
        trasferimenti.set(e.rif, t);
        break;
      }
      case 'correzione':
        correzioni.push({ id: `bt-correzione-${e.rif}-${lettera}`, data: e.giorno, importo: euro(c), conto: e.conto, rif: e.rif });
        break;
      default:
        errori.push(`un tipo che l'export non conosce: «${e.tipo}» (${e.rif})`);
    }
  }

  // ⚠️ Un trasferimento cassa ↔ RTW sono due righe con lo stesso `rif` che fanno zero.
  for (const [rif, t] of trasferimenti) {
    if (t.n !== 2 || t.somma !== 0) errori.push(`il trasferimento ${rif} non torna: ${t.n} righe, somma ${euro(t.somma)}`);
  }

  const visti = new Set();
  for (const r of righe) {
    if (visti.has(r.id)) errori.push(`id doppio: ${r.id}`);
    visti.add(r.id);
  }
  righe.sort((a, b) => a.data.localeCompare(b.data) || a.id.localeCompare(b.id));
  return { righe, correzioni, errori };
}

/** Il CSV, con la prima riga esatta. */
export function csv(righe) {
  return [INTESTAZIONE, ...righe.map(r => [r.id, r.data, r.tipo, r.categoria, r.importo, r.cosa].join(','))].join('\n') + '\n';
}

/** Rilegge un CSV scritto da `csv()`. */
export function leggiCsv(testo) {
  const [testa, ...corpo] = testo.trim().split('\n');
  if (testa !== INTESTAZIONE) throw new Error('intestazione diversa');
  return corpo.filter(Boolean).map(l => {
    const [id, data, tipo, categoria, importo, ...cosa] = l.split(',');
    return { id, data, tipo, categoria, importo, cosa: cosa.join(',') };
  });
}

/**
 * Confronta le righe nuove con quelle già esportate.
 *
 * `prima`: le righe della copia di questo mese (se il mese si rifà).
 * `altrove`: Map id → mese, gli id già esportati in **altri** mesi.
 *
 * Torna `{ righe, differenze }`: le righe da scrivere (senza quelle già
 * esportate altrove) e le differenze da passare ad AroS.
 */
export function confronta(nuove, prima, altrove) {
  const differenze = [];
  const righe = [];
  for (const r of nuove) {
    if (altrove.has(r.id)) {
      differenze.push({ id: r.id, cosa: `già esportata nel file di ${altrove.get(r.id)}, ora cade in questo mese (${r.data}, ${r.importo})` });
    } else righe.push(r);
  }
  const ora = new Map(righe.map(r => [r.id, r]));
  for (const p of prima) {
    const n = ora.get(p.id);
    if (!n) differenze.push({ id: p.id, cosa: `sparita: era ${p.data}, ${p.importo}` });
    else if (n.importo !== p.importo || n.data !== p.data || n.tipo !== p.tipo) {
      differenze.push({ id: p.id, cosa: `cambiata: era ${p.data} ${p.tipo} ${p.importo}, ora ${n.data} ${n.tipo} ${n.importo}` });
    }
  }
  return { righe, differenze };
}
