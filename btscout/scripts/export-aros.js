// L'EXPORT DEI SOLDI DI MATTIAP PER IL CONTABILE DI AROS (04/12/2026)
//
// Un file al mese, `bettertrade-AAAA-MM.csv`, nella cartella di import di AroS.
// Le regole stanno in `lib/export-aros.js` (provate da `prova-export-aros.js`);
// qui si leggono gli eventi e si scrivono i file.
//
//   node --env-file=.env scripts/export-aros.js --mese=2026-12            # prova a vuoto
//   node --env-file=.env scripts/export-aros.js --mese=2026-12 --esegui
//   node --env-file=.env scripts/export-aros.js --chiedi                  # in coda a aggiorna.js
//   pomelli: --cartella=<dove va il CSV>  --archivio=<dove vanno copie e rapporti>
//            (nelle prove: una cartella temporanea, mai AroS)
//
// ⚠️ **Solo mesi chiusi**, a ora di Roma: un mese che non è finito cambierebbe
// ancora. ⚠️ **Il mese è quello in cui l'esito è stato segnato**, ora di Roma:
// una partita del 31/12 segnata il 1/1 è di gennaio, e anche la sua `data`.
// ⚠️ **Legge e basta**: l'unica scrittura è sui file. Nel database niente.
//
// Configurazione in `btscout/.env`:
//   AROS_UTENTE   l'id (uuid) di MattiaP, l'unico utente esportato
//   AROS_LETTERA  la lettera fissa dell'utente negli id (b)
//   AROS_DAL      il primo giorno esportato (2026-12-10)
//   AROS_CARTELLA la cartella di import di AroS
//
// `--chiedi`: se c'è un mese chiuso non ancora esportato chiede «Esporto?»; se
// non c'è un terminale (la routine lanciata da Claude in chat) stampa il
// comando e non scrive niente: la domanda la fa Claude a Mattia.

import { existsSync, mkdirSync, readFileSync, readdirSync, writeFileSync, appendFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { createInterface } from 'node:readline/promises';
import { sql, chiudi } from '../lib/db.js';
import { traduci, csv, leggiCsv, confronta, mesePrima, mesiFra, meseDi } from '../lib/export-aros.js';

const arg = (nome) => process.argv.find(a => a.startsWith(`--${nome}=`))?.split('=').slice(1).join('=');
const ESEGUI = process.argv.includes('--esegui');
const CHIEDI = process.argv.includes('--chiedi');

const qui = dirname(fileURLToPath(import.meta.url));
const UTENTE = process.env.AROS_UTENTE;
const LETTERA = process.env.AROS_LETTERA;
const DAL = process.env.AROS_DAL;
const CARTELLA = arg('cartella') ?? process.env.AROS_CARTELLA;
const ARCHIVIO = arg('archivio') ?? join(qui, '..', 'export-aros');

function ferma(msg) {
  console.error(`✗ ${msg}\n  Non ho scritto niente.`);
  process.exitCode = 1;
}

const NOMI_MESI = ['gennaio', 'febbraio', 'marzo', 'aprile', 'maggio', 'giugno', 'luglio', 'agosto', 'settembre', 'ottobre', 'novembre', 'dicembre'];
const nomeMese = (m) => `${NOMI_MESI[Number(m.slice(5)) - 1]} ${m.slice(0, 4)}`;

/** Il mese di adesso a Roma: l'ultimo chiuso è quello prima. */
function meseDiRoma() {
  const p = new Intl.DateTimeFormat('en-CA', { timeZone: 'Europe/Rome', year: 'numeric', month: '2-digit' }).formatToParts(new Date());
  return `${p.find(x => x.type === 'year').value}-${p.find(x => x.type === 'month').value}`;
}

const copiaDi = (mese) => join(ARCHIVIO, `bettertrade-${mese}.csv`);

/** Gli id già esportati negli altri mesi, dalle copie. */
function idAltrove(mese) {
  const out = new Map();
  if (!existsSync(ARCHIVIO)) return out;
  for (const f of readdirSync(ARCHIVIO)) {
    const m = f.match(/^bettertrade-(\d{4}-\d{2})\.csv$/);
    if (!m || m[1] === mese) continue;
    for (const r of leggiCsv(readFileSync(join(ARCHIVIO, f), 'utf8'))) out.set(r.id, m[1]);
  }
  return out;
}

async function esporta(mese, esegui) {
  if (!/^\d{4}-\d{2}$/.test(mese)) return ferma(`mese non valido: «${mese}» (si scrive 2026-12)`);
  if (mese >= meseDiRoma()) return ferma(`${nomeMese(mese)} non è ancora finito: si esportano solo mesi chiusi`);
  if (mese < meseDi(DAL)) return ferma(`l'export parte dal ${DAL}`);

  // Il giorno di ogni evento a Roma, e per le slot l'id della giornata.
  const eventi = await sql`
    select e.user_id, e.conto, e.tipo, e.importo, e.motivo, e.rif,
      to_char(e.quando at time zone 'Europe/Rome', 'YYYY-MM-DD') giorno,
      (select g.id from giornate g
        where e.tipo = 'slot' and g.user_id = e.user_id and 'g' || g.stagione || '/' || g.week_number = e.rif) giornata_id,
      (select count(*) from giornate g
        where e.tipo = 'slot' and g.user_id = e.user_id and 'g' || g.stagione || '/' || g.week_number = e.rif)::int giornate
    from public.eventi_soldi(${UTENTE}::uuid) e
    where to_char(e.quando at time zone 'Europe/Rome', 'YYYY-MM') = ${mese}
      and (e.quando at time zone 'Europe/Rome')::date >= ${DAL}::date
    order by e.quando, e.rif`;

  const doppie = eventi.filter(e => e.giornate > 1);
  if (doppie.length) return ferma(`giornate con due righe per lo stesso utente: ${doppie.map(e => e.rif).join(', ')}`);

  const { righe: tradotte, correzioni, errori } = traduci(eventi, { utente: UTENTE, lettera: LETTERA });
  if (errori.length) return ferma(`l'export si ferma:\n  · ${errori.join('\n  · ')}`);

  const prima = existsSync(copiaDi(mese)) ? leggiCsv(readFileSync(copiaDi(mese), 'utf8')) : [];
  const { righe, differenze } = confronta(tradotte, prima, idAltrove(mese));

  const somma = righe.reduce((a, r) => a + Math.round(Number(r.importo) * 100), 0) / 100;
  console.log(`EXPORT PER AROS — ${nomeMese(mese)}${esegui ? '' : '  (prova a vuoto: non scrivo niente)'}`);
  console.log(`  ${eventi.length} eventi nel registro → ${righe.length} righe nel file, somma ${somma.toFixed(2)} €`);
  for (const r of righe) console.log(`  ${r.data}  ${r.tipo.padEnd(10)} ${r.importo.padStart(9)}  ${r.id}  ${r.cosa}`);
  if (correzioni.length) console.log(`  ⚠️ ${correzioni.length} correzioni da decidere: vanno in correzioni-${mese}.md`);
  if (differenze.length) console.log(`  ⚠️ ${differenze.length} differenze con l'export di prima: vanno in differenze-${mese}.md`);
  if (prima.length) console.log(`  (il mese era già stato esportato: ${prima.length} righe nella copia)`);

  if (!esegui) { console.log(`\n  Per scrivere: --esegui. Il file andrebbe in ${join(CARTELLA, `bettertrade-${mese}.csv`)}`); return; }

  if (!existsSync(CARTELLA)) return ferma(`la cartella di AroS non esiste: ${CARTELLA}`);
  mkdirSync(ARCHIVIO, { recursive: true });
  const testo = csv(righe);
  writeFileSync(join(CARTELLA, `bettertrade-${mese}.csv`), testo);
  writeFileSync(copiaDi(mese), testo);
  const oggi = new Intl.DateTimeFormat('en-CA', { timeZone: 'Europe/Rome' }).format(new Date());
  if (correzioni.length) {
    writeFileSync(join(ARCHIVIO, `correzioni-${mese}.md`),
      `# Correzioni di ${nomeMese(mese)} — da decidere con Mattia\n\n` +
      'Non sono risultati di gioco: non sono nel CSV. Per ognuna Mattia dice ad AroS cosa farne,\n' +
      `con la fonte «Mattia in chat, <data>, correzioni-${mese}.md, riga <id>».\n\n` +
      '| id | data | importo | conto | rif in BetterTrade |\n|---|---|---|---|---|\n' +
      correzioni.map(c => `| ${c.id} | ${c.data} | ${c.importo} | ${c.conto} | ${c.rif} |`).join('\n') + '\n');
  }
  if (differenze.length) {
    const file = join(ARCHIVIO, `differenze-${mese}.md`);
    if (!existsSync(file)) writeFileSync(file, `# Differenze di ${nomeMese(mese)} con l'export di prima\n\n` +
      `Da passare ad AroS con la fonte «Mattia in chat, <data>, differenze-${mese}.md, riga <id>».\n`);
    appendFileSync(file, `\n## Export del ${oggi}\n\n| id | cosa è successo |\n|---|---|\n` +
      differenze.map(d => `| ${d.id} | ${d.cosa} |`).join('\n') + '\n');
  }
  console.log(`\n✓ scritto ${join(CARTELLA, `bettertrade-${mese}.csv`)} (copia in ${ARCHIVIO})`);
}

async function chiedi() {
  const ultimo = mesePrima(meseDiRoma());
  const mancano = mesiFra(meseDi(DAL), ultimo).filter(m => !existsSync(copiaDi(m)));
  if (!mancano.length) return;
  console.log('━━ dati economici per AroS ━━');
  for (const m of mancano) {
    if (!process.stdin.isTTY) {
      console.log(`⚠️ I dati economici di ${nomeMese(m)} non sono ancora stati esportati per AroS.`);
      console.log(`   Per esportarli: node --env-file=.env scripts/export-aros.js --mese=${m} --esegui`);
      continue;
    }
    const rl = createInterface({ input: process.stdin, output: process.stdout });
    const r = (await rl.question(`Esporto i dati economici di ${nomeMese(m)} per AroS? (s/N) `)).trim().toLowerCase();
    rl.close();
    if (r === 's' || r === 'si' || r === 'sì') await esporta(m, true);
    else console.log(`  ${nomeMese(m)} non esportato: lo richiedo al prossimo aggiornamento.`);
  }
}

if (!UTENTE || !LETTERA || !DAL || !CARTELLA) {
  ferma('manca la configurazione in btscout/.env: AROS_UTENTE, AROS_LETTERA, AROS_DAL, AROS_CARTELLA');
} else {
  try {
    if (CHIEDI) await chiedi();
    else if (!arg('mese')) ferma('serve --mese=AAAA-MM (o --chiedi)');
    else await esporta(arg('mese'), ESEGUI);
  } finally {
    await chiudi();
  }
}
