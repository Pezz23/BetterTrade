// La prova della visita guidata di Road to Weekend (04/12/2026), sul modello
// di `prove/guida.mjs` di Beautify. Gira senza database e senza browser:
//
//   node scripts/prova-guida.mjs
//
// Fallisce se:
//   · un ruolo non ha i passi per uno stato del giro;
//   · un passo ha più di 3 frasi o più di 75 parole, o un titolo lungo;
//   · un bersaglio non esiste più come `data-guida="…"` nella pagina di quel ruolo;
//   · un ruolo in sola lettura indica un tasto che nella sua pagina non c'è;
//   · lo stato del giro si ricava male da un caso noto.
import { readFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { dirname, join } from 'node:path'
import { RUOLI, STATI, BERSAGLI, passiGuida, statoGiro } from '../src/lib/guidaRtw.js'

const src = join(dirname(fileURLToPath(import.meta.url)), '..', 'src')
const errori = []
const sbaglia = (x) => errori.push(x)

const MAX_FRASI = 3, MAX_PAROLE = 75, MAX_TITOLO = 28
const frasi = (t) => (t.match(/[^.!?]+[.!?]+/g) || [t]).filter(f => f.trim().length > 2).length

// i bersagli scritti davvero nei file di ogni ruolo
const nelCodice = {}
for (const r of RUOLI) {
  const testo = BERSAGLI[r].file.map(f => readFileSync(join(src, f), 'utf8')).join('\n')
  nelCodice[r] = new Set([...testo.matchAll(/data-guida="([^"]+)"/g)].map(m => m[1]))
  for (const b of BERSAGLI[r].nomi) if (!nelCodice[r].has(b)) sbaglia(`${r}: «${b}» non c'è più come data-guida in ${BERSAGLI[r].file.join(', ')}`)
}

let passiTot = 0
for (const r of RUOLI) for (const st of STATI) {
  const passi = passiGuida(r, st)
  if (passi.length < 3) sbaglia(`${r}/${st}: solo ${passi.length} passi`)
  if (passi[0]?.bersaglio) sbaglia(`${r}/${st}: il primo passo dev'essere al centro`)
  for (const p of passi) {
    passiTot++
    const dove = `${r}/${st} «${p.titolo}»`
    if (!p.titolo || p.titolo.length > MAX_TITOLO) sbaglia(`${dove}: titolo mancante o lungo`)
    const tutto = p.testo.join(' ')
    const f = p.testo.reduce((a, t) => a + frasi(t), 0)
    const parole = tutto.split(/\s+/).filter(Boolean).length
    if (f > MAX_FRASI) sbaglia(`${dove}: ${f} frasi (massimo ${MAX_FRASI})`)
    if (parole > MAX_PAROLE) sbaglia(`${dove}: ${parole} parole (massimo ${MAX_PAROLE})`)
    if (p.bersaglio && !BERSAGLI[r].nomi.includes(p.bersaglio)) sbaglia(`${dove}: indica «${p.bersaglio}», che ${r} non ha`)
    // un numero scritto a mano nel testo è una soglia che resterà indietro
    if (/\b(61|65|68|72|75)\s?%/.test(tutto)) sbaglia(`${dove}: una soglia scritta a mano`)
  }
}

// lo stato del giro, sui casi noti
const casi = [
  [{ aperto: false }, 'nessuno'],
  [{ aperto: true, passi: [{ esito: 'aperto', confermato_il: null }], frontiera: 0, totali: 1 }, 'daConfermare'],
  [{ aperto: true, passi: [{ esito: 'vinto' }, { esito: 'aperto', confermato_il: '2026-12-04' }], frontiera: 1, totali: 2 }, 'inCorso'],
  [{ aperto: true, passi: [{ esito: 'vinto' }], frontiera: 1, totali: 1 }, 'finito'],
  // chi segue: le righe di banco_utente() hanno `confermato`, e niente frontiera
  [{ aperto: true, passi: [{ esito: 'aperto', confermato: true }] }, 'inCorso'],
  [{ aperto: true, passi: [{ esito: 'vinto' }, { esito: 'aperto', confermato: false }] }, 'daConfermare'],
  [{ aperto: true, passi: [{ esito: 'vinto' }] }, 'finito'],
]
for (const [dati, atteso] of casi) {
  const x = statoGiro(dati)
  if (x !== atteso) sbaglia(`statoGiro ${JSON.stringify(dati)} → ${x}, atteso ${atteso}`)
}

console.log(`visita guidata: ${RUOLI.length} ruoli × ${STATI.length} stati, ${passiTot} fumetti, ${casi.length} casi di stato`)
for (const r of RUOLI) console.log(`  ${r.padEnd(7)} bersagli: ${BERSAGLI[r].nomi.join(', ')}`)
if (errori.length) {
  console.log(`\n✗ ${errori.length} problemi:`)
  for (const e of errori) console.log(`  · ${e}`)
  process.exit(1)
}
console.log('✓ tutto a posto')
