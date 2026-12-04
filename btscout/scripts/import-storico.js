// Importa lo storico di football-data.co.uk in Supabase.
//
// Uso:
//   node --env-file=.env scripts/import-storico.js                  # tutte le stagioni
//   node --env-file=.env scripts/import-storico.js --stagioni=2627  # solo quella in corso
//   node --env-file=.env scripts/import-storico.js --campionati=P1,P2 # solo alcuni campionati
//
// È idempotente: rilanciarlo non duplica nulla e aggiorna le partite già
// presenti. Serve per la stagione in corso, che cambia ogni settimana.

import { sql, chiudi } from '../lib/db.js';
import { scaricaDaFootballData } from '../lib/rete.js';
import { pathToFileURL } from 'node:url';
import { daInglese } from '../lib/date.js';

export const CAMPIONATI = {
  E0: 'Premier League', E1: 'Championship',
  I1: 'Serie A', I2: 'Serie B',
  SP1: 'Liga', SP2: 'Liga 2',
  D1: 'Bundesliga', D2: '2. Bundesliga',
  F1: 'Ligue 1', F2: 'Ligue 2',
  // Aggiunti il 16 settembre 2026: i paesi che Mattia seguiva già, più la
  // Scozia. Football-data pubblica di questi paesi solo la prima serie —
  // Olanda, Turchia, Belgio e anche Portogallo. Stessa storia degli altri:
  // 10 stagioni, exchange dalla 24/25.
  P1: 'Primeira Liga',   // P2 NON esiste: il server reindirizza su SP2 (verificato 16/09/2026)
  N1: 'Eredivisie',
  T1: 'Süper Lig',
  B1: 'Pro League',
  SC0: 'Premiership',
  // Aggiunti il 04/12/2026 (Mattia): League One e Grecia. Tiri, angoli e
  // cartellini come gli altri; la Grecia li ha dalla 17/18.
  E2: 'League One',
  G1: 'Super League',
};

export const STAGIONI = ['1617', '1718', '1819', '1920', '2021', '2122', '2223', '2324', '2425', '2526', '2627'];

// Quali stagioni importare in questa esecuzione.
//
// Rifare tutte e undici significa scaricare 110 CSV: giusto la prima volta o
// dopo un cambio di schema, sprecato ogni settimana. Con --stagioni=2627 si
// aggiorna solo quella in corso, che è il caso normale — i risultati arrivano
// man mano e l'upsert li sovrascrive.
// Stessa cosa per i campionati: aggiungerne uno nuovo non deve costare il
// re-download degli altri dieci.
function campionatiRichiesti() {
  const arg = process.argv.find(a => a.startsWith('--campionati='));
  if (!arg) return Object.keys(CAMPIONATI);
  const chiesti = arg.split('=')[1].split(',').map(x => x.trim()).filter(Boolean);
  const sconosciuti = chiesti.filter(x => !CAMPIONATI[x]);
  if (sconosciuti.length) {
    console.error(`✗ campionati non riconosciuti: ${sconosciuti.join(', ')}`);
    console.error(`  disponibili: ${Object.keys(CAMPIONATI).join(' ')}`);
    process.exit(1);
  }
  return chiesti;
}

function stagioniRichieste() {
  const arg = process.argv.find(a => a.startsWith('--stagioni='));
  if (!arg) return STAGIONI;
  const chieste = arg.split('=')[1].split(',').map(x => x.trim()).filter(Boolean);
  const sconosciute = chieste.filter(x => !STAGIONI.includes(x));
  if (sconosciute.length) {
    console.error(`✗ stagioni non riconosciute: ${sconosciute.join(', ')}`);
    console.error(`  disponibili: ${STAGIONI.join(' ')}`);
    process.exit(1);
  }
  return chieste;
}

// Quote di chiusura. Pinnacle (PSC*) è il riferimento più severo — margine
// basso — ma dal 2025/26 copre solo metà partite. La media di mercato (AvgC*)
// è completa ma più larga. Si salvano entrambe: quale usare lo decide il
// backtest, e rifare l'import per scoprirlo costerebbe un'ora.
//
// Attenzione: fino al 2018/19 le colonne AvgC*/AvgC>2.5 non esistono (c'erano
// le Betbrain BbAv*, che NON sono quote di chiusura e quindi non si usano:
// mescolarle falserebbe il backtest). Per quelle stagioni restano le PSC*, e
// l'Over/Under non ha quote di chiusura affatto.
const COLONNE = {
  // 1X2 di chiusura
  ps_1: 'PSCH', ps_x: 'PSCD', ps_2: 'PSCA',          // Pinnacle: fino alla 25/26, poi sparito
  bfe_ch_1: 'BFECH', bfe_ch_x: 'BFECD', bfe_ch_2: 'BFECA',   // Betfair Exchange CHIUSURA: dalla 24/25
  avg_1: 'AvgCH', avg_x: 'AvgCD', avg_2: 'AvgCA',    // media di mercato
  max_1: 'MaxCH', max_x: 'MaxCD', max_2: 'MaxCA',    // migliore di ~40 book
  // 1X2 di APERTURA: i prezzi che esistono davvero nel momento in cui si gioca.
  // Sono la coppia su cui si misura il criterio del progetto — vedi CLAUDE.md:
  // b365 è la quota che prendi, bfe_ap è quanto vale secondo l'exchange.
  b365_1: 'B365H', b365_x: 'B365D', b365_2: 'B365A',           // Bet365 (10 stagioni)
  bfe_ap_1: 'BFEH', bfe_ap_x: 'BFED', bfe_ap_2: 'BFEA',        // exchange (dalla 24/25)
  avg_ap_1: 'AvgH', avg_ap_x: 'AvgD', avg_ap_2: 'AvgA',        // media di mercato (dal 19/20)
  max_ap_1: 'MaxH', max_ap_x: 'MaxD', max_ap_2: 'MaxA',        // migliore sul mercato (dal 19/20)
  // Over/Under 2.5
  avg_over25: 'AvgC>2.5', avg_under25: 'AvgC<2.5',           // media chiusura
  bfe_ch_over25: 'BFEC>2.5', bfe_ch_under25: 'BFEC<2.5',     // exchange chiusura
  b365_over25: 'B365>2.5', b365_under25: 'B365<2.5',         // Bet365 apertura
  bfe_ap_over25: 'BFE>2.5', bfe_ap_under25: 'BFE<2.5',       // exchange apertura
  avg_ap_over25: 'Avg>2.5', avg_ap_under25: 'Avg<2.5',       // media apertura
  max_ap_over25: 'Max>2.5', max_ap_under25: 'Max<2.5',       // massima apertura
};

// Statistiche di gioco (interi). Materia prima per i modelli: i tiri in porta
// sono un "xG del povero"; angoli e cartellini catturano dominio e aggressività;
// i gol del primo tempo separano com'è iniziata la partita da com'è finita.
const STAT = {
  tiri_casa: 'HS', tiri_trasf: 'AS',          // tiri totali
  tirip_casa: 'HST', tirip_trasf: 'AST',      // tiri in porta
  angoli_casa: 'HC', angoli_trasf: 'AC',      // calci d'angolo
  gialli_casa: 'HY', gialli_trasf: 'AY',      // cartellini gialli
  rossi_casa: 'HR', rossi_trasf: 'AR',        // cartellini rossi
  // ⚠️ I falli erano nel file da sempre e si buttavano via (29/10/2026,
  // `sql/47`): sono il meccanismo che produce il giallo.
  falli_casa: 'HF', falli_trasf: 'AF',        // falli commessi
  gol1t_casa: 'HTHG', gol1t_trasf: 'HTAG',    // gol del primo tempo
};

// Stesso club, nome diverso a seconda della stagione: senza questa mappa il
// modello lo vede come due squadre e dimezza lo storico di entrambe.
// La lista viene da un confronto di tutti i nomi delle 10 stagioni; l'unico
// caso vero emerso è la Cultural Leonesa. Va ricontrollata quando si aggiunge
// una stagione — vedi scripts/verifica-storico.js.
const ALIAS = {
  SP2: { 'Leonesa': 'Cultural Leonesa' },
  // Trovati il 16/09/2026 aggiungendo i campionati nuovi. Si mappa sul nome
  // ATTUALE, così le partite future entrano già col nome giusto.
  // ⚠️ «KV Mechelen» e «Sheffield Utd» sono nel `fixtures.csv` del 4/11/2026, e
  // solo lì: sono entrati in calendario come squadre nuove (24/11/2026).
  B1:  { 'Waasland-Beveren': 'Beveren',        // rinominato SK Beveren nel 2022
         'KV Mechelen': 'Mechelen' },
  E0:  { 'Sheffield Utd': 'Sheffield United' },
  E1:  { 'Sheffield Utd': 'Sheffield United' },
  T1:  { 'Erzurum BB': 'Erzurumspor' },        // BB Erzurumspor → Erzurumspor FK
  // NON è un alias: Gaziantepspor (fallito nel 2020) e Gaziantep (ex Gazişehir)
  // sono due club diversi che hanno giocato in T1 in anni diversi.
};

export function normalizzaSquadra(nome, div) {
  return ALIAS[div]?.[nome] ?? nome;
}

// Lo schema NON sta più qui. Prima questa funzione faceva `DROP TABLE partite`
// a ogni import e la ricreava: comodo finché il database era di questi script
// soli. Ora la tabella vive nel database dell'app, con le sue policy di lettura,
// e cancellarla porterebbe via anche quelle. Lo schema è in
// app/sql/05-partite.sql, e si cambia da lì.

// I CSV usano dd/mm/yy sulle stagioni vecchie e dd/mm/yyyy su quelle recenti.
// Interpretare "17/08/24" come 1924 passerebbe inosservato fino al backtest.
export function parseData(s) {
  const m = /^(\d{2})\/(\d{2})\/(\d{2}|\d{4})$/.exec((s || '').trim());
  if (!m) return null;
  const [, gg, mm, aa] = m;
  const anno = aa.length === 4 ? aa : `20${aa}`;
  return `${anno}-${mm}-${gg}`;
}

function parseQuota(v) {
  const n = parseFloat((v || '').trim());
  return Number.isFinite(n) && n > 1 ? n : null;
}

function parseIntero(v) {
  const n = parseInt((v || '').trim(), 10);
  return Number.isInteger(n) && n >= 0 ? n : null;
}

// Parser CSV minimale: football-data non usa virgolette né virgole nei campi.
export function parseCsv(testo) {
  const righe = testo.replace(/^﻿/, '').split(/\r?\n/).filter(r => r.trim());
  const intestazione = righe[0].split(',').map(c => c.trim());
  return righe.slice(1).map(riga => {
    const celle = riga.split(',');
    return Object.fromEntries(intestazione.map((c, i) => [c, celle[i]]));
  });
}

export async function scarica(stagione, div) {
  const percorso = `/mmz4281/${stagione}/${div}.csv`;
  const righe = parseCsv(await scaricaDaFootballData(percorso));

  // Il server risponde 200 anche a codici che non esistono, reindirizzando su
  // un file simile: P2.csv → SP2.csv. È successo il 16/09/2026 e ha messo in
  // archivio 4.675 partite spagnole etichettate come portoghesi. La colonna Div
  // dentro il file dice la verità: se non coincide, il campionato non esiste.
  const divNelFile = righe[0]?.Div;
  if (divNelFile && divNelFile !== div) {
    throw new Error(`${div}/${stagione}: il file contiene "${divNelFile}", non "${div}" — il campionato ${div} non esiste su football-data (il server ha reindirizzato su un altro file)`);
  }
  return righe;
}

export function estrai(righe, stagione, div) {
  const partite = [];
  let scartate = 0;

  for (const r of righe) {
    const data = parseData(r.Date);
    const golCasa = parseInt(r.FTHG, 10);
    const golTrasferta = parseInt(r.FTAG, 10);
    const casa = normalizzaSquadra((r.HomeTeam || '').trim(), div);
    const trasferta = normalizzaSquadra((r.AwayTeam || '').trim(), div);

    // I CSV hanno righe di coda vuote e, raramente, partite senza risultato
    // (rinviate). Una partita senza gol non è un 0-0: è un dato che non c'è.
    if (!data || !casa || !trasferta || !Number.isInteger(golCasa) || !Number.isInteger(golTrasferta)) {
      scartate++;
      continue;
    }

    const quote = {};
    for (const [campo, colonna] of Object.entries(COLONNE)) {
      quote[campo] = parseQuota(r[colonna]);
    }
    const stat = {};
    for (const [campo, colonna] of Object.entries(STAT)) {
      stat[campo] = parseIntero(r[colonna]);
    }

    // ⚠️ L'ora del file è INGLESE e si salva ITALIANA (29/10/2026, `sql/48`).
    // ⚠️ Si prende **solo l'ora**: la data resta quella del file perché è
    // nella chiave, e una partita alle 23:30 inglesi cambierebbe giorno e
    // diventerebbe un doppione. In quel caso — mai visto in questi
    // campionati — l'ora resta vuota piuttosto che sbagliata.
    const t = /^\d{2}:\d{2}$/.test(r.Time || '') ? daInglese(data, r.Time) : null;
    const ora = t && t.data === data ? t.ora : null;

    partite.push({
      div, campionato: CAMPIONATI[div], stagione, data, ora, casa, trasferta,
      gol_casa: golCasa, gol_trasferta: golTrasferta,
      esito: golCasa > golTrasferta ? 'H' : golCasa < golTrasferta ? 'A' : 'D',
      ...stat, ...quote,
    });
  }
  return { partite, scartate };
}

// Le colonne della tabella, nell'ordine in cui si scrivono.
const COLONNE_DB = [
  'div', 'campionato', 'stagione', 'data', 'ora', 'casa', 'trasferta',
  'gol_casa', 'gol_trasferta', 'esito',
  'tiri_casa', 'tiri_trasf', 'tirip_casa', 'tirip_trasf',
  'angoli_casa', 'angoli_trasf', 'gialli_casa', 'gialli_trasf',
  'rossi_casa', 'rossi_trasf', 'gol1t_casa', 'gol1t_trasf',
  'falli_casa', 'falli_trasf',
  'ps_1', 'ps_x', 'ps_2',
  'bfe_ch_1', 'bfe_ch_x', 'bfe_ch_2',
  'bfe_ap_1', 'bfe_ap_x', 'bfe_ap_2',
  'avg_ap_1', 'avg_ap_x', 'avg_ap_2', 'max_ap_1', 'max_ap_x', 'max_ap_2',
  'avg_1', 'avg_x', 'avg_2', 'max_1', 'max_x', 'max_2',
  'b365_1', 'b365_x', 'b365_2',
  'avg_over25', 'avg_under25',
  'bfe_ch_over25', 'bfe_ch_under25',
  'bfe_ap_over25', 'bfe_ap_under25',
  'avg_ap_over25', 'avg_ap_under25', 'max_ap_over25', 'max_ap_under25',
  'b365_over25', 'b365_under25',
];

async function salva(partite) {
  // Un INSERT per partita sarebbe ~38.000 round-trip. A blocchi di 500 l'import
  // sta in qualche minuto.
  //
  // ON CONFLICT invece di INSERT secco: la tabella non viene più svuotata prima,
  // quindi rilanciare l'import deve aggiornare le partite che ci sono già —
  // che è esattamente quello che serve ogni settimana per la stagione in corso,
  // dove i risultati arrivano man mano. La chiave è il vincolo unique
  // (div, stagione, data, casa, trasferta).
  const BLOCCO = 500;
  const daAggiornare = COLONNE_DB.filter(c => !['div', 'stagione', 'data', 'casa', 'trasferta'].includes(c));

  for (let i = 0; i < partite.length; i += BLOCCO) {
    const blocco = partite.slice(i, i + BLOCCO);
    await sql`
      INSERT INTO partite ${sql(blocco, ...COLONNE_DB)}
      ON CONFLICT (div, stagione, data, casa, trasferta) DO UPDATE SET
        ${sql(daAggiornare.reduce((acc, c) => ({ ...acc, [c]: sql`excluded.${sql(c)}` }), {}))}
    `;
    process.stdout.write(`\r  salvate ${Math.min(i + BLOCCO, partite.length)}/${partite.length}`);
  }
  console.log();
}

async function main() {

  // FASE 1 — scarica e analizza TUTTI i CSV in memoria. Se anche uno fallisce
  // (rete instabile), si annulla senza toccare il database: niente `DROP TABLE`
  // se non abbiamo già tutti i dati in mano. Così un calo di rete non lascia mai
  // la tabella vuota o a metà.
  const tutte = [];
  const problemi = [];
  const stagioni = stagioniRichieste();
  const campionati = campionatiRichiesti();
  console.log(`Stagioni: ${stagioni.join(' ')}`);
  console.log(`Campionati: ${campionati.join(' ')}\n`);
  for (const stagione of stagioni) {
    const conteggi = [];
    for (const div of campionati) {
      const righe = await scarica(stagione, div); // se la rete cade, lancia e abortisce
      const { partite, scartate } = estrai(righe, stagione, div);
      tutte.push(...partite);
      conteggi.push(`${div}:${partite.length}`);
      if (scartate > 2) problemi.push(`${stagione}/${div}: ${scartate} righe scartate`);
    }
    console.log(`scaricato ${stagione}  ${conteggi.join('  ')}`);
  }

  // FASE 2 — solo ora tocca il database, aggiornando quello che c'è.
  await salva(tutte);

  console.log(`\nImportate ${tutte.length} partite.`);
  if (problemi.length) {
    console.log('\nDa guardare:');
    for (const p of problemi) console.log(`  - ${p}`);
  }
}

// Solo se eseguito direttamente: così le funzioni sopra restano importabili da
// uno script di verifica senza far partire l'import.
if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  main()
    .then(() => chiudi())
    .catch(async err => {
      console.error(err);
      await chiudi();
      process.exit(1);
    });
}
