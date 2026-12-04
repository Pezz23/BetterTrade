import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { C, F, S, SP, R, alpha } from '../theme'
import { passiGuida } from '../lib/guidaRtw'

// LA VISITA GUIDATA DI ROAD TO WEEKEND (04/12/2026). I testi stanno in
// `lib/guidaRtw.js`; qui il velo, il fumetto e i comandi. Il metodo viene da
// Beautify (`src/guida/Benvenuto.tsx`), riscritto e non copiato.
//
// ⚠️⚠️ **La visita indica e non preme mai niente.** Qui i pulsanti muovono
// soldi veri: «Conferma giocata» apre il giro, ✓ e ✗ aprono «Sistema i conti».
// Tre difese, una sopra l'altra:
//   1. la visita si disegna **fuori** da `#root` (portale su `body`), e
//      `#root` diventa `inert` finché è aperta: niente tocchi, niente
//      tastiera, niente fuoco sui pulsanti della pagina;
//   2. un **velo** a tutto schermo raccoglie ogni tocco, e la luce sul
//      pulsante è disegnata **sopra** il velo con `pointerEvents: none`: il
//      dito sul pulsante illuminato tocca il velo, non il pulsante;
//   3. il velo ferma la propagazione: nell'albero di React un portale fa
//      risalire gli eventi ai genitori, che stanno dentro la pagina.
// ⚠️ Un bersaglio che non compare entro `ATTESA` ms **non salta il passo**
// (Beautify lo saltava): diventa un fumetto al centro con lo stesso testo,
// sennò la visita resta a metà.

const ATTESA = 1500
const SCORRIMENTO = 50
const STRATO = 3000   // sopra le barre fisse (100) e le schede

function useScorrimento(avanti, indietro) {
  const inizio = useRef(null)
  return {
    onTouchStart: (e) => { const t = e.touches[0]; inizio.current = { x: t.clientX, y: t.clientY } },
    onTouchEnd: (e) => {
      const a = inizio.current; inizio.current = null
      if (!a) return
      const t = e.changedTouches[0]
      const dx = t.clientX - a.x
      if (Math.abs(dx) < SCORRIMENTO || Math.abs(dx) < Math.abs(t.clientY - a.y) * 1.5) return
      if (dx < 0) avanti(); else indietro()
    },
  }
}

const tastoStile = (pieno) => ({
  minHeight: 36, padding: `0 ${SP.xl}px`, cursor: 'pointer', borderRadius: R.m,
  fontFamily: F.sans, fontSize: S.media, fontWeight: 600,
  color: pieno ? C.fondo : C.spento,
  background: pieno ? C.rosso : 'transparent',
  border: `1px solid ${pieno ? C.rosso : alpha(C.testo, 0.18)}`,
})

function Contenuto({ passo, i, totale, avanti, indietro, salta }) {
  const ultimo = i === totale - 1
  return (<>
    <button onClick={salta} style={{ position: 'absolute', top: SP.s, right: SP.s, minHeight: 36, padding: `0 ${SP.l}px`,
      background: 'transparent', border: 'none', cursor: 'pointer', fontFamily: F.sans, fontSize: S.base, color: C.spento }}>
      Salta
    </button>
    <div style={{ fontFamily: F.sans, fontSize: S.titolo, fontWeight: 700, color: C.testo, paddingRight: 56 }}>{passo.titolo}</div>
    {passo.testo.map(t => (
      <p key={t} style={{ margin: `${SP.m}px 0 0`, fontFamily: F.sans, fontSize: S.media, lineHeight: 1.5, color: C.spento }}>{t}</p>
    ))}
    <div style={{ display: 'flex', alignItems: 'center', gap: SP.m, marginTop: SP.xl }}>
      <span aria-live="polite" style={{ fontFamily: F.mono, fontSize: S.base, color: C.fioco }}>{i + 1} di {totale}</span>
      <span style={{ marginLeft: 'auto' }} />
      {i > 0 && <button onClick={indietro} style={tastoStile(false)}>Indietro</button>}
      <button onClick={avanti} autoFocus style={tastoStile(true)}>{ultimo ? 'Fine' : 'Avanti'}</button>
    </div>
  </>)
}

const scatola = {
  position: 'fixed', zIndex: STRATO + 2, boxSizing: 'border-box', padding: `${SP.xl}px ${SP.xxl}px ${SP.l}px`,
  background: C.pannello, border: `1px solid ${alpha(C.rosso, 0.45)}`, borderRadius: R.xl,
  boxShadow: '0 12px 40px rgba(0,0,0,0.55)',
}

function Passo({ passo, comandi }) {
  const scorri = useScorrimento(comandi.avanti, comandi.indietro)
  const fumetto = useRef(null)
  const bersaglio = useRef(null)
  const [pos, setPos] = useState(null)
  const [centro, setCentro] = useState(!passo.bersaglio)

  const calcola = useCallback(() => {
    const el = bersaglio.current
    if (!el || !el.isConnected) return
    const r = el.getBoundingClientRect()
    if (!r.width || !r.height) return
    const vw = window.innerWidth, vh = window.innerHeight
    const larghezza = Math.min(340, vw - 24)
    const altezza = fumetto.current?.offsetHeight ?? 200
    const sotto = vh - r.bottom >= altezza + 24 || vh - r.bottom >= r.top
    const alto = sotto ? Math.min(r.bottom + 14, vh - altezza - 12) : Math.max(r.top - altezza - 14, 12)
    const sinistra = Math.min(Math.max(r.left + r.width / 2 - larghezza / 2, 12), vw - larghezza - 12)
    const freccia = Math.min(Math.max(r.left + r.width / 2 - sinistra, 22), larghezza - 22)
    setPos({ sinistra, alto, larghezza, freccia, sotto, r: { x: r.left, y: r.top, w: r.width, h: r.height } })
  }, [])

  // cerca l'elemento (la pagina può ancora caricare), lo porta in vista e posiziona il fumetto
  useEffect(() => {
    if (!passo.bersaglio) return
    let finito = false
    const fine = Date.now() + ATTESA
    const cerca = () => {
      if (finito) return
      const el = [...document.querySelectorAll(`[data-guida="${passo.bersaglio}"]`)]
        .find(e => { const r = e.getBoundingClientRect(); return r.width > 0 && r.height > 0 })
      if (el) {
        bersaglio.current = el
        el.scrollIntoView({ block: 'center' })
        window.requestAnimationFrame(calcola)
        return
      }
      if (Date.now() > fine) { setCentro(true); return }
      window.setTimeout(cerca, 120)
    }
    cerca()
    return () => { finito = true; bersaglio.current = null }
  }, [passo.bersaglio, calcola])

  useEffect(() => {
    window.addEventListener('resize', calcola)
    window.addEventListener('scroll', calcola, true)
    return () => { window.removeEventListener('resize', calcola); window.removeEventListener('scroll', calcola, true) }
  }, [calcola])

  // dopo il primo disegno si conosce l'altezza vera del fumetto
  useLayoutEffect(() => { if (pos && fumetto.current) calcola() }, [pos === null, passo.titolo, calcola]) // eslint-disable-line react-hooks/exhaustive-deps

  if (centro) return (
    <div style={{ position: 'fixed', inset: 0, zIndex: STRATO + 1, display: 'grid', placeItems: 'center', padding: SP.xxl,
      background: 'rgba(0,0,0,0.6)' }} {...scorri}>
      <div role="dialog" aria-modal="true" aria-label={passo.titolo}
        style={{ ...scatola, position: 'relative', width: 'min(360px, 100%)' }}>
        <Contenuto passo={passo} {...comandi} />
      </div>
    </div>
  )
  return (<>
    {pos && <div aria-hidden="true" data-guida-luce="" style={{ position: 'fixed', zIndex: STRATO + 1, pointerEvents: 'none',
      left: pos.r.x - 6, top: pos.r.y - 6, width: pos.r.w + 12, height: pos.r.h + 12, borderRadius: R.xl,
      boxShadow: `0 0 0 100vmax rgba(0,0,0,0.6), 0 0 0 2px ${C.rosso} inset` }} />}
    <div ref={fumetto} role="dialog" aria-label={passo.titolo} {...scorri}
      style={{ ...scatola, visibility: pos ? 'visible' : 'hidden',
        ...(pos ? { left: pos.sinistra, top: pos.alto, width: pos.larghezza } : { left: 12, top: 12, width: Math.min(340, window.innerWidth - 24) }) }}>
      {pos && <span aria-hidden="true" style={{ position: 'absolute', left: pos.freccia, width: 14, height: 14, marginLeft: -7,
        background: C.pannello, transform: 'rotate(45deg)', border: `1px solid ${alpha(C.rosso, 0.45)}`,
        ...(pos.sotto ? { top: -8, borderRight: 0, borderBottom: 0 } : { bottom: -8, borderLeft: 0, borderTop: 0 }) }} />}
      <Contenuto passo={passo} {...comandi} />
    </div>
  </>)
}

export default function GuidaRtw({ ruolo, stato, onChiudi }) {
  const passi = passiGuida(ruolo, stato)
  const [i, setI] = useState(0)

  // ⚠️ La pagina sotto diventa inerte: è la difesa che vale anche per la tastiera.
  useEffect(() => {
    const radice = document.getElementById('root')
    if (!radice) return
    const prima = radice.inert
    radice.inert = true
    return () => { radice.inert = prima }
  }, [])

  const vai = useCallback((n) => {
    if (n < 0) return
    if (n >= passi.length) { onChiudi(); return }
    setI(n)
  }, [passi.length, onChiudi])

  useEffect(() => {
    const tasto = (e) => {
      if (e.key === 'Escape') onChiudi()
      else if (e.key === 'ArrowRight') vai(i + 1)
      else if (e.key === 'ArrowLeft') vai(i - 1)
    }
    // ⚠️ In cattura: il portale ferma la propagazione, e un ascoltatore normale
    // su `window` non sentirebbe più Esc (provato il 4/12 sulla pagina finta).
    window.addEventListener('keydown', tasto, true)
    return () => window.removeEventListener('keydown', tasto, true)
  }, [onChiudi, vai, i])

  const ferma = (e) => e.stopPropagation()
  const comandi = { i, totale: passi.length, avanti: () => vai(i + 1), indietro: () => vai(i - 1), salta: onChiudi }
  return createPortal(
    <div data-guida-visita="" onClick={ferma} onPointerDown={ferma} onTouchStart={ferma} onTouchEnd={ferma}>
      {/* il velo: raccoglie ogni tocco che non cade sul fumetto */}
      <div data-guida-velo="" style={{ position: 'fixed', inset: 0, zIndex: STRATO, touchAction: 'none' }} />
      <Passo key={i} passo={passi[i]} comandi={comandi} />
    </div>,
    document.body,
  )
}
