import { useState, useEffect } from 'react'
import { supabase } from '../supabase'
import { riassuntoSoloA } from '../lib/soloA'
import { C, F, S, SP, alpha } from '../theme'
import { Card, Etichetta } from './ui'

// «E se avessi giocato solo il criterio A?» (Mattia, 30/11/2026), in Archivio
// sotto i numeri del 4/11. Gli stessi passi, tenendo solo le gambe viola, con
// la stessa puntata: la regola sta in `lib/soloA.js`, i dati in
// `solo_criterio_a` (sql/69), con la stessa riservatezza di `statistiche_rtw`.

const euro = (x) => `${x > 0 ? '+' : x < 0 ? '−' : ''}${Math.abs(x).toFixed(2).replace('.', ',')} €`
const tinta = (x) => (x > 0 ? C.verde : x < 0 ? C.rosso : C.testo)
const giorno = (t) => new Date(t).toLocaleDateString('it-IT', { day: '2-digit', month: '2-digit', timeZone: 'Europe/Rome' })
const NOME = { saltato: 'nessuna A', uguale: 'tutte A', diverso: 'solo le A', attesa: 'in attesa' }

export default function SoloCriterioA({ aggiorna = 0, banco = false }) {
  const [d, setD] = useState(null)
  const [errore, setErrore] = useState(null)
  const [aperta, setAperta] = useState(false)
  useEffect(() => {
    supabase.rpc('solo_criterio_a', banco ? { p_banco: true } : {}).then(({ data, error }) => {
      if (error) setErrore(error.message); else { setD(riassuntoSoloA(data)); setErrore(null) }
    })
  }, [aggiorna, banco])

  if (errore) return (
    <Card style={{ marginBottom: SP.m }}><div style={{ fontFamily: F.sans, fontSize: S.base, color: C.rosso }}>{errore}</div></Card>
  )
  if (!d) return null
  const diff = Math.round((d.soloA - d.vero) * 100) / 100
  return (
    <Card style={{ marginBottom: SP.m, boxShadow: `inset 3px 0 0 ${C.viola}` }}>
      <Etichetta colore={C.viola}>SE AVESSI GIOCATO SOLO IL CRITERIO A</Etichetta>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: SP.s, textAlign: 'center', marginTop: SP.m }}>
        {[['GIOCATO DAVVERO', d.vero], ['SOLO A', d.soloA]].map(([l, v]) => (
          <div key={l} style={{ minWidth: 0 }}>
            <Etichetta>{l}</Etichetta>
            <div style={{ fontFamily: F.mono, fontSize: S.titolo, fontWeight: 700, color: tinta(v), marginTop: 3 }}>{euro(v)}</div>
          </div>
        ))}
      </div>
      <div style={{ fontFamily: F.sans, fontSize: S.base, textAlign: 'center', marginTop: SP.s, color: C.testo }}>
        {diff === 0 ? 'Stesso risultato' : <>Col solo A: <b style={{ color: tinta(diff) }}>{euro(diff)}</b></>}
      </div>
      <div style={{ fontFamily: F.sans, fontSize: S.micro, color: C.fioco, marginTop: SP.s, textAlign: 'center', lineHeight: 1.5 }}>
        stessi {d.passi} passi dal 4/11, stessa puntata · col solo A {d.giocatiA} giocati, {d.presiA} presi · {d.saltati} senza partite A
        {d.inAttesa > 0 && ` · ${d.inAttesa} in attesa di risultato`}
      </div>
      <button onClick={() => setAperta(a => !a)} style={{ display: 'block', margin: `${SP.m}px auto 0`, background: 'transparent', border: 'none',
        cursor: 'pointer', fontFamily: F.sans, fontSize: S.minuta, color: C.spento }}>
        {aperta ? '▾ chiudi' : '▸ passo per passo'}
      </button>
      {aperta && (
        <div style={{ marginTop: SP.s }}>
          <div style={{ display: 'grid', gridTemplateColumns: '42px minmax(0,1fr) 74px 74px', gap: 6, fontFamily: F.sans, fontSize: S.micro, color: C.fioco, paddingBottom: 4 }}>
            <span /><span>partite A nel passo</span><span style={{ textAlign: 'right' }}>davvero</span><span style={{ textAlign: 'right' }}>solo A</span>
          </div>
          {[...d.righe].reverse().map(r => (
            <div key={r.id} style={{ display: 'grid', gridTemplateColumns: '42px minmax(0,1fr) 74px 74px', gap: 6, alignItems: 'baseline',
              padding: '5px 0', borderTop: `1px solid ${alpha(C.testo, 0.06)}`, fontFamily: F.mono, fontSize: S.micro,
              color: r.stato === 'attesa' ? C.fioco : C.testo }}>
              <span>{giorno(r.quando)}</span>
              <span style={{ fontFamily: F.sans, color: r.stato === 'diverso' ? C.viola : C.spento, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                {NOME[r.stato]} {r.gambe.length > 1 && `${r.nA}/${r.gambe.length}`}{r.quotaA && r.stato === 'diverso' ? ` @${r.quotaA.toFixed(2).replace('.', ',')}` : ''}
              </span>
              <span style={{ textAlign: 'right', color: tinta(r.vero) }}>{euro(r.vero)}</span>
              <span style={{ textAlign: 'right', color: r.stato === 'attesa' ? C.fioco : tinta(r.soloA) }}>{r.stato === 'attesa' ? '…' : euro(r.soloA)}</span>
            </div>
          ))}
        </div>
      )}
    </Card>
  )
}
