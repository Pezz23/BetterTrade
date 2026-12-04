// La prova delle regole dell'export per AroS (04/12/2026), su eventi finti:
// senza database e senza scrivere file.
//
//   node scripts/prova-export-aros.js
import { traduci, csv, leggiCsv, confronta, pulisci, mesiFra } from '../lib/export-aros.js';

const U = 'utente-1', L = 'b';
const errori = [];
const atteso = (cond, msg) => { if (!cond) errori.push(msg); };
const ev = (x) => ({ user_id: U, conto: 'rtw', giorno: '2026-11-28', ...x });

// 1. ogni tipo va dove dice il briefing
const base = [
  ev({ tipo: 'passo', importo: '-17', motivo: '✗ Inter-Milan 1 · Roma-Lazio over 2,5 @1,85', rif: 'p1958' }),
  ev({ tipo: 'passo', importo: '6.04', motivo: '✓ A-B X2 @1,30 · cash out', rif: 'p2089' }),
  ev({ tipo: 'prelievo', conto: 'cassa', importo: '-69.68', motivo: 'nota libera con Nome Cognome', rif: 'm47' }),
  ev({ tipo: 'deposito', conto: 'cassa', importo: '100', motivo: 'altra nota', rif: 'm50' }),
  ev({ tipo: 'trasferimento', conto: 'rtw', importo: '-69.68', rif: 'm48' }),
  ev({ tipo: 'trasferimento', conto: 'cassa', importo: '69.68', rif: 'm48' }),
  ev({ tipo: 'slot', conto: 'cassa', importo: '-10', motivo: 'Slot 2026 week 49', rif: 'g2026/49', giornata_id: 812 }),
  ev({ tipo: 'correzione', conto: 'cassa', importo: '5', motivo: 'Trasferimento SuperAdmin a X', rif: 'm60' }),
];
const t = traduci(base, { utente: U, lettera: L });
atteso(t.errori.length === 0, `errori inattesi: ${t.errori.join('; ')}`);
const per = Object.fromEntries(t.righe.map(r => [r.id, r]));
atteso(per['bt-passo-1958-b']?.tipo === 'perdita' && per['bt-passo-1958-b'].importo === '-17.00', 'passo perso');
atteso(per['bt-passo-1958-b']?.cosa === 'passo Inter-Milan 1 · Roma-Lazio over 2.5 @1.85', `cosa del passo: «${per['bt-passo-1958-b']?.cosa}»`);
atteso(per['bt-passo-2089-b']?.tipo === 'ricavo' && per['bt-passo-2089-b'].importo === '6.04', 'passo vinto');
atteso(per['bt-mov-47-b']?.tipo === 'prelievo' && per['bt-mov-47-b'].cosa === 'prelievo', 'prelievo, senza la nota');
atteso(per['bt-mov-50-b']?.tipo === 'versamento' && per['bt-mov-50-b'].importo === '100.00', 'deposito → versamento');
atteso(per['bt-giornata-812-b']?.cosa === 'slot 2026 week 49' && per['bt-giornata-812-b'].tipo === 'perdita', 'slot');
atteso(!t.righe.some(r => r.id.includes('m48')), 'il trasferimento non deve entrare');
atteso(t.righe.length === 5, `righe: ${t.righe.length}, attese 5`);
atteso(t.correzioni.length === 1 && t.correzioni[0].rif === 'm60', 'la correzione va nell\'elenco a parte');
atteso(!csv(t.righe).includes('Nome Cognome') && !csv(t.righe).includes('SuperAdmin'), 'niente note né nomi nel CSV');

// 2. il CSV: intestazione esatta, sei colonne per riga, si rilegge uguale
const testo = csv(t.righe);
atteso(testo.startsWith('id,data,tipo,categoria,importo,cosa\n'), 'intestazione');
atteso(testo.trim().split('\n').every(l => l.split(',').length === 6), 'ogni riga ha 6 colonne');
atteso(JSON.stringify(leggiCsv(testo)) === JSON.stringify(t.righe), 'il CSV si rilegge uguale');
atteso(pulisci('a, b | c "d"\n2,5') === 'a b c d 2.5', `pulisci: «${pulisci('a, b | c "d"\n2,5')}»`);

// 3. si ferma: altro utente, tipo sconosciuto, trasferimento che non torna, segno sbagliato, giornata senza riga
const fermi = [
  [[ev({ tipo: 'passo', importo: '1', rif: 'p1', user_id: 'altro' })], 'altro utente'],
  [[ev({ tipo: 'bonus', importo: '1', rif: 'x1' })], 'tipo sconosciuto'],
  [[ev({ tipo: 'trasferimento', importo: '-5', rif: 'm9' }), ev({ tipo: 'trasferimento', conto: 'cassa', importo: '4', rif: 'm9' })], 'trasferimento che non fa zero'],
  [[ev({ tipo: 'trasferimento', importo: '-5', rif: 'm9' })], 'trasferimento con un lato solo'],
  [[ev({ tipo: 'deposito', conto: 'cassa', importo: '-5', rif: 'm9' })], 'deposito negativo'],
  [[ev({ tipo: 'slot', importo: '5', rif: 'g1/1', giornata_id: null })], 'giornata senza riga'],
  [[ev({ tipo: 'passo', importo: '1', rif: 'p1' }), ev({ tipo: 'passo', importo: '2', rif: 'p1' })], 'id doppio'],
];
for (const [eventi, caso] of fermi) atteso(traduci(eventi, { utente: U, lettera: L }).errori.length > 0, `doveva fermarsi: ${caso}`);

// 4. le differenze: cambiata, sparita, già esportata in un altro mese
const prima = [{ id: 'bt-passo-1-b', data: '2026-11-28', tipo: 'perdita', importo: '-5.00' }, { id: 'bt-passo-2-b', data: '2026-11-28', tipo: 'ricavo', importo: '3.00' }];
const nuove = [{ id: 'bt-passo-1-b', data: '2026-11-28', tipo: 'ricavo', importo: '4.00' }, { id: 'bt-passo-3-b', data: '2026-11-29', tipo: 'ricavo', importo: '1.00' }];
const c = confronta(nuove, prima, new Map([['bt-passo-3-b', '2026-10']]));
atteso(c.righe.length === 1 && c.righe[0].id === 'bt-passo-1-b', 'un id già esportato altrove non torna nel CSV');
atteso(c.differenze.some(d => d.id === 'bt-passo-1-b' && d.cosa.startsWith('cambiata')), 'riga cambiata');
atteso(c.differenze.some(d => d.id === 'bt-passo-2-b' && d.cosa.startsWith('sparita')), 'riga sparita');
atteso(c.differenze.some(d => d.id === 'bt-passo-3-b' && d.cosa.startsWith('già esportata')), 'riga spostata di mese');
atteso(confronta(nuove, [], new Map()).differenze.length === 0, 'primo export: nessuna differenza');

// 5. i mesi
atteso(JSON.stringify(mesiFra('2026-11', '2027-01')) === '["2026-11","2026-12","2027-01"]', 'mesiFra a cavallo d\'anno');

if (errori.length) {
  console.log(`✗ ${errori.length} problemi:`);
  for (const e of errori) console.log(`  · ${e}`);
  process.exit(1);
}
console.log('✓ export per AroS: traduzione, CSV, fermate, differenze e mesi a posto');
