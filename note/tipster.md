# Il Tipster di AroS: progetto (10/12/2026)

**Stato: PROPOSTA, da approvare da Mattia. Nessun codice scritto, niente installato.**
Mattia, 10/12: per ora solo il documento che spiega BetterTrade ad AroS, `note/bettertrade-per-aros.md`.

Richiesta di Mattia (10/12): un agente di AroS che tenga aggiornati i dati, controlli e
pianifichi i crediti e prepari la scaletta della settimana.

## Le decisioni di Mattia (10/12)

1. **Scaletta** = le partite da giocare: 2 o 3 vicine per giorno e orario, quota totale
   almeno **1,90**, e fra un passo e l'altro il tempo di vedere l'esito.
2. La scaletta si **propone** soltanto: nell'app la inserisce Mattia.
3. L'aggiornamento **parte da solo**.

## Chi fa cosa

| | fa | non fa |
|---|---|---|
| **Script di BetterTrade** (nessuna AI) | backup, aggiornamento, crediti, scaletta, rapporto | non scrive in Road to weekend |
| **Tipster** (agente di AroS) | legge il rapporto, lo spiega, segnala i problemi, porta la scaletta a Mattia | non stima probabilità, non cambia le partite scelte, non lancia comandi, non gioca |
| **Mattia** | gioca, conferma, segna esiti e cash out, decide le importazioni dubbie | |

⚠️ Siccome aggiornamento e scaletta li fa lo script da solo, all'agente basta **leggere un
file**: solo `Read`, niente `Bash`, nessuna chiave. È più semplice e più sicuro dei tre
comandi ipotizzati all'inizio, e in AroS non serve una lista di comandi nella guardia.

## 1. L'aggiornamento automatico (`btscout/scripts/tipster.js`)

Martedì e venerdì alle 18:30, con launchd. In ordine:

1. **Crediti**: si leggono gratis da `/sports/` (provato il 10/12: 0 usati, 381 rimasti).
2. **Backup**, e si contano le tabelle: se non sono 19 riprova, poi si ferma. Senza backup
   completo non si scrive niente.
3. **`aggiorna.js --esegui`** se dopo il giro restano almeno **84 crediti** (due giri da 42).
   Sotto la riserva salta le quote, aggiorna solo i risultati con
   `aggiorna-risultati.js --esegui` (gratis) e lo scrive nel rapporto: il giro lo decide Mattia.
4. **`verifica-coerenza.js`**, la scaletta e il rapporto.

⚠️ Due giri non partono mai insieme, e un giro già fatto nello stesso giorno non si ripete.
⚠️ `aggiornamento.plist` esiste ma **non è installato**, e lancia `aggiorna.js` senza backup né
riserva: va cambiato, non installato com'è.
⚠️ **Mac**: se dorme, launchd recupera al risveglio. Se è **spento** il giro si perde (il
commento nel plist dice il contrario): serve un controllo all'accesso, «l'ultimo giro manca?».
⚠️ **Da provare per primo**: il repo sta sulla Scrivania, che macOS protegge. Un programma
avviato da launchd può essere bloccato e servire un permesso dato da Mattia.

**Piano dei crediti**: 500 al mese, 42 a giro, 8-9 giri al mese = 336-378. Dicembre: 381
rimasti, 6 giri fino al 29/12 (11, 15, 18, 22, 25, 29) = 252, ne avanzano **129**.

## 2. La scaletta (`btscout/lib/scaletta.js`, regole pure con la loro prova)

- **Candidate**: segno secco, mai la X; quota ≥ 1,30; attendibilità ≥ 61%, il «consigliato» di
  Road to weekend. Esclusa una partita in cui il campo contraddice il mercato (scelta nulla).
  Attendibilità, scelta, VPM, viola e soglie vengono da `app/src/lib`, **mai riscritti**.
- **Passo**: 2 partite, o 3 solo se nessuna coppia di quelle arriva a 1,90. Fischi d'inizio
  entro **2 ore** l'uno dall'altro.
- **Distanza**: il passo dopo comincia almeno **2 ore e mezza** dopo l'ultimo fischio
  d'inizio del passo prima, cioè circa mezz'ora dopo la fine.
- **Scelta**: la sequenza con più passi, **al massimo 4** (`MAX_PASSI`); a parità quella con più
  partite viola, poi la più probabile.
- **Periodo**: dall'aggiornamento ai 7 giorni dopo. Il giro successivo la rifà: un passo già
  proposto e non ancora cominciato può cambiare con le quote, e il rapporto dice **cosa** è cambiato.
- Se non c'è abbastanza materiale ci sono meno passi, o nessuno. Le soglie non si allargano da sole.

**Prova in sola lettura sulle partite del 11-17/12** (24 candidate, 10 viola):

| regola | passi |
|---|---|
| solo viola, finestra 3 ore | 2 |
| **viola prima, poi le altre ≥ 61%; finestra 2 ore, distanza 2 ore e mezza** | **4** |
| come sopra, finestra 3 ore | 5 |

| passo | partite | quota | probabilità |
|---|---|---|---|
| 1 | sab 12, 13:00 Hertha-Darmstadt **1** (viola) · 13:30 Preston-Middlesbrough **2** (viola) | 1,91 | 45% |
| 2 | sab 12, 16:00 West Ham-Bristol City **1** · 16:00 Wolves-Millwall **1** (viola) | 2,01 | 43% |
| 3 | dom 13, 18:30 Mechelen-St. Gilloise **2** (viola) · 19:30 Modena-Catanzaro **1** | 2,00 | 41% |
| 4 | lun 14, 20:45 Juventus-Monza **1** (viola) · 21:15 Benfica-Braga **1** | 1,98 | 44% |

⚠️ Un passo vince **meno di una volta su due**, e tutti e quattro insieme circa **3-4 volte su
100**. Sullo storico la scalata meccanica perde (`note/scalata.md`): la scaletta fa risparmiare
lavoro, non rende il gioco vincente, e il rapporto lo scrive.

## 3. Il rapporto e il registro

Ogni giro scrive in `btscout/tipster/` (gitignorata) `ultimo.md`, che legge l'agente, e una
copia con la data. Dentro: esito del giro, crediti e piano, cose da guardare (partite senza
risultato, importazioni da decidere), scaletta, e com'è andata quella di prima.

- **Ogni scaletta proposta resta salvata com'era** con le sue quote. L'esito si calcola con
  `app/src/lib/esito.js`. Senza, fra tre mesi non si sa se il Tipster sceglie bene.
- ⚠️ **Niente soldi, nomi, puntate o conti**, né di Mattia né di chi segue il banco: i soldi
  di MattiaP arrivano ad AroS solo dall'export (`note/dati.md`).

## 4. L'agente in AroS

Nasce da lì, con `crea-agente` (proposta, prova, «in prova», sì di Mattia): qui si scrive
soltanto il briefing. Solo lettura, gradino 1, sul file `ultimo.md`. Lo apre Mattia in una
sessione: se Claude Pro si possa usare per le automazioni è una domanda ancora aperta in
AroS, e **questo progetto non ne ha bisogno**.
Se il rapporto è più vecchio di 4 giorni, l'agente lo dice per prima cosa.
Più avanti, se serve: cercare sul web infortuni e turnover per le partite proposte, come
avvertenza e mai come probabilità.

## L'ordine del lavoro

1. Scaletta e rapporto, lanciati a mano: Mattia li guarda su una settimana vera.
2. Giro automatico con backup, riserva e controllo all'accesso; prova del permesso di macOS.
3. Briefing per AroS, e là l'agente.
