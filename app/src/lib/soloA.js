import { giocataArrivata } from './esito.js'
import { eCriterioA } from './scalata.js'

// «E se avessi giocato solo il criterio A?» (Mattia, 30/11/2026), sui passi
// che `solo_criterio_a` (sql/69) legge dal database.
//
// La regola, scelta (a): **gli stessi passi, tenendo solo le gambe A**, con la
// stessa puntata. La quota è il prodotto delle quote A salvate nel passo.
//   · nessuna gamba A      → passo non giocato, 0 €
//   · tutte A              → identico al vero (soldi veri, bonus e cash out compresi)
//   · solo alcune A        → vinto se tutte le A sono arrivate, sennò −puntata
//   · una A senza risultato → in attesa, fuori dai conti
// ⚠️ **Un passo VINTO senza cash out ha tutte le gambe pagate**, anche quelle
// che il risultato finale dà perse: è il «pagamento anticipato» (la squadra va
// avanti di due gol e il bookmaker paga). Il 22/11 Atalanta-Inter 4-4 e
// Marseille-Le Mans 2-3 stavano in un passo pagato 189 €. Il risultato finale
// si guarda solo sui passi persi e sui cash out.
// ⚠️ Sta qui e non nel componente perché Node la può provare sui dati veri.

const cent = (x) => Math.round(x * 100) / 100

export function passoSoloA(p) {
  const gambe = p.gambe || []
  const a = gambe.filter(eCriterioA)
  const puntata = Number(p.puntata), vero = Number(p.vero)
  if (!a.length) return { ...p, stato: 'saltato', nA: 0, soloA: 0, vero }
  if (a.length === gambe.length) return { ...p, stato: 'uguale', nA: a.length, soloA: vero, vero, esitoA: p.esito }
  const pagato = p.esito === 'vinto' && !p.cashout
  const esiti = a.map(g => pagato || giocataArrivata(g.giocata, g.gol_casa, g.gol_trasferta))
  const quotaA = a.reduce((q, g) => q * Number(g.quota), 1)
  if (esiti.includes(false)) return { ...p, stato: 'diverso', nA: a.length, quotaA, esitoA: 'perso', soloA: -puntata, vero }
  if (esiti.includes(null)) return { ...p, stato: 'attesa', nA: a.length, quotaA, soloA: 0, vero }
  return { ...p, stato: 'diverso', nA: a.length, quotaA, esitoA: 'vinto', soloA: cent(puntata * (quotaA - 1)), vero }
}

export function riassuntoSoloA(passi) {
  const righe = (passi || []).map(passoSoloA)
  const contati = righe.filter(r => r.stato !== 'attesa')
  const giocatiA = contati.filter(r => r.stato !== 'saltato')
  return {
    righe,
    vero: cent(contati.reduce((s, r) => s + r.vero, 0)),
    soloA: cent(contati.reduce((s, r) => s + r.soloA, 0)),
    passi: contati.length,
    giocatiA: giocatiA.length,
    presiA: giocatiA.filter(r => r.esitoA === 'vinto').length,
    saltati: righe.filter(r => r.stato === 'saltato').length,
    uguali: righe.filter(r => r.stato === 'uguale').length,
    diversi: righe.filter(r => r.stato === 'diverso').length,
    inAttesa: righe.filter(r => r.stato === 'attesa').length,
  }
}
