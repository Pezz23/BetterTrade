import { C } from '../theme.js'

// I modi di ordinare la lista delle partite: uno per ogni colonna della barra.
// Stanno in `lib/` e non nella pagina perché Node li può eseguire sui dati veri
// (`scripts/prova-ordine.js`): l'ordinamento è pieno di casi limite — il valore
// che manca, il pari merito — e dentro un componente non si provano.

/**
 * ⚠️ Il valore che manca va **in fondo**, non in cima, **in entrambi i versi**:
 * `null` dentro una sottrazione dà `NaN`, e un confronto che restituisce `NaN`
 * lascia l'array in un ordine qualunque. Non è un dettaglio di stile: senza
 * questo, una lista con tre valori assenti si disordina tutta.
 */
export const fondo = (a, b) => (a == null ? 1 : b == null ? -1 : 0)

// Una chiave per colonna. Quelle che dipendono da VPM arrivano dalla mappa che
// la pagina costruisce una volta sola.
export const ORDINI = [
  // ⚠️ L'orario (30/11/2026, Mattia: *"un ORDINA per orario"*) è **negativo**:
  // così il primo tocco, che per tutti va dal più grande al più piccolo, dà
  // la partita più vicina in cima. Una partita senza ora va in fondo al suo giorno.
  { id: 'orario', label: 'orario',        colore: C.testo,   chiave: r => r.data ? -Number(`${String(r.data).slice(0, 10).replaceAll('-', '')}${(r.ora || '23:59').slice(0, 5).replace(':', '')}`) : null },
  { id: 'quota',  label: 'quota',         colore: C.oro,     chiave: r => r.quotaGiocata ?? r.quota },
  // ⚠️ `attend.` e non `attendibilità` (22/10/2026): da quando i cinque tasti
  // stanno in una griglia 3+2, la colonna è larga ~98px e la parola intera con
  // la freccia ne chiedeva ~96 — cioè passava per un pelo, che è il margine
  // con cui in questo progetto ci si è già fatti male due volte. È anche
  // l'abbreviazione che la card usa già sotto quel numero (`ATTEND.`), quindi
  // non è una parola nuova da imparare.
  { id: 'att',    label: 'attend.',       colore: C.menta,   chiave: r => r.probGiocata },
  { id: 'vpm',    label: 'VPM',           colore: C.celeste, chiave: (r, v) => v?.get(r.id)?.punti },
  // ⚠️ Si ordina per **scelta** e non più per resa (12/10/2026): la resa
  // ordinava male — `quota × attendibilità` vuol dire che in cima finiscono le
  // quote lunghe, cioè le partite meno probabili. Misurato: ultima fra gli
  // indicatori sulle azzeccate (51,2% contro 60,3% dell'attendibilità).
  { id: 'scelta', label: 'scelta',        colore: C.testo,   chiave: (r, v) => v?.get(r.id)?.scelta },
  { id: 'voto',   label: 'voto',          colore: C.verde,   chiave: (r, v) => v?.get(r.id)?.voto },
]

// ⚠️ Si apre per **scelta** dal 30/11/2026 (Mattia), non più per voto.
export const ORDINE_DEFAULT = 'scelta'

/**
 * Il confronto di un criterio, con i pari merito già risolti.
 *
 * ⚠️ Ogni criterio ha **due criteri di riserva** (l'attendibilità, poi la
 * data): senza, due partite con lo stesso voto si scambiano di posto a ogni
 * ridisegno e la lista balla sotto le dita.
 */
export function confronto(id, vpmDi, crescente = false) {
  const o = ORDINI.find(x => x.id === id) ?? ORDINI[0]
  const verso = crescente ? -1 : 1
  return (a, b) => {
    const x = o.chiave(a, vpmDi), y = o.chiave(b, vpmDi)
    return fondo(x, y) || verso * ((y ?? 0) - (x ?? 0))
      || b.probGiocata - a.probGiocata || a.data.localeCompare(b.data)
  }
}
