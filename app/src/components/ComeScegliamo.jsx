import { C, F, S, SP } from '../theme'
import { Card } from './ui'
import Tendina from './Tendina'
import { QUOTA_MINIMA_SCHEDINA, CRITERIO_A } from '../lib/scalata'

/**
 * Il riassunto in cima alla pagina (Mattia, 30/11/2026: *"come si decidono le
 * partite, senza dilungarsi, lo vedono tutti"*). Chiuso di partenza: si legge
 * una volta, poi occupa una riga.
 * ⚠️ I numeri vengono dalle costanti, non sono ribattuti: se cambia una soglia
 * il riassunto non può restare indietro.
 */
export default function ComeScegliamo() {
  const voce = (titolo, testo, colore = C.testo) => (
    <div style={{ marginTop: SP.m }}>
      <div style={{ fontFamily: F.sans, fontSize: S.base, fontWeight: 600, color: colore }}>{titolo}</div>
      <div style={{ fontFamily: F.sans, fontSize: S.minuta, color: C.spento, lineHeight: 1.45 }}>{testo}</div>
    </div>
  )
  const n = v => String(v).replace('.', ',')
  return (
    <Card style={{ marginBottom: 10, paddingTop: 0, paddingBottom: 0 }}>
      <Tendina titolo="Come scegliamo le partite" riassunto="filtri, viola, stelle, flag e soldi">
        {voce('I filtri in cima', `Attendibilità, scelta, VPM e quota gamba decidono quali partite entrano nella scaletta. L'app le unisce in passi da almeno ${n(QUOTA_MINIMA_SCHEDINA.toFixed(2))} di quota, con 4 partite al massimo.`)}
        {voce('Il viola: il criterio A', `Una partita in viola ha attendibilità ≥ ${Math.round(CRITERIO_A.att * 100)}%, scelta ≥ ${Math.round(CRITERIO_A.scelta * 100)}% e VPM ≥ ${n(CRITERIO_A.vpm)}: sono le più solide secondo i numeri.`, C.viola)}
        {voce('★ Le stelle', 'Una partita con la stella, messa in Partite, entra nella scaletta anche se i filtri la lascerebbero fuori.', C.oro)}
        {voce('⚑ I flag', 'Servono ad appuntare le partite della scaletta. Una partita col flag resta nell\'elenco anche se un filtro la toglie, ma non entra nei passi da sola.')}
        {voce('I soldi', 'Ogni passo punta una percentuale del conto RTW (3, 5, 10 o 14%), arrotondata all\'euro in basso. Se un passo si perde, il giro va in archivio e ne riparte uno nuovo; la percentuale si cambia solo dopo un giro perso. I soldi entrano ed escono da RTW solo dalla cassa.', C.verde)}
      </Tendina>
    </Card>
  )
}
