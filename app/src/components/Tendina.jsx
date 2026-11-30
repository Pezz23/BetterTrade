import { useState } from 'react'
import { C, F, alpha, S, SP } from '../theme'

// Una riga che si apre al tocco. Nata in Road to weekend, qui dal 30/11/2026
// perché la usa anche il riassunto «Come scegliamo le partite».
export default function Tendina({ titolo, riassunto, children, colore = C.spento }) {
  const [aperta, setAperta] = useState(false)
  return (
    <div style={{ borderTop: `1px solid ${alpha(C.testo, 0.08)}` }}>
      <button onClick={() => setAperta(a => !a)} style={{
        display: 'flex', alignItems: 'baseline', gap: SP.m, width: '100%', padding: `${SP.l}px 0`,
        background: 'transparent', border: 'none', cursor: 'pointer', textAlign: 'left', color: C.testo,
      }}>
        <span style={{ fontFamily: F.mono, fontSize: S.base, color: colore, flexShrink: 0 }}>{aperta ? '▾' : '▸'}</span>
        <span style={{ fontFamily: F.sans, fontSize: S.corpo, fontWeight: 600, color: C.testo, flexShrink: 0 }}>{titolo}</span>
        {/* ⚠️ Il riassunto si **taglia** e non va a capo: è una riga sola per
            costruzione, e una larghezza elastica senza `minWidth: 0` uscirebbe. */}
        {!aperta && riassunto && (
          <span style={{ flex: 1, minWidth: 0, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap',
            fontFamily: F.sans, fontSize: S.minuta, color: C.spento }}>{riassunto}</span>
        )}
      </button>
      {aperta && <div style={{ paddingBottom: SP.m }}>{children}</div>}
    </div>
  )
}
