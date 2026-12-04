import { PERCENTUALI, QUOTA_MINIMA_SCHEDINA, ORE_VISIBILI, MAX_GAMBE } from './scalata.js'

// LA VISITA GUIDATA DI ROAD TO WEEKEND (Mattia, 04/12/2026; briefing
// `2026-12-04-visita-guidata-rtw-v1.0`). Parte dal «?» rosso in «Come
// scegliamo le partite» e spiega i passi **da dove è adesso il giro**.
//
// Il registro unico dei testi, dato puro: Node lo prova da terminale
// (`scripts/prova-guida.mjs`), che fallisce se un testo è troppo lungo o se un
// bersaglio non esiste più nella pagina. Il metodo viene da Beautify.
//
// ⚠️ **Al massimo 3 frasi per passo.** Se un passo ne vuole di più, il
// problema è la schermata, non il fumetto. Il 29/11 Mattia ha giudicato
// «troppo lunghe» le istruzioni scritte.
// ⚠️ **I numeri vengono dalle costanti**, come in `ComeScegliamo`: se cambia
// una soglia il testo non resta indietro.
// ⚠️ **La visita indica e non preme mai niente**: lo garantisce il componente
// (`GuidaRtw`), non questi testi.

// Chi guarda la pagina. Chi ha un giro personale la vede come il superadmin.
export const RUOLI = ['gioca', 'segue', 'guarda']
// Gli stati in cui la pagina si ferma (verificati sul codice il 4/12): un
// «passo perso» non è fra questi, perché `chiudi_giro_perso` riapre subito
// un giro nuovo — la visita lo racconta.
export const STATI = ['nessuno', 'daConfermare', 'inCorso', 'finito']

// I bersagli che ogni ruolo trova davvero nella sua pagina: la prova li cerca
// come `data-guida="…"` nei file elencati.
export const BERSAGLI = {
  gioca: { file: ['pages/ScalataPage.jsx'], nomi: ['filtri', 'conto', 'percentuale', 'passo', 'conferma', 'esito', 'reset', 'archivio'] },
  segue: { file: ['components/BancoUtente.jsx', 'pages/ScalataPage.jsx'], nomi: ['conto', 'passo', 'archivio'] },
  guarda: { file: ['pages/ScalataPage.jsx'], nomi: ['filtri', 'conto', 'passo', 'archivio'] },
}

const n = (x) => String(x).replace('.', ',')
const pct = PERCENTUALI.map(p => Math.round(p * 100))
const PERCENTUALI_TESTO = `${pct.slice(0, -1).join(', ')} o ${pct.at(-1)}%`

// ── i passi che si ripetono ────────────────────────────────────────────────
const FERMA = 'Durante la visita la pagina è ferma: niente di quello che tocchi cambia i dati.'

const PERSO = {
  titolo: 'Se un passo si perde',
  testo: ['Il giro va in archivio e ne riparte subito uno nuovo, coi passi che restavano.',
    'Solo in quel momento puoi cambiare la percentuale.'],
}

const ARCHIVIO = {
  titolo: 'L’archivio', bersaglio: 'archivio',
  testo: ['Qui trovi i giri chiusi e i numeri dal 4/11, compreso cosa sarebbe successo giocando solo le partite viola.'],
}
const ARCHIVIO_SEGUE = {
  titolo: 'L’archivio', bersaglio: 'archivio',
  testo: ['Qui trovi i passi già chiusi, col tuo risultato, e i numeri dal 4/11.'],
}

// ── chi gioca: il superadmin col banco, o chiunque abbia un giro suo ────────
const GIOCA = {
  nessuno: [
    { titolo: 'Partiamo da zero', testo: ['Non hai un giro aperto: ti mostro come si comincia.', FERMA] },
    { titolo: 'I filtri', bersaglio: 'filtri',
      testo: ['Decidono quali partite entrano nella scaletta.',
        'Le viola passano il criterio A, e una partita con la stella entra anche oltre i filtri.'] },
    { titolo: 'Quanto si punta', bersaglio: 'percentuale',
      testo: [`Ogni passo punta il ${PERCENTUALI_TESTO} del conto, all’euro per difetto.`,
        'La scegli adesso: a giro aperto si cambia solo dopo un passo perso.'] },
    { titolo: 'Il passo 1', bersaglio: 'passo',
      testo: [`È la prima schedina: fino a ${MAX_GAMBE} partite, quota almeno ${n(QUOTA_MINIMA_SCHEDINA.toFixed(2))}.`,
        'Finché non la confermi puoi togliere o aggiungere partite.'] },
    { titolo: 'Conferma giocata', bersaglio: 'conferma',
      testo: ['Quando hai giocato la schedina, premi «Conferma giocata»: salva il piano e apre il giro.'] },
    { titolo: 'E dopo', testo: ['Finite le partite segni com’è andata con ✓ o ✗, e si scopre il passo dopo con la sua puntata.'] },
  ],
  daConfermare: [
    { titolo: 'Il giro è aperto', testo: ['C’è un passo da giocare: ti mostro dove sta e cosa fare.', FERMA] },
    { titolo: 'Il prossimo passo', bersaglio: 'passo',
      testo: ['La puntata è già calcolata sul conto di adesso, con la percentuale del giro.'] },
    { titolo: 'Conferma giocata', bersaglio: 'conferma',
      testo: ['Giocata la schedina, premi «Conferma giocata».',
        `Se la partita è cominciata e non l’hai giocata, salti il passo: resta visibile ${ORE_VISIBILI} ore.`] },
    { titolo: 'Il conto', bersaglio: 'conto',
      testo: ['Sale a ogni passo vinto, e la puntata cresce con lui.'] },
    PERSO,
  ],
  inCorso: [
    { titolo: 'Un passo in gioco', testo: ['Hai confermato un passo: manca solo il risultato.', FERMA] },
    { titolo: 'Il passo giocato', bersaglio: 'passo',
      testo: ['Resta qui finché non segni com’è andato. Sotto le partite arrivano i risultati.'] },
    { titolo: 'Segna l’esito', bersaglio: 'esito',
      testo: ['Finite le partite, tocca ✓ se il passo è vinto o ✗ se è perso.',
        'La matita toglie la conferma se hai sbagliato.'] },
    { titolo: 'Sistema i conti', testo: ['Dopo ✓ o ✗ si apre una finestra con giocato e incassato già scritti.',
      'Se sono quelli veri confermi, altrimenti li correggi e il conto resta giusto.'] },
    PERSO,
  ],
  finito: [
    { titolo: 'Tutto vinto', testo: ['Hai vinto tutti i passi del piano: il giro resta aperto e il conto è cresciuto.', FERMA] },
    { titolo: 'I prossimi passi', bersaglio: 'reset',
      testo: ['«Reset partite» compone i passi nuovi con le partite in calendario.',
        'Il giro continua finché un passo non si perde.'] },
    ARCHIVIO,
  ],
}

// ── chi segue il banco: vede i passi e i suoi soldi, senza tasti ───────────
const INTRO_SEGUE = 'Il giro lo guida chi tiene il banco: tu vedi i passi e cosa succede ai tuoi soldi.'
const CONTO_SEGUE = {
  titolo: 'Il tuo conto', bersaglio: 'conto',
  testo: ['Il tuo conto RTW, quanto hai versato e il risultato.', 'Da qui sposti soldi fra la cassa e RTW.'],
}
const SEGUE = {
  nessuno: [
    { titolo: 'Segui il banco', testo: [INTRO_SEGUE, FERMA] },
    CONTO_SEGUE,
    { titolo: 'Quando si parte', testo: ['Appena il banco gioca, qui compaiono i passi con la tua puntata.'] },
    ARCHIVIO_SEGUE,
  ],
  daConfermare: [
    { titolo: 'Segui il banco', testo: [INTRO_SEGUE, FERMA] },
    { titolo: 'Il prossimo passo', bersaglio: 'passo',
      testo: ['È il prossimo passo del banco, con la tua puntata.', 'Quando il banco lo conferma, è giocato anche per te.'] },
    CONTO_SEGUE,
    PERSO,
  ],
  inCorso: [
    { titolo: 'Segui il banco', testo: [INTRO_SEGUE, FERMA] },
    { titolo: 'Il passo in gioco', bersaglio: 'passo',
      testo: ['Questo passo è giocato: si aspettano i risultati.',
        'L’esito lo segna chi tiene il banco, e il tuo conto si aggiorna da solo.'] },
    CONTO_SEGUE,
    PERSO,
  ],
  finito: [
    { titolo: 'Segui il banco', testo: [INTRO_SEGUE, FERMA] },
    { titolo: 'In attesa', testo: ['I passi di questo giro hanno tutti un esito: aspetta i prossimi del banco.'] },
    CONTO_SEGUE,
    ARCHIVIO_SEGUE,
  ],
}

// ── l'aiutante in Visione Admin: la pagina del banco, in sola lettura ──────
const INTRO_GUARDA = 'Vedi la pagina di chi tiene il banco, in sola lettura: i tasti li ha solo chi gioca.'
const FILTRI_GUARDA = {
  titolo: 'I filtri', bersaglio: 'filtri',
  testo: ['Decidono quali partite entrano nella scaletta. Le viola passano il criterio A.'],
}
const CONTO_GUARDA = { titolo: 'Il banco', bersaglio: 'conto', testo: ['Il conto del banco e la puntata del prossimo passo.'] }
const GUARDA = {
  nessuno: [
    { titolo: 'Visione Admin', testo: [INTRO_GUARDA, FERMA] },
    FILTRI_GUARDA,
    { titolo: 'Il passo 1', bersaglio: 'passo', testo: ['La prima schedina proposta: il giro parte quando chi gioca la conferma.'] },
    CONTO_GUARDA,
  ],
  daConfermare: [
    { titolo: 'Visione Admin', testo: [INTRO_GUARDA, FERMA] },
    { titolo: 'Il prossimo passo', bersaglio: 'passo', testo: ['Il passo da giocare, con la puntata già calcolata.'] },
    CONTO_GUARDA,
    PERSO,
  ],
  inCorso: [
    { titolo: 'Visione Admin', testo: [INTRO_GUARDA, FERMA] },
    { titolo: 'Il passo in gioco', bersaglio: 'passo', testo: ['Confermato: si aspettano i risultati, poi chi gioca segna l’esito.'] },
    CONTO_GUARDA,
    PERSO,
  ],
  finito: [
    { titolo: 'Visione Admin', testo: [INTRO_GUARDA, FERMA] },
    { titolo: 'Tutto vinto', testo: ['Il piano è finito senza perdere: chi gioca compone i passi nuovi.'] },
    ARCHIVIO,
  ],
}

const REGISTRO = { gioca: GIOCA, segue: SEGUE, guarda: GUARDA }

/** I passi della visita per questo ruolo e questo stato del giro. */
export function passiGuida(ruolo, stato) {
  const r = REGISTRO[ruolo] ?? GIOCA
  return r[stato] ?? r.nessuno
}

/**
 * Lo stato del giro, dai passi. Vale per le righe di `scalata_passi`
 * (`confermato_il`) e per quelle di `banco_utente()` (`confermato`).
 * `frontiera` e `totali` servono solo a chi gioca: dicono se il piano è finito.
 */
export function statoGiro({ aperto, passi = [], frontiera = null, totali = null }) {
  if (!aperto) return 'nessuno'
  const confermato = (p) => !!(p.confermato_il ?? p.confermato)
  if (passi.some(p => p.esito === 'aperto' && confermato(p))) return 'inCorso'
  if (frontiera != null && totali != null ? frontiera >= totali : !passi.some(p => p.esito === 'aperto')) return 'finito'
  return 'daConfermare'
}
