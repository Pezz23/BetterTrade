# STATO — BetterTrade

> **La to-do e il punto esatto in cui siamo.** Si legge all'inizio di ogni
> sessione e si aggiorna quando una task cambia stato.
>
> ⚠️⚠️ **Alleggerito il 22/10/2026**: tutto quello che è **chiuso** è passato in
> [STORICO.md](STORICO.md) — stesso testo, non riassunto. Qui resta **dove
> siamo, cosa è in corso e cosa è ancora aperto**. Lo storico si apre quando
> serve capire *perché* una cosa è fatta così, non per sapere cosa manca.

**Ultimo aggiornamento:** 10 dicembre 2026 (solo dati) · app alla versione **1.94.00**
(pushato). Migrazioni `sql/54`-`69` applicate; la funzione `aggiorna-risultati` è alla **versione 8** (con E2 e G1).

## ▶️ DOVE SIAMO — 4 dicembre 2026, leggi questo per primo

**Il 18/12, solo dati** (alle 14:20, prima delle 18): routine completa, backup 19/19, **301 crediti**
(38 usati: Ligue 2 e Conference senza partite in programma), calendario fino al 21/1, 150 partite fino a
lunedì 21/12 ma **nessuna con Bet365**: football-data non aveva ancora il blocco del weekend. Un giro
dopo le 18 lo porta (~42 crediti). Importazioni a 0, saldi coerenti; senza risultato da ieri sera
Craiova-København (Conference, 17/12).

**Il 14/12, solo dati:** routine completa (backup 19/19, `aggiorna.js`), **339 crediti** rimasti,
calendario fino al 21/1 (181 partite entro il 21/12), Importazioni a 0, saldi coerenti. Il passaggio ESPN
è caduto per la rete (ECONNRESET, poi ENOTFOUND) e **il processo è rimasto appeso 48 minuti** invece di
fermarsi: fermato e rilanciato, finito pulito; i risultati del weekend erano già entrati. Ancora senza
risultato, probabili rinvii: Kortrijk-Mechelen (23/10), Castellon-Eibar (6/11), Olympiakos-AEK (5/12);
nuove fra le rinviate Den Haag-Excelsior (6/12) e Kairat-Craiova (10/12).

**Il 10/12, solo dati:** routine completa (`aggiorna.js`) alle 9:58, più i risultati da ESPN:
276 partite in calendario fino al 20/1 (250 entro il 21/12), **381 crediti** rimasti,
Importazioni a 0. Senza risultato né su football-data né su ESPN: Olympiakos-AEK del 5/12
e Den Haag-Excelsior del 6/12 (probabili rinvii, non verificato).
✅ **Export per AroS a posto, non più in sospeso** (Mattia, 10/12: si parte da oggi): `AROS_DAL` è
`2026-12-10`, **novembre non si esporta**, il primo file è `bettertrade-2026-12.csv`, a
gennaio: lo chiede da sola la coda di `aggiorna.js`. ⚠️ **Da sistemare in AroS, non qui:** il
saldo iniziale è **52,37 €** (inizio del 10/12 a Roma), non 47,37 €: quello comprende già il −5 €
segnato il 10/12 alle 16:25, che sarà nel file e si conterebbe due volte.

**Il 4/12** (`1.93.00`):
- Routine completa al mattino: calendario fino al 14/12, 288 partite, crediti di
  dicembre ripartiti (443 dopo il giro).
- **League One (ENG3) e Grecia (GRE1)** aggiunte: storico di 8.042 partite, calendario,
  quote, ESPN, derby, misura di angoli e cartellini, Andamento ricalcolato. Verificato
  che abbiano attendibilità, VPM e scelta: due greche già viola (Panathinaikos-Aris,
  PAOK-Volos), quindi entrano in Partite e in RTW come le altre.
- **Quote 1X2 solo europee** (decisione di Mattia): un giro costa ~42 crediti invece di 57.
  **Misurato** (8 crediti, 67 partite): l'attendibilità si sposta di 0,17 punti in media,
  0,50 al massimo; favorito e viola non cambiano mai.
- ✅ **Chiave di Supabase rinnovata** (`SUPABASE_ACCESS_TOKEN`), **scade il 4/12/2027**: ristretta al
  solo progetto BetterTrade, con Edge Functions in lettura e scrittura e Project settings in
  sola lettura. Funzione `aggiorna-risultati` ripubblicata (versione 8): il tasto del telefono
  scarica anche E2 e G1. **Provato da Mattia col tasto il 4/12: funziona.**
- Dettagli in `note/dati.md`, in fondo.
- **Visita guidata di RTW** (`1.94.00`, briefing del brain): il «?» rosso in «Come scegliamo
  le partite» spiega i passi dallo stato del giro, per chi gioca, chi segue e l'aiutante. Non
  preme niente (provato su pagina finta). «Come scegliamo» ora la vede anche chi segue il banco.
  ✅ **Provata da Mattia sul telefono il 4/12: funziona.** Dettagli in `note/scalata.md`.
- **Export dei soldi per il Contabile di AroS** (briefing di AroS, solo `btscout/`): un CSV
  al mese con i soldi di **MattiaP**, `scripts/export-aros.js --mese=AAAA-MM
  --esegui`; in coda a `aggiorna.js` chiede se esportare i mesi chiusi mancanti. Provato
  in una cartella temporanea: novembre 13 righe, −125,41 €, i conti tornano coi 59,91 €
  dell'app. La partenza era il 26/11, **spostata al 10/12** (sopra). Dettagli in
  `note/dati.md`, in fondo.

## ▶️ Il 30 novembre 2026

**Il 27/11, solo dati:** routine completa (`aggiorna.js`) alle 12:13, calendario e quote
fino al **10/12** (253 partite), 57 partite di coppa nuove, **167 crediti** rimasti.
Senza risultato Kortrijk-Mechelen del 23/10 e Castellon-Eibar del 6/11 (quasi certamente
rinviate). Brighton-Craiova di Conference non era ancora su ESPN.

**Il 29/11:** le istruzioni di RTW per il gruppo, in un documento di claude.ai
(«Road to weekend, spiegato semplice»). Mattia: *«troppo lunghe, lasciale lì per ora»*.

**Il 30/11** (`1.92.00`, `sql/69`, `2af6c06`, tutto pubblicato):
- **RTW, «Come scegliamo le partite»**: riga chiusa in cima al PIANO, per tutti. Spiega
  filtri, viola, stelle (entrano anche oltre i filtri), flag (appuntano), soldi.
- **RTW, «Se avessi giocato solo il criterio A»** in Archivio: gli stessi passi dal 4/11,
  solo le gambe viola, stessa puntata. Sul banco: **giocato −101,28 €, solo A +36,12 €**
  (30 passi, 3 del 29/11 in attesa di risultato). Chi segue vede la propria parte.
  ⚠️ Un passo vinto senza cash out conta tutte le gambe prese (**pagamento anticipato**).
- **Partite**: tasto **orario** (prima la più vicina), e la pagina si apre per **scelta**.
- ⚠️ Riassunto e card guardati solo con dati finti; l'orario provato solo da terminale.

**Da provare con Mattia:** le tre cose del 30/11 sul telefono; le candele dal 6/11; la ✗
dal pop-up; «Il tuo conto» di chi segue e la Visione Admin degli aiutanti; i 10 € a
Laboratorio (era a −0,06 in RTW).

## ▶️ Il 25 novembre 2026

**Il 25/11** (`1.90.00`-`1.91.00`, `sql/66`-`68`, tutto pubblicato):
- **La prova vera è riuscita**: due giocate incassate il 24/11 sera, conto app
  **4.097,67 € = bookmaker** (confermato da Mattia). Cassa 2.913,59 + RTW 1.184,08.
- **Candele** in Bilancio al posto della linea: giorno, settimana, mese **solari**, una
  per periodo anche piatta. La schedina sta nel **giorno della partita**, gli stoppini
  nascono solo dagli esiti, un deposito è uno scalino. Viste da Mattia: *«perfetto»*.
- **Spunta «Cash out»** nel pop-up, sulla ✓. I passi `1926` e `2007` sono segnati; il
  `1954` di MattiaP no (pagamento anticipato). **Da ora li traccia Mattia**: non si
  segnano e non si deducono da qui.
- ⚠️ Laboratorio è a **−0,06** in RTW (i centesimi del banco): Mattia ci sposta 10 €.
- **Candele dal 6/11** con lo storico di RTW (data di Mattia), per Tutto, Slot e RTW; il
  Registro resta dal 24/11. L'allineamento è uno scalino. Le candele vecchie non sono
  segnate diverse. ⚠️ Non ancora viste da Mattia a schermo.

**✅ FATTO il 24/11: il flusso di cassa, lotti S1-S6** (`1.85.00`-`1.89.02`, `sql/62`-`65`),
tutto pubblicato. **Giorno 1 dei soldi: 24/11/2026**, conto app = conto reale =
**3.885,46 €**. A fine sessione: cassa 2.913,59 + RTW 971,87 (Laboratorio ha spostato i
suoi 117,78 da RTW a cassa), nessuna giocata del banco in corso, MattiaP 17 € su Snai.

**Da provare con Mattia, alla ripresa:**
1. ✅ 25/11 — la prima giocata vera: il totale coincide col bookmaker (resta «Disponibile»
   **durante** una giocata).
2. La **✗** dal pop-up (la ✓ e la matita le ha provate lui: *«funziona»*; la ✗ solo il database).
3. «Il tuo conto» visto da chi segue il banco, e la Visione Admin degli aiutanti.
⚠️ «Trasferimento a Laboratorio» **non** sottrae le giocate in corso (scelta di Mattia):
si usa solo con «In gioco» a 0.

**Le decisioni di Mattia (24/11):**
- Conto reale **3.885,46 €** senza giocate in corso, app **3.830,28 €**: **+55,18**.
  GLeRoy (Christian) RTW 90,10 → **100,89** come MarcoM (**+10,79**); il resto,
  **+44,39**, a Laboratorio **in RTW** (73,39 → 117,78). La storia non si tocca.
- L'allineamento è una **correzione del risultato**, non un versamento.
- MattiaP (Snai) e NickV: conti separati, veri, **fuori dal totale**. Laboratorio
  gioca sul conto comune. Nessun deposito o prelievo vero dal conto comune.
- Le spin erano solo monitorate: via «giocata» anche dalle 8 in archivio.
- «Trasferimento a Laboratorio» e Gestione Bilanci **non si toccano** per ora.

| lotto | cosa | stima |
|---|---|---|
| ~~S1~~ | ✅ **Allineamento, giorno 1** (24/11): righe `40` (GLeRoy +10,79) e `41` (Laboratorio +44,39) in `scalata_ricariche`, nota «allineamento». Totale 3.885,46, coerenza a posto, backup `2026-11-24T13-56-49` | fatto |
| ~~S2~~ | ✅ **Conti giusti** (24/11, `d175081`, 1.85.00, `sql/62` applicata): conto RTW solo dal database, versato senza allineamenti e senza il −49,46 di Admin, `eliminaGiornata` con la stagione, 8 spin non più «giocate», «Conto banco» in RTW e la divisione banco/Laboratorio in Bilancio. Il trasferimento non chiede più di chiudere il giro. ⚠️ Non ancora guardato a schermo | fatto |
| ~~S3~~ | ✅ **Pop-up dell’esito** (24/11, `7dfc573`, 1.86.01 con la **quota vera** (incasso ÷ giocato, bonus compresi), `sql/63`-`64` applicate): provato sul database in 6 casi di importi, la matita e 7 accessi da rifiutare. Provato da Mattia a schermo il 24/11 | fatto |
| ~~S4~~ | ✅ **Registro dei soldi** (24/11, `2f9b833`, 1.87.00, `sql/65` applicata): in Bilancio, con la prova del nove. ⚠️ Non ancora guardato a schermo | fatto |
| ~~S5~~ | ✅ **Slot** (24/11, `0a0d7e2`, 1.88.00): «Gestione del bankroll» in cima, via da Bilancio per tutti. ⚠️ Non ancora guardato a schermo | fatto |
| ~~S6~~ | ✅ **Dashboard di Bilancio** (24/11, `19d27c4`, 1.89.00): in gioco e disponibile, grafici del conto e di ogni utente, conti separati in fondo, Registro sotto il totale. Guardata a 320, 375 e 768 con dati finti | fatto |

**Gestione Bilanci** (1.89.01): il trasferimento «non faceva nulla» perché con un importo non
capito i tasti erano spenti e muti, e un rifiuto compariva in cima alla pagina; ora risponde nella
card e Mattia l'ha riprovato. **«Gestione cassa»** a scomparsa nella card IL BANCO (1.89.02). ⚠️ Il comando nella card del banco sposta solo i soldi dell'account Super Admin (0 €), **non distribuisce**: Mattia lo sa e ha detto di lasciarlo così.

**Trovato leggendo codice e dati, e vale ancora:**
- Un passo tocca il conto solo all'esito: con una giocata aperta il conto reale è
  più basso dell'app, e «Trasferisci a Laboratorio» scrive quella differenza come vera.
- GLeRoy e MarcoM: GLeRoy ha nel banco un passo in più (`1125`, 5/11, 11 € persi);
  l'arrotondamento pesa 0,21. Nello stesso passo Laboratorio ha 22 € invece di 11.
  `1466` e `1484` sono la stessa schedina, errore confermato da Mattia. Ipotesi: se il
  `1125` non è stato giocato, sono 47-49 € dei 55,18.
- 8 passi del banco su 19 registrati a cose fatte: il pop-up di S3 nasce da qui.

**Il 22-24/11** (`1.83.01`-`1.84.00`):
- **Filtri col numero che si vede** (Hertha 57,62% → 58%) in RTW, Bet Builder e
  criterio A; **«Domani» è solo domani** in Partite; in RTW si aggiunge a mano
  anche una partita cominciata da meno di 12 ore.
- **Gli aiutanti** (`sql/61`): spunta «visione Admin in RTW» in Utenti e tasto in
  cima a RTW, sola lettura. ⚠️ Non ancora confermata a schermo da Mattia. Più
  avanti devono **operare**: il permesso si aggancia alla stessa spunta.
- **Nomi:** il `fixtures.csv` del 4/11 aveva «KV Mechelen» e «Sheffield Utd».
  Tradotti all'ingresso, alias prima del nome in ESPN, 3 attese chiuse, 3 righe
  doppie tolte con l'ok di Mattia (copia in `app/backup/doppioni-2026-11-24/`).
- **Dati del 24/11:** 277 partite fino al 7/12, **221 crediti**, Importazioni a 0.
  Kortrijk-Mechelen del 23/10 si è giocata il 4/11 (1-3).
- **Il banco al 24/11:** 19 passi, 6 presi, risultato **−163,92 €**.

## ▶️ Il 20 novembre 2026

**Il 20/11, dopo due settimane di pausa: solo dati, nessun codice.**
- **Routine completa** (`aggiorna.js`, la prima con le coppe dentro): calendario
  fino al **30/11** (223 partite, Champions 24-25/11, Europa e Conference 26/11),
  17 risultati di Olanda 2 da ESPN, 1.627 partite dello storico reimportate.
  Le quote di E0, E1, I1 erano cadute per il DNS (`ENOTFOUND`): riprese al terzo
  tentativo, 9 crediti. **Restano 275 crediti** questo mese.
- **11 partite SP2/P1** giocate e non collegate: collegate da ESPN. Restano
  **3 SP2 e Estoril-Maritimo** senza risultato, quasi certamente rinviate;
  **2 righe** in Importazioni da decidere; Kortrijk-Mechelen del 23/10 sempre vuota.
- I risultati si fermano all'**8/11** quasi ovunque: dal 9 al 17 c'era la sosta
  delle nazionali, non è un buco.
- ⚠️ **Il backup è uscito vuoto al primo giro e incompleto al secondo** (rete a
  intermittenza): si è toccato il database solo dopo il terzo, completo.
  **Un backup va controllato, non dato per fatto.**
- **Il banco dal 4/11** (numeri di `statistiche_rtw`, 20/11): 5 utenti che
  seguono (MNM, Bermani, Christian, MarcoM, Botturi), versati **1.060 €**,
  conto **775,90 €**, risultato **−349,10 € (circa −33%)**, passi presi **2 su
  11**, ultimo esito segnato il **9/11**. ⚠️ Le schedine giocate stavano a una
  **quota media di ~3,5** (da 1,98 a 8,59), non attorno a 2: a quella quota ci si
  aspetta di prenderne circa una su quattro, quindi 2 su 11 non giudica ancora
  niente — dice solo che il conto oscilla molto. Fuori dal banco: Laboratorio
  52 € e MattiaP 109,07 € (ognuno con un passo in gioco), NickV 48,19 €.
- ⚠️ **In Gestione Bilanci Admin mostra «versato −49,46 €»**: è la riga di
  azzeramento del 4/11 contata come versamento. Solo a schermo, il conto è 0.

## ▶️ Il 4 novembre 2026

**Il 4/11: il BANCO di Road to weekend** (`1.79.00`-`1.83.00`, regole in
`note/scalata.md`). Il superadmin guida un giro solo e chi ha «copia il banco»
lo segue coi propri soldi, in sola lettura. Mattia a fine giornata: *"ottima
sessione"*, e sulle schermate provate *"mi pare tutto funzionante"*.
- **Fatto:** «Chiudi giro» senza sconfitta; **Gestione Bilanci** (voce di menu,
  solo superadmin) con trasferimenti, spunta e andamento dei singoli;
  trasferimenti cassa ↔ RTW per ogni utente dalla sua pagina RTW; spunta **«conta
  nel totale aggregato»** in Utenti; il totale di Bilancio conta anche RTW.
- **Sul passo:** giocata **segno + over 1,5 / 2,5** con la quota scritta a mano.
  Chi segue vede il passo attivo con **la stessa card** di chi gioca da solo.
- **Bilancio:** saldo e saldo RTW per superadmin e utenti, totale allineato.
- **Archivio:** «Scarica risultati» in cima e la dashboard guadagno · passi presi
  · partite prese, **dal 4/11** e dopo l'azzeramento (`sql/60`). Anche chi segue
  ha PIANO | ARCHIVIO.
- **Come stanno i conti:** Laboratorio ha la spunta, 160 € e la sua puntata da
  16 € in gioco nel banco. **MattiaP** gioca da solo: 160 €, un passo da 16 €
  confermato, nessuna spunta. NickV: 46 €, senza spunta.
- **Provato sul database** con utenti simulati e transazione annullata: giocata
  sommata, vincita, perso, permessi, statistiche, esito con la somma dei gol.
  ⚠️ Non ancora guardati a schermo con certezza: **le 4 card piccole di Bilancio**
  su un telefono stretto (la Base può uscire) e la lista lunga dei passi per chi
  segue (19 sul giro in corso).
- **Backup verificato** contro il database in
  `app/backup/prima-del-banco-2026-11-04/`: solo su questo Mac, e **non c'è uno
  script di ripristino**. Nessuna puntata e nessuna spunta in quel momento.
- ⚠️ **Da chiarire con Mattia:** MattiaP e NickV risultano fuori dal totale. Se
  i loro 206 € stanno sul conto reale, al prossimo trasferimento finiscono come
  differenza a Laboratorio.
- ⚠️ **Da chiarire con Mattia:** l'utente ad hoc è MattiaP (dedotto dai 160 €): se
  doveva seguire il banco, prima esito e «Chiudi giro», poi la spunta.
- Azzerati a mano Admin (163,00 €) e Laboratorio (160,15 €): i giri restano in
  archivio, le due giocate da 16 € del 4/11 hanno perso la conferma e non ci sono.
- **Europa e Conference League accese** (`b600221`): 36 partite con quote e nomi.

**Il 31/10, primo giorno del weekend di prova** (`1.77.01`-`1.78.00`):
- **Due difetti del telefono corretti e confermati da Mattia**: il logout
  «ogni tanto» (una lettura del profilo fallita faceva `signOut`) e il salto a
  Partite (la scheda di Road to weekend ora ha `/scalata/:id`).
- **⤓ Scarica risultati prende anche il Giappone**, con le statistiche dal
  telefono, e collega al calendario anche le partite già in archivio.
- ⚠️⚠️ **Il Giappone dal 2026 gioca col calendario EUROPEO**: la regola «anno
  solare» sommava il mezzo campionato feb-giu 2026 e la 2026/27 (Hiroshima
  64-32 invece di 32-10). `annoSolareFino` e **126 partite spostate in
  «2627»**; classifiche giuste.
- Verificato: telefono e Mac **non creano doppioni** (0 da agosto).
- **L'esito si vede** in Road to weekend: bollino pieno «2-1 ✓/✗», riga
  colorata, e il riassunto del passo *«schedina persa: segna ✗»*. Mattia:
  *"funziona"*.

---

Il 30/10:

**Il 30/10, Road to weekend con la CONFERMA della giocata** (`1.74.00`-`01`,
dettaglio in `note/scalata.md`). Mattia: *"mi pare decisamente meglio, lo
testo questo weekend"*.
- **Il perché**: *"gioco la partita delle 14, entro alle 15 e non la vedo
  più"*. Il piano non salvato si ricomponeva dalle partite non ancora
  cominciate, e l'istante ripartiva da *adesso* a ogni apertura e a ogni Reset.
- **✓ CONFERMA GIOCATA**: il passo è una *proposta* finché non lo si conferma;
  sul passo 1 la conferma apre il giro (`confermaPrimo`, `sql/50`
  `confermato_il`), l'esito si segna dopo. Poi i tasti sono **✓ · ✗ · matita
  · graffetta**: la matita toglie l'esito, poi la conferma. A schedina
  confermata spariscono + aggiungi, la consigliata, la × e lo spezza; la quota
  resta correggibile.
- **Le partite cominciate restano 12 ore** (`ORE_VISIBILI`): nel passo con
  *«iniziata alle…, l'hai giocata?»* e «non giocata, salta il passo»; in
  RISULTATO FILTRI spente, ora in ambra. Barrata = **solo tolta**.
- **Puntata all'euro PER DIFETTO** (`sql/51`, uguale in `puntataDi`): 113 € al
  10% → 11 €.
- **Tagliando del codice** (`1.73.01`): via i resti di simulazione, STOP,
  RIPARTI e casse; dipendenze aggiornate, 7 vulnerabilità su 9 chiuse (restano
  Vite 8 e React 19, salti di versione).
- **NickV** aveva un giro aperto col metodo vecchio: azzerato da Mattia, conto
  50 € invariato. **Serie C**: verificata, nessuna fonte, lasciata perdere.
⚠️ **Non ancora giocata dal vero**: Mattia la prova nel weekend 31/10-1/11.

**Il pomeriggio del 30/10, i risultati e le spin** (`1.75.00`-`1.77.00`,
dettaglio in `note/dati.md` e `note/spin.md`):
- **⤓ Scarica risultati** in fondo a Road to weekend e alla Dashboard, solo
  superadmin: il **telefono** chiede i risultati a ESPN (dai server di
  Supabase ESPN risponde **403**) e la funzione `aggiorna-risultati` abbina e
  scrive, coi 15 campionati e gli ultimi 2 giorni. Provato da Mattia: 2
  risultati scritti, 0 doppioni. L'abbinamento è in `btscout/lib/risultati-espn.js`,
  **lo stesso** per Mac, telefono e Supabase.
- In Road to weekend i risultati **«finita 2-1 ✓/✗»** sulle partite, e le
  partite di ieri **anche dopo mezzanotte** (`usaRecenti`).
- **Spin**: esiti **automatici** nelle caselle vuote, «2-1 ✓» nelle schedine,
  **archivio delle spin senza soldi** con resa in unità (scheda «Archivio»
  nella Slot, si scrive a «↺ Nuova spin»), flag **`in_spin`** in Bilancio per
  la percentuale delle spin, e toccando una spin in Dashboard si apre `/slot/N`.
- Decisi **no**: conto demo (fatto e tolto), Serie C (nessuna fonte), app a
  tutto schermo da computer (si è valutato: mezza sessione per pagina, lasciato).

---

Il 29/10:

**Il 29/10 si sono chiusi i lotti 0, 1, 2 e 3** (il dettaglio nella tabella
qui sotto e in «Cos'è cambiato»):
- **lotto 0** — le partite rinviate **si spostano** invece di raddoppiare
  (`btscout/lib/rinvii.js`), provato dal vero nell'aggiornamento del 29/10;
- **lotto 1** — i falli in archivio (misurati: **non** aiutano) e la
  **versione 2 di angoli e cartellini** nella scheda (quote dei gol,
  binomiale negativa, **derby**), più l'etichetta **DERBY**;
- **lotto 2** — **il routing**: ogni pagina ha il suo indirizzo, la scheda
  di una partita è `/partite/:id` e un link scaduto si apre con «GIÀ
  GIOCATA» (`lib/indirizzi.jsx`, niente libreria). Provato da Mattia in
  `npm run dev`;
- **lotto 3** — l'arbitro: **no**, football-data lo dà solo per 3 campionati;
- fuori lotto: **l'ora delle partite nel CSV di Andamento** (`partite.ora`).

**E la sera del 29/10, Road to weekend rifatta** (dettaglio in
`note/scalata.md`, la verifica in `note/criterio.md`):
- **il Filtro A e il bankroll al 10%** (briefing di Mattia da ChatGPT)
  verificati: riprodotto, walk-forward positivo ma con intervallo largo, sulle
  singole solo ~+2% sopra VPM 7,5; **il 10% è troppo, cresce di più il 3%**
  (`btscout/scripts/prova-filtro-a.js`);
- **puntata a PERCENTUALE del conto** (3·5·10·14%, `sql/49`), via cassa,
  accumulo e «Metà utile»; **a ogni perso il giro va in archivio** e riparte;
- **niente più APRI e STOP**: il primo esito apre il giro, niente
  simulazione, percentuale cambiabile solo dopo un giro perso;
- il **criterio A** (att 61 · scelta 61 · VPM 7,5) evidenziato in viola, e
  la pagina **ridisegnata** in tre giri (SELEZIONE · GESTIONE BANKROLL · LA
  SCALETTA · RISULTATO FILTRI con Tutte/Consigliate, il passo come schedina,
  la puntina 📌). Mattia: *"ora mi piace"*.

Migrazioni del giorno, tutte applicate: **`sql/47`** (falli), **`sql/48`**
(ora), **`sql/49`** (percentuale e `chiudi_giro_perso`). Solo aggiunte: la
versione pubblicata non se ne accorge.
⚠️ **Il flusso nuovo di Road to weekend NON è ancora stato giocato dal vero**:
provato nel database da user (transazioni annullate) e a schermo con
l'utente di prova a conto zero. Il primo passo vero di Mattia è la prova.
⚠️ **Mattia ha provato in `npm run dev` la 1.65.00** (derby ok, poi la riga
ANGOLI/GIALLI rimessa in testata). **Non vista in produzione**: dopo il push.

---

Il 24/10:

**Il 24/10 la versione era `1.59.00`, tutto committato e pushato**. ⚠️ `sql/41` è applicata al database, che
è **uno solo** per il dev e per Vercel: da qui in poi una migrazione arriva
agli utenti **prima** del codice che la usa, finché non si fa il push — e il
24/10 per qualche ora la versione pubblicata (1.58.00) ha rifiutato i flag
degli admin, perché non mandava `da_admin`. **Migrazione e push vanno
vicini.**

Il 24/10, in ordine:

| | versione | commit |
|---|---|---|
| il tasto **Bilancio** solo per gli admin | `1.57.02` | `7deafd9` |
| **Spin**: selezione per **scelta** 75/72/68, griglia «A mano» vuota, «ordina per» i quattro indicatori, «S1» su tre fonti | `1.58.00` | `a115a23` |
| il **passaggio di consegne** diventa una procedura (CLAUDE.md) | — | `3aeace7` |
| **Road to weekend, un conto personale per account** (`sql/41`): ricariche, conto calcolato, ⟳ RIPARTI, «fissato» salvato, ognuno la sua, flag a tutti | `1.59.00` | `39d7021` |
| **Il piano non si perde più col passare delle partite**: calendario fermo fino a «⟳ Aggiorna calendario», esiti agganciati al passo, conferma sul tasto rosso, registro delle cancellazioni (`sql/42`), il ciclo di scritture del Bet Builder | `1.59.01` | `2232d38` |
| **«Metà utile»** al posto della Scalata madre (26/10): puntata al 1° passo poi 50% dell'utile, schedina ≥ 1,90, consigliato solo attendibilità 61; `prova-prelievi.js` e `--solo-att` in `prova-soglie-scalata.js` (`sql/43`) | `1.60.00` | `6eec5dd` |
| **La card in evidenza del passo da giocare** (26/10): puntata e quota in grande, partite e conti in tendine, gli altri passi in righe che si aprono nella stessa card, tasti dell'esito piccoli. Reversibile con `NUOVO_PASSO` | `1.61.00` | `291d931` |
| **Il resoconto delle giocate nell'archivio** (26/10): ogni giro chiuso si apre con passi vinti/persi e l'esito vero di ogni partita; `giocataArrivata` spostata dal motore in `app/src/lib/esito.js` | `1.62.00` | `9a20c05` |
| **Andamento: nel giorno TUTTE le partite e ⤓ esporta** (28/10): niente più prime 15 nel giorno (163.229 righe), ogni card scarica in CSV per Excel esattamente le partite che conta; e `ricostruisci.js` torna a scegliere **8** stagioni vere (il Giappone ne rubava due) | `1.63.00` | `9a20c05` |
| **Il segno di VPM nel CSV di Andamento** (29/10): colonna «segno VPM» accanto al valore (`vpm_segno`, `sql/45`) | `1.63.01` | `4ce1619` |
| **Le stelline a tutti** (29/10): oro admin, blu user in un tasto solo; nelle Spin contano solo quelle degli admin, in Road to weekend e Builder tutte (`sql/46`) | `1.64.00` | `4ce1619` |
| **Le partite rinviate non si raddoppiano più** (29/10, lotto 0): gli import **spostano** la riga vecchia alla data nuova (`btscout/lib/rinvii.js`), la riconciliazione non collega il doppione | motore | `1569c0e` |
| **L'ora delle partite nel CSV di Andamento** (29/10): `partite.ora` (`sql/48`), ora italiana da football-data dalla 2019/20 — 38.376 partite con `recupera-da-csv.js`, che ora riempie falli **e** ora. ⚠️ A margine: **455 vecchie righe di `prossime_partite`** (già giocate, prima del 23/10) hanno ancora l'ora **inglese** — la correzione del fuso non le aveva toccate. Non si vedono da nessuna parte; l'archivio ha quella giusta | `1.64.01` | `02ad162` |
| **Road to weekend a PERCENTUALE del conto e ridisegnata** (29/10, sera): `sql/49` (`percentuale`, `chiudi_giro_perso`), puntata 3·5·10·14% del conto all'euro per eccesso (per difetto dal 30/10), giro chiuso da solo a ogni perso; criterio A in viola; pagina rifatta in tre giri (SELEZIONE · GESTIONE BANKROLL · LA SCALETTA · RISULTATO FILTRI con Tutte/Consigliate). Dettaglio in `note/scalata.md`. E **via APRI/STOP** (`1.73.00`): il primo esito apre il giro, niente simulazione, percentuale cambiabile solo dopo un giro perso, Reset partite ricompone il piano | `1.72.00` → `1.73.00` | `be8975a` |
| **Tagliando del codice** (29/10, `1.73.01`): via i resti della simulazione del piano (`esiti`, `perc`, «GIRO NUOVO · simulato»), `chiudi` e `riparti` dal registro, `casseDi`, `arrotonda`, `eventi` di Odds API; l'intestazione legge i ruoli da `RUOLO` di `theme.js`; dipendenze aggiornate dentro le versioni e 7 vulnerabilità su 9 chiuse. Restano React 19 e Vite 8 (salti di versione) | `1.73.01` | `6a0ce2a` |
| **Road to weekend, ✓ CONFERMA GIOCATA** (30/10, `1.74.00`, `sql/50`-`51`): il passo è una proposta finché non lo si conferma; le partite cominciate restano 12 ore (si confermano o si saltano), così non spariscono più; puntata **all'euro per difetto** (113 € al 10% → 11 €) | `1.74.00` | `83c5cb8` |
| **La matita al posto di «·»** (30/10): ✓ · ✗ · matita · graffetta; schedina confermata bloccata (via +, consigliata, ×, spezza; quota correggibile); in RISULTATO FILTRI barrata = solo tolta, e a giro aperto il pallino legge la schedina salvata | `1.74.01` | `4ceb93f` |
| **⤓ Scarica risultati** (30/10): in fondo a Road to weekend, solo superadmin; il telefono scarica da ESPN (che rifiuta i server di Supabase) e la funzione `aggiorna-risultati` abbina e scrive; risultati «finita 2-1 ✓/✗» nel passo e nell'elenco; le partite di ieri restano anche dopo mezzanotte (`usaRecenti`). ESPN in `app/src/lib/espn.js`, abbinamento in `btscout/lib/risultati-espn.js` per tutti | `1.75.00` | `7029d66` |
| **Spin: l'esito PROPOSTO** (30/10): le caselle collegate a una partita finita propongono ✓/✗ con `giocataArrivata` (pronostico tradotto con `giocataDa`), un tocco o «conferma i N» per confermare, mai sopra un esito scelto; anche sulle spin non spuntate. «Scarica risultati» anche in fondo alla Dashboard | `1.76.00` | `f647f83` |
| **Spin: esiti automatici, archivio, flag** (30/10): esiti scritti da soli nelle caselle vuote (dopo Scarica risultati e all'apertura della Slot); «2-1 ✓» nelle schedine; Dashboard → `/slot/N`; flag `in_spin` in Bilancio (`sql/52`) per la percentuale delle spin; **archivio delle spin** senza soldi, resa in unità (`sql/53`, scheda «Archivio»); `COMBOS` in un posto solo | `1.77.00` | `633c347` |
| **Chiudi giro** a mano, senza sconfitta (4/11, `1.79.00`, `sql/54`) | `2cb8c50` |
| **Gestione Bilanci e trasferimenti cassa ↔ RTW**, tolti ricarica libera e «Riparti da 0», totale con RTW (4/11, `1.80.00`, `sql/55`) | `84feb82` |
| **Spunta «conta nel totale»** in Utenti e trasferimenti per ogni utente (4/11, `1.80.01`, `sql/56`) | `7ab0998` |
| **Il banco**: un giro solo, puntata sommata per utente, passi in sola lettura (4/11, `1.81.00`, `sql/57`) | `65562ce` |
| Il backup salva anche `banco_puntate` (4/11) | `84b90b7` |
| **Segno + over** sulla riga del passo, quota a mano (4/11, `1.82.00`) | `9c4601d` |
| **Chi segue vede la stessa card** sul passo attivo (4/11, `1.82.01`, `sql/58`) | `489cf33` |
| **Bilancio**: saldo e saldo RTW, totale allineato (4/11, `1.82.02`, `sql/59`) | `f5f9395` |
| **Archivio**: Scarica risultati, dashboard dal 4/11, anche per chi segue (4/11, `1.83.00`, `sql/60`) | `671b6ee` |
| **Due difetti del telefono** (31/10, Mattia: *"ogni tanto mi sbatte fuori, o salta su Partite"*): il profilo riletto a ogni rinnovo della sessione faceva **logout** a qualunque intoppo di rete (ora riprova e tiene la sessione); la scheda di Road to weekend non aveva indirizzo, e l'«indietro» del telefono tornava alla pagina prima (ora `/scalata/:id`) | `1.77.01` | `dacc2a7` |
| **Scarica risultati prende anche il Giappone** (31/10): era escluso per errore con le coppe; per lui il telefono manda anche le statistiche, stagione ad anno solare; e l'abbinamento collega al calendario anche le partite già in archivio | `1.77.02` | `4672d81` |
| **Il Giappone col calendario europeo** (31/10): dal 2026 la J1 gioca agosto-maggio; la regola «anno solare» sommava il mezzo campionato feb-giu 2026 e la 2026/27 (Hiroshima 64-32 invece di 32-10). `annoSolareFino` in `lib/espn.js`, e 126 partite spostate in «2627» (backup prima). Verificato anche che telefono e Mac non creano doppioni: 0 da agosto | `1.77.03` | `31cccf9` |
| **Road to weekend: l'esito che si vede** (31/10): bollino pieno «2-1 ✓/✗» sulla prima riga, riga colorata dall'esito (nel passo e nell'elenco), e il riassunto del passo «✓ 2 · ✗ 1 · 1 da giocare → schedina persa: segna ✗» | `1.78.00` | `cbe2e0c` |
| **L'icona dell'app** (1/11): il logo di Mattia sulla Home di iPhone e Android (intero) e nel browser (la B); `manifest.webmanifest`, `app/public/`, `scripts/icone.py` | `1.78.01` | icona |
| **I nomi nuovi di ESPN non fermano più niente** (1/11): deduzione dall'avversario (una sola partita della squadra nota, nello stesso ruolo), la data esatta fra i doppioni dei rinvii, e le attese in Importazioni che si chiudono da sole; alias di fine ottobre. Risultato: **12 attese chiuse, 0 da verificare, 0 doppioni** | motore | nomi-espn |
| **Europa e Conference League accese** (4/11): erano spente dal 22/10 e nessuno le aveva riaccese; 36 partite con le quote. Un nome scritto a mano nella tabella vale anche se la squadra non è mai stata in archivio | motore | coppe |
| **In archivio solo i passi giocati** (29/10): STOP toglie il piano non giocato dopo la chiusura (finisce nel registro con `stato_scalata='chiusa'`), il resoconto filtra gli `aperto`. Ognuno il suo storico (`sql/41`) | `1.66.01` | `bd292d6` |
| **Il Filtro A e il bankroll al 10%, verificati** (29/10, briefing di Mattia da ChatGPT): riprodotto (229 schedine, +18% ±13,5), walk-forward +24% ±22 su 84, ma sulle singole solo **~+2%** sopra VPM 7,5; **il 10% è troppo** — massimo al **3%** (108 € contro 78 €). `btscout/scripts/prova-filtro-a.js`, dettaglio in `note/criterio.md`. Proposta aperta: la prova sul futuro vero | motore | `bfed9ce` |
| **Il routing** (29/10, lotto 2): ogni pagina ha un indirizzo (`/partite`, `/scalata`…, Dashboard `/`), la scheda è `/partite/:id` e `/votate/:id` (`components/SchedaPartita.jsx`), un link scaduto si apre con «GIÀ GIOCATA» e il risultato (`usaPartitaAperta`), indirizzo sconosciuto o solo-admin → Dashboard. Senza libreria: `lib/indirizzi.jsx` + `hooks/usaPercorso.js`; `app/vercel.json` per Vercel; `guarda.mjs` cerca `link`; `prova-permessi.js` prova che un user **non scrive** la griglia (verificato con sessione simulata). A margine: «Gli orari sono quelli del Regno Unito» in Partite → «italiani» | `1.66.00` | `dce4621` |
| **Angoli e cartellini, VERSIONE 2 nella scheda** (29/10): quote dei gol di apertura + binomiale negativa + **derby** sui cartellini, dall'articolo di Yip e altri (2024). Log score contro la frequenza della lega: angoli **−0,67% → +0,55%**, cartellini **+0,86% → +1,85%**. Nuovi: `prova-conteggi-v2.js`, `lib/derby.js` (etichetta **DERBY** nella scheda; nei derby i gialli sono ×1,21). **ANGOLI/GIALLI tornano nella testata** coi numeri della v2 (Mattia: *"dovevi studiare un metodo più attendibile, non toglierlo"*). Dettaglio in `note/conteggi.md`. provata da Mattia in `npm run dev` | `1.65.00` | `4abf288` |
| **La misura dei falli: no** (29/10): cartellini +1,18 punti oggi, −0,09 coi falli, +1,25 misti — rumore; angoli: nessuna variante (tiri, tiri in porta, finestra) supera +0,8. `prova-conteggi.js --riassunto` con la base delle decise accanto. **Tolto «ANGOLI/GIALLI O 9,5 · 52%» dalla testata della scheda**; le due card restano, e Mattia vuole **migliorare l'algoritmo** (ricerca in corso) | `1.64.02` | `e6fdd96` |
| **I falli in archivio** (29/10, lotto 1, prima metà): `sql/47`, **50.683 partite** dai CSV di football-data con `recupera-da-csv.js`; gli import di football-data ed ESPN li scrivono da qui in avanti | motore | `7382c6d` |

**29/10, le due scoperte che cambiano la lista:**
- **L'arbitro (lotto 3) è chiuso con un no**: football-data lo pubblica **solo**
  per Premier, Championship e Scozia — 3 campionati su 15, verificato sui CSV.
- **Angoli e cartellini, Mattia: *"sbagliano quasi sempre"*. Confermato** su
  423 partite giocate dal 1/10, con la formula della scheda e solo dati
  precedenti: le probabilità sono **tarate** (dice 48%, esce 49%) ma il verso
  è giusto il **53,7%** sugli angoli e il **52,0%** sui cartellini — una
  moneta. Il difetto di presentazione: la card mostra la soglia **più vicina
  al totale atteso**, cioè quella dove il modello è più incerto, e «O 9,5 ·
  52%» si legge come un consiglio. L'unico segnale: cartellini quando il
  modello si sbilancia (≥60% o ≤40%), **59% su 91**. Il dettaglio in
  `note/conteggi.md`; la proposta è in «Da dove ripartire».

**Road to weekend in tre righe** (il dettaglio in `note/scalata.md`):
- ogni account ha **il suo conto e i suoi giri**; il conto parte da 0, si
  riempie con **＋ ricarica** ed è **calcolato** (`contoDi`, `contiPercentuale`);
- ogni passo punta una **percentuale del conto** (3·5·10·14%) **per
  difetto**; il passo si **conferma** quando è giocato, poi l'esito; **a ogni
  perso il giro va in archivio** e riparte coi passi rimasti;
- la percentuale si cambia **solo dopo un giro perso**; le partite cominciate
  restano 12 ore.

**Spin in tre righe** (il dettaglio in `note/spin.md`): l'automatica
ordina e colora per **scelta** (verde 75 · giallo 72 · blu 68), **solo lì**;
la griglia «A mano» parte vuota; nella finestra «S1» dice dove sta già una
partita — automatica, a mano o Slot — anche nella spin che si compila.

Tutte e due **provate da Mattia in `npm run dev`**; lint (0 errori) e build
passano. ⚠️ **Non viste in produzione**: si guardano dopo il push.

Il lavoro del **21-22 ottobre** sta su ROAD TO WEEKEND e BET BUILDER; quello
del **23 ottobre** — una giornata lunga — su **dati** e **scheda partita**:

| | |
|---|---|
| **l'archivio è passato da 54.249 a 67.517 partite** | Champions, Europa, Conference, Olanda 2 e Giappone da ESPN. **20 competizioni** |
| **il fuso era sbagliato di un'ora** su tutto il calendario, dall'inizio | corretto alla radice e i dati rimessi a posto |
| **angoli e cartellini** entrano nella scheda, **misurati su venti competizioni** | e dove il modello non batte la base, la scheda lo scrive |
| **la scheda partita è stata ristrutturata** | data nella riga del campionato, quattro voci coi divisori, card a scomparsa |
| **«fissa passo»** in Road to weekend | per programmare tutto il percorso a tavolino |
| **la linea over/under 3,5** smette di finire nel cestino | raccolta sì, usata **no**: non c'è un passato su cui misurarla |

### Per ripartire

```bash
cd app && npm run dev          # il server di sviluppo non resta acceso fra le sessioni
```

**Dati aggiornati il 18/12** (routine completa, 301 crediti rimasti, Bet365 del weekend ancora assente: dettaglio in
«Dove siamo»). Quello che segue è del 29/10.

**Dati aggiornati il 29/10 a mezzogiorno** (routine completa, 1.326 partite
dello storico reimportate, `andamento` a 164.063 righe). Primo giro vero della
correzione dei rinvii (lotto 0), **funziona**: 3 doppioni lasciati
scollegati (Toulouse-Troyes, Montpellier-Red Star, Paris SG-Lyon) e 2 rinvii
**spostati** invece che raddoppiati (Nice-Rennes al 30/10, Lorient-Brest al
2/11). `controlla-dati`: **Kortrijk-Mechelen del 23/10** ancora senza
risultato — ESPN non la vede fra le finite, quasi certamente rinviata; **7
importazioni** da decidere nella pagina Importazioni (la nuova: Antwerp 3-0
Charleroi del 24/10, ESPN la chiama «Royal Charleroi SC»).

⚠️ **Crediti The Odds API: 221 su 500** al 24/11 (un giro ne costa ~54). Il 29/10 erano 55: Un giro completo
ne costa **51**: **ne resta uno solo** fino al rinnovo — vedi il blocco «I CREDITI»
più sotto prima di lanciarlo. Fra un giro e l'altro, i risultati si prendono
gratis con `aggiorna-risultati.js --esegui`.

⚠️ **Il contatore di versione si alza a mano** (`app/src/versione.js`), a ogni
commit che cambia l'app. Il 22 sera sono passati sette commit senza alzarlo, e
sul telefono non si distingueva il lavoro di oggi dalla cache di ieri.

### 👉 Da dove ripartire, in ordine di valore

Nessuna di queste è stata promessa a Mattia: **si propone e decide lui.**
Chiusi il 29/10: lotto 0 (rinvii), lotto 1 (falli, angoli e cartellini v2,
derby), lotto 2 (routing), lotto 3 (arbitro: no), e Road to weekend a
percentuale. Il 30/10: la conferma della giocata in Road to weekend, il tasto
dei risultati, gli esiti automatici e l'archivio delle spin.
Il 4/11: il banco di Road to weekend, con trasferimenti, over e dashboard.
Il 24/11: il flusso di cassa (S1-S6).
Il 30/11: «solo criterio A» in Archivio — guarda il passato dei passi veri; 1F resta la
misura sul futuro, con regole fisse.
L'ordine consigliato: **prove del 24-30/11 → AI → RE → 4 → 6 → 1F**.

| | cosa | costo |
|---|---|---|
| AI | **Gli aiutanti che operano** nel banco con Mattia (*«devono poter operare con me»*, 22/11): oggi guardano. Il permesso si aggancia a `users.aiutante`; ⚠️ `decidi_passo`, `conferma_banco` e `chiudi_giro_perso` accettano solo il titolare | da stimare |
| B | **Il banco**: ✅ gioca dal vero dal 4/11 (11 passi, 2 presi). Resta da **guardare le 4 card di Bilancio a 375px**, e decidere se la quota media ~3,5 è voluta: il metodo era pensato sul 2 | Mattia, mezz'ora |
| 00 | **Il weekend vero, versione 1.77** (Mattia lo prova il 31/10-1/11). Road to weekend: ricarica, ✓ Conferma giocata, esito, ✗ con due tocchi (archivio e giro nuovo), matita, «salta» su una partita cominciata, Reset partite con un passo confermato. Poi **⤓ Scarica risultati** dal telefono, i «finita 2-1 ✓» nel passo, gli **esiti automatici delle spin** e la prima spin in **archivio** con «↺ Nuova spin». Si raccoglie quello che non torna | il weekend |
| RE | **L'esito PROPOSTO dei passi di Road to weekend**: il riassunto del passo dice già *«schedina persa: segna ✗»* (`RiassuntoPasso`, 31/10); manca il tasto che lo segna con un tocco (dal 24/11 aprirebbe «Sistema i conti»). Proposto e non automatico, perché un ✗ chiude il giro. **Non deciso** | un'ora |
| 1F | **Il Filtro A sul futuro vero** (proposto il 29/10, **non deciso**): l'app registra da sola ogni schedina che il filtro proporrebbe, con regole fisse; dopo 100 schedine, ROI > 0 **e** gambe sopra 100% → candidato, altrimenti si archivia. Oggi lo storico non può dire di più | da stimare, mezza giornata |
| 6 | **L'automazione** — i due `.plist` (`aggiornamento.plist` martedì/venerdì, `aggiornamento-orario.plist` solo risultati, zero crediti) **non sono installati**. Dal 30/10 pesa meno: i risultati si scaricano dal telefono col tasto. Resta utile per la routine del martedì e venerdì (quote, football-data, `andamento`). ⚠️ Col Mac in stop non parte: recupera **un** giro al risveglio | 10 minuti |
| ~~2~~ | ~~**Il routing**~~ — ✅ **fatto il 29/10** (`1.66.00`) | — |
| ~~4~~ | ✅ **Fatto il 4/12: solo `eu`** (Mattia), misurato dopo: 0,17 punti in media, 0,50 al massimo. Era: **La misura `eu` contro `eu,uk`** sull'1X2: se la sola `eu` basta, libera **148 crediti al mese** — ⚠️ più urgente da quando ne restano 55 | 2 crediti, un'ora |
| 5 | **U3** — matrice dei risultati esatti e fair odds | 1 giorno |
| 8 | **Fonti nuove**: xG da FBref (U4), il live (U5). Serie C: nessuna fonte (30/10), lasciata | da stimare |

Piccoli aperti (mezz'ora l'uno, vedi «Quello che resta aperto»): l'esito
automatico del Bet Builder con `giocataArrivata`; il × in «RISULTATO FILTRI»
(ex «TUTTE LE CONSIGLIATE») a giro aperto; la vecchia riga di preferenze
condivisa; «sce —» nelle foto di `guarda.mjs`.

⏳ **In attesa che passino le partite, non da fare adesso:**
- **`MERCATO_35`** — 89 partite hanno la quota 3,5 dal 23/10; quando si saranno
  giocate si lancia la query di `note/gol.md` e si decide se accendere.
- **Il riepilogo del Bet Builder** e quello della scalata, che vogliono
  dieci-venti schedine chiuse: prima direbbero rumore. ⚠️ Per la scalata il
  conteggio riparte da zero: il 24/10 l'archivio è stato azzerato.

## 🔄 RIPARTIRE DOPO UNA PAUSA

⚠️ Questo blocco era finito in `STORICO.md` con l'alleggerimento del 22/10,
mentre `CLAUDE.md` continuava a prometterlo *"in cima a STATO"*: un rimando a
qualcosa che non c'era. Rimesso qui il 24/10, con i numeri aggiornati.

Se fra l'ultimo aggiornamento e oggi sono passate settimane o mesi, **i dati
sono vecchi, non il codice**. In ordine:

```bash
cd btscout
node --env-file=.env scripts/aggiorna.js --esegui    # risultati + quote: recupera tutto da solo
node --env-file=.env scripts/verifica-storico.js     # l'archivio è coerente?
cd ../app && npm run lint && npm run dev             # 0 errori, poi la barra deve dire la versione di `app/src/versione.js`
```

`aggiorna.js` guarda indietro e non perde niente: `riconcilia-prossime` chiude
le future diventate partite anche se sono di tre mesi fa. **I crediti di The
Odds API si rigenerano ogni mese** (500), quindi dopo una pausa sono pieni.
⚠️ **Dal 23/10/2026 un giro costa 51 crediti** (17 competizioni: 34 per l'1X2
su due regioni + 17 per l'over), cioè ~442 al mese su 500. Il conto per intero
sta nel blocco «I CREDITI DI THE ODDS API» più sotto.

**Cosa sarà sicuramente da rifare, e cosa invece regge:**

| | |
|---|---|
| ⚠️ **Le quote future** | `prossime_partite` è una fotografia: dopo una pausa è tutta scaduta. La riempie `aggiorna.js`. |
| ⚠️ **A stagione nuova VPM non esiste per ~4 giornate.** | Serve un minimo di **3 partite giocate** per squadra (`MIN_PARTITE`): in agosto-settembre la colonna VPM fa `—` e il voto vale la resa. **Non è un difetto.** |
| ⚠️ **Le ancore di VPM** | misurate su 24/25 e 25/26, **fisse di proposito**. Vanno rimisurate solo quando si vuole aggiungere una stagione — e allora cambiano *tutti* i VPM storici, quindi si fa una volta e si scrive la data. |
| ⚠️ **La tabella `andamento`** | è **derivata**: la stagione in corso si rifà **da sola** a ogni importazione (dal 15/10/2026), l'archivio intero con `calcola-andamento.js --stagioni=8 --esegui` (23 secondi). Non è un backup da conservare. |
| ⚠️ **Le note "a ottobre…"** | in CLAUDE.md e qui ci sono frasi legate al momento (i tre strati di VPM che guardano quasi le stesse partite, le 1-3 partite in casa). **Da gennaio sono false**: la forma comincia a dire altro. |
| ✅ **Il criterio, le soglie, i pesi** | non scadono: sono misurati sull'archivio, non sulla settimana. |
| ✅ **sql/01-41, RLS, permessi** | applicati e verificati. `scripts/prova-permessi.js` lo riconferma in un minuto — ⚠️ ma **non conosce ancora le policy della scalata** di `sql/41`: quelle si provano col metodo della transazione annullata (CLAUDE.md, «Come lavorare con Mattia»). |

**I numeri qui sotto con una data accanto sono fotografie, non verità**: se
leggi "884 partite" o "440 crediti" e siamo a marzo, sono vecchi di mesi.

---

### Cos'è cambiato, in ordine

| | commit |
|---|---|
| **Export per AroS**: `btscout/scripts/export-aros.js`, regole in `lib/export-aros.js`, in coda a `aggiorna.js` (4/12) | `692bbe8` |
| **Visita guidata di RTW** («?» rosso, `lib/guidaRtw.js`, `GuidaRtw`, `scripts/prova-guida.mjs`); «Come scegliamo» anche per chi segue (4/12) | 1.94.00 |
| Note: **misura `eu` contro `eu+uk`** sull'attendibilità, 0,17 punti in media (4/12) | `c5ed298` |
| **League One e Grecia**, quote 1X2 solo `eu` (4/12) | `fbfa16c` |
| **RTW: «Come scegliamo le partite»** a comparsa in cima, card **«Solo criterio A»** in Archivio (`sql/69`, `lib/soloA.js`); **Partite: ordine per orario**, si apre per scelta (30/11) | `2af6c06` |
| **Candele dal 6/11**, storico RTW, `sql/68` (25/11) | `3bedda1` |
| **Candele per giorno solare**, giorno della partita, `sql/67` (25/11) | `e37ad71` |
| **Candele** in Bilancio e spunta **«Cash out»**, `sql/66` (25/11) | `dc930e4` |
| **«Gestione cassa»** a scomparsa nella card del banco (24/11) | `9537f3e` |
| **Gestione Bilanci** risponde nella card, e accetta «117,78 €» (24/11) | `e537c9b` |
| **S6**: dashboard di Bilancio, grafici del conto e di ogni utente (24/11) | `19d27c4` |
| **S5**: «Gestione del bankroll» in Slot, via da Bilancio (24/11) | `0a0d7e2` |
| **S4**: il registro dei soldi e la foto del giorno 1, `sql/65`; backup a 19 tabelle (24/11) | `2f9b833` · `91ef0cd` |
| **S3**: il pop-up «Sistema i conti» e la quota vera, `sql/63`-`64` (24/11) | `7dfc573` · `5a51246` |
| **S2**: un conto RTW solo, `eliminaGiornata` con la stagione, `sql/62` (24/11) | `d175081` |
| **S1**: conto app allineato al conto reale, 3.885,46 € (24/11, solo dati) | — |
| **Nomi**: «KV Mechelen» e «Sheffield Utd» tradotti, alias prima del nome in ESPN (24/11) | `dba5390` |
| **RTW, gli aiutanti**: «Visione Admin» in sola lettura, `sql/61` (22/11) | `fa0a009` |
| **«Domani» è solo domani**; in RTW aggiunta a mano fino a 12 ore dopo (22/11) | `f4d4eb1` |
| **Filtri col numero che si vede**, RTW e Bet Builder (22/11) | `e407d05` |
| **La routine aggiorna anche coppe, Olanda 2 e Giappone** da ESPN, prima di collegare il calendario (6/11) | `a0cdb57` |
| **Passaggio di consegne del 4/11** | `9e33c73` |
| **Scalata madre**: un metodo solo (pavimenti), quota schedina **2,00**, schedine spezzate da sé appena superano 2,00, spezza a mano fra due gambe | `ea6fd16` |
| **«quota gamba ≥»** come quarto filtro, e il ricarica rosso | `57a898e` |
| **La scheda partita si apre dal Weekend**, toccando i nomi | `43af87b` |
| **⚑ Flag**, **«+ aggiungi partita manuale»**, **pagina aperta a tutti in sola lettura** | `1edae37` |
| **Lotto 1**: soglia consigliata a **61%** (rimisurata), **preferenze salvate** (gli admin condividono una riga, gli utenti hanno la loro), **casse e archivio solo agli admin** | `23fa6f9` · `ac4fe13` |
| **Lotto 2**: le quattro rifiniture viste, la testata della partita su tre righe, e `guarda.mjs` che impara a misurare gli **accavallamenti** | `a542cf9` · `a095ce0` · `6bf1468` · `ab682e1` |
| **Istruzioni alleggerite**: CLAUDE 202→23 kB, STATO 220→47 kB, lo storico in `STORICO.md` e gli approfondimenti in `note/` | `c6c0077` |
| **Il VOTO diventa una pagella 0-10** coi pesi misurati, e `andamento` ricalcolata su 8 stagioni | `60ffca7` |
| **🎟️ BET BUILDER**: schedine a quota obiettivo, **private per utente** (`sql/36`-`38`), con esito · importo e vincita · filtri nel registro · partite scartate · quota correggibile. Slot scende nel menu, il Builder prende il suo posto in basso | `946af5d` → `28322a1` |
| **🧰 Tagliando**: via il codice orfano del voto vecchio e una copia di `iniziaDopo` | `c5e4e95` → `76b7c60` |
| **🎟️ Bet Builder, il secondo giro**: `ATTIVE \| ARCHIVIO` coi dieci secondi, i **filtri che restano**, il filtro **«fino a lunedì»** e **＋ aggiungi partita** (la finestra di Road to weekend, con `S3` al posto di `P3`) | `3368fed` |
| **Tab bar più alta due volte** (Siri sul bordo dell'iPhone): ~49 → ~65px, e `--barra-bassa` 62 → 78 | `60863c6` · `d291d7d` |
| **🏴 LA BARRA DEI CAMPIONATI** a destra, fissa — e i filtri delle Partite rifatti sui **quattro indicatori** | `6bf18ae` |
| **🏆 Champions, Europa, Conference, Olanda 2 e J1 da ESPN** + l'aggiornamento orario + il ponte fra i nomi | `7c7657f` |
| **🧮 U1 — angoli e cartellini** letti, misurati, mostrati | `e2a2545` |
| **Scalata**: le stelle entrano nella scaletta, «spezza» sbloccato, la scheda dal Bet Builder | `af8e046` |
| **Partite**: tasti dell'ordine più bassi del 30% e coi filtri accoppiati | `60ec07a` · `076d625` |
| **🕐 Il fuso**: il calendario era indietro di un'ora, corretto alla radice | `25f45a1` |
| **La scheda partita ristrutturata**, e i conteggi misurati su venti competizioni | `978d3fd` |
| **«fissa passo»** in Road to weekend | `5f511d9` |
| **U2' — la linea 3,5** smette di finire nel cestino | `5da5b0a` |
| **Il tasto Bilancio solo per gli admin** (24/10) | `7deafd9` |
| **Spin**: selezione per **scelta** 75/72/68, griglia «A mano» vuota, «ordina per» i quattro indicatori, «S1» su tre fonti (24/10) | `a115a23` |
| **Road to weekend, conto personale** (`sql/41`): ricariche, conto calcolato, ⟳ RIPARTI, «fissato» salvato, ognuno la sua, flag a tutti; la partita aggiunta che non si toglieva; backup con le tabelle delle persone (24/10) | `39d7021` |

Le migrazioni applicate in questi due giorni: **`sql/31`** (numero del passo
decimale, per inserirne uno in mezzo), **`sql/32`** (il metodo `madre`),
**`sql/33`** (`flag_partite`), **`sql/34`** (lettura aperta + scrittura
stretta). Tutte verificate dal database subito dopo. Il 24/10 **`sql/41`**
(conto personale, ricariche, `fissato`, policy «ognuno la sua», flag a
tutti, `riparti_scalata`): ⚠️ **sostituisce `sql/34`**, e le sue policy sono
state provate simulando uno user e un admin in una transazione annullata.

### ⚠️ Quello che resta aperto, e va deciso da Mattia

- **Il Tipster di AroS** (10/12): fattibile. Il manuale da dare ad AroS è
  `note/bettertrade-per-aros.md`; il progetto è in `note/tipster.md`, **da approvare**, nessun codice
  scritto (Mattia: per ora solo la spiegazione). Aggiornamento automatico martedì e venerdì, scaletta solo proposta, rapporto che l'agente legge.

| | |
|---|---|
| ~~**Il banco non ha ancora chiuso una giocata vera**~~ | ✅ **20/11**: 11 passi con esito dal 4/11 al 9/11, 2 presi |
| ~~«versato −49,46 €» di Admin in Gestione Bilanci** (20/11)~~ | ✅ chiuso il 24/11 (lotto S2) |
| **Flusso di cassa** (24/11) | S1-S6 fatti, da provare con le prime giocate vere: vedi «Dove siamo» |
| **Un movimento cancellato dopo il 24/11** non lascia scarto nel Registro | limite noto: sparisce da evento e saldo insieme |
| ~~`eliminaGiornata` senza la stagione** (24/11)~~ | ✅ chiuso il 24/11 (lotto S2) |
| **La visione Admin degli aiutanti** (22/11) | provata sul database, non a schermo |
| **Partite rinviate senza risultato** (20/11) | 3 SP2 più Castellon-Eibar, Estoril-Maritimo (P1): si ricontrollano al prossimo giro. Kortrijk-Mechelen ✅ 24/11, giocata il 4/11 |
| **Lista lunga dei passi per chi segue** | 19 passi sotto la card: da accorciare a 2-3 con «mostra tutti» se a Mattia pesa |
| ~~MattiaP doveva seguire il banco?~~ | ✅ 24/11: gioca da solo, su un conto suo |
| ~~MattiaP e NickV fuori dal totale~~ | ✅ 24/11: conti separati (Snai), restano fuori, decisione di Mattia |
| **Nessuno script di ripristino dal backup** | Un ripristino si fa a mano, tabella per tabella. Da scrivere solo se Mattia lo vuole |
| ~~**NickV aveva un giro aperto col metodo VECCHIO**~~ | ✅ **29/10**: Mattia, entrato come NickV, ha usato «Azzera tutto» e poi una ricarica di 50 €. Le scalate 48 e 57 non avevano nessun passo giocato, quindi il conto resta 50 € come prima. I 71 passi di piano sono nel registro delle cancellazioni. Era: `regola = 'meta'`, e al primo ✗ `chiudi_giro_perso` l'avrebbe rifiutato |
| ~~**L'esito delle spin da PROPOSTO ad AUTOMATICO**~~ | ✅ **30/10**, lo stesso giorno (`1.77.00`): automatico, solo nelle caselle vuote |
| ~~**Logout e salto a Partite**~~ | ✅ **31/10**: corretti in `1.77.01` e confermati da Mattia sul telefono (*"sembra funzionare"*). Se il logout tornasse, le prossime cause da guardare: il rinnovo del token stesso, o più schede aperte |
| ~~**Risultati ESPN in attesa in Importazioni**~~ | ✅ **1/11**: risolti alla base (deduzione dall'avversario, data esatta, chiusura automatica): 12 chiuse, 0 in attesa. Se ne ricompare una, `importa-espn.js` stampa il nome dedotto da aggiungere agli alias |
| **La chiave personale di Supabase scade** (30/10) | `SUPABASE_ACCESS_TOKEN` in `app/.env`, solo Edge Functions, con scadenza: serve **solo per ripubblicare** la funzione `aggiorna-risultati` (che online continua a girare). Quando la pubblicazione la rifiuta, se ne genera una nuova (istruzioni in `note/dati.md`). ⚠️ Rinnovata il 4/12/2026, **scade il 4/12/2027**: si crea come token **di progetto** (non legacy) col preset «No access», poi solo **Edge Functions: Read and write** e **Project settings: Read only** |
| **Il tasto dei risultati non ricalcola `andamento`** (30/10) | scelta: è un lavoro di minuti, lo fa la routine del Mac. Fino ad allora la pagina Andamento resta indietro sui risultati scaricati dal telefono |
| **Coppe senza il tasto** (30/10) | Champions & co. le scrive solo il Mac (`importa-competizione.js`): ESPN è l'unica fonte, e dal telefono arriverebbero senza statistiche che nessuno completerebbe |
| **Road to weekend 1.77 non giocata dal vero** (30/10) | la conferma l'ha vista Mattia in `npm run dev` su una schedina vera (Waregem · Casa Pia · Villarreal, 11 €); il giro completo — esito, ✗ con archivio, giro nuovo, matita, «salta» — lo prova **nel weekend 31/10-1/11** (voce 00). Nel database: `sql/50` provata da NickV, `sql/51` da Admin, in transazioni annullate |
| **«sce —» nelle foto di `guarda.mjs`** (29/10) | con l'utente di prova la Scelta esce quasi sempre vuota, probabilmente perché lo scatto arriva prima dei dati di VPM (1,2 s). Se Mattia lo vede anche sul suo schermo è un difetto vero |
| **`guarda.mjs` ricompone male le pagine lunghe** (29/10) | la foto «intera» di Road to weekend ha la barra in basso **in mezzo** e copre la card del passo: per guardare quella zona serve uno scatto a finestra, non `fullPage` |
| **il Filtro A sul futuro** (29/10) | proposta in «Da dove ripartire» (1F), non decisa |
| **le due automazioni non sono installate** | verificato il 23/10 con `launchctl`: **nessun agente**. Né l'orario (`aggiornamento-orario.plist`, solo risultati, zero crediti) né quello del martedì/venerdì (`aggiornamento.plist`). Due comandi ciascuno, in testa ai file |
| ~~**i falli e l'arbitro**~~ | ✅ **29/10**: i falli sono in archivio (resta la misura), l'arbitro c'è solo in 3 campionati su 15 e si lascia stare. Era: i due ingressi che la letteratura indica per i cartellini — il mercato dove il modello rende di più. I **falli** ESPN li dà già (`foulsCommitted`) e li buttiamo via, come i cartellini fino al 22/10. L'**arbitro** sta in football-data, ma ⚠️ **la colonna `Referee` non è stata verificata**: il 23/10 il DNS di quel sito era giù tutto il giorno |
| ~~**U2'**~~ | ✅ **raccolta accesa il 23/10** (`sql/40`, zero crediti: la chiamata era già quella). ⚠️ **Ma non si usa**: l'archivio viene da football-data, che la 3,5 non la pubblica, quindi non c'è un passato su cui misurare se migliori il consiglio come ha fatto il 2,5. `MERCATO_35 = false` finché le partite raccolte non bastano — la query per misurarlo sta in `note/gol.md`. ⚠️ Giro completo lanciato il 23/10 (51 crediti, autorizzati): **89 partite su 246 hanno la 3,5, il 36%** — più del 23% atteso. Champions 17, Eredivisie 15, Bundesliga 15 |
| ~~**il routing**~~ | ✅ **fatto il 29/10** (`1.66.00`). Era: *"da fare prima di aggiungere schermate nuove"*, e da allora ne sono arrivate tre: Bet Builder, le due card dei conteggi, la barra dei campionati. Più si aspetta, più si ricabla |
| ~~**Europa e Conference senza quote**~~ | ✅ **4/11**: accese (`lib/odds-api.js`), 36 partite con le quote, nomi abbinati a mano col tabellone ESPN (`nomi-squadre.js`). ⚠️ A ogni giornata nuova possono arrivare squadre nuove: la routine le segnala («non in archivio») e **salta solo quella partita**, e il nome va aggiunto alla tabella. Costano circa 3 crediti a giro ciascuna |
| **l'esito automatico del Bet Builder** | ✅ **sbloccato il 26/10**: la regola *"questa giocata è arrivata"* è stata **spostata** in `app/src/lib/esito.js` (`giocataArrivata`) per il resoconto delle scalate, e il motore la importa da lì. Resta da usarla nel Builder |
| ~~**tre partite rinviate DOPPIE in `prossime_partite`**~~ | ✅ **chiuso il 29/10**: i due import **spostano** la riga vecchia alla data nuova (`btscout/lib/rinvii.js`) e la riconciliazione non collega più il doppione (dettaglio in `note/dati.md`). Le tre righe vecchie del 24-25/10 restano, ormai passate, e la riconciliazione le lascia scollegate. Era:  trovate il 24/10: Paris SG-Lyon (25 e 26/10), Toulouse-Troyes (24 e 25), Montpellier-Red Star (24 e 26) — resta la riga con la data vecchia. Possono entrare due volte nella stessa spin e nel Builder. Da guardare in `riconcilia-prossime` / importazione, **prima** di cancellare qualcosa: `prossime_partite` non si cancella a mano (`note/dati.md`) |
| **la scalata 41 senza passi** | aperta 15:28 e chiusa 15:31 del 24/10 con zero passi, senza «nuovo piano»: causa **non trovata**. Da `sql/42` ogni passo cancellato finisce in `scalata_cancellazioni` — **se ricapita, si guarda lì** |
| **i numeri del 26/10 erano su 6 stagioni, non 8** | `ricostruisci.js` faceva entrare due stagioni giapponesi senza quote fra le «ultime 8» (corretto il 28/10). Sono da **rimisurare**, con l'ok di Mattia perché sono backtest: `prova-prelievi.js` (Metà utile −174 €, variante −256 €) e `prova-soglie-scalata.js --dettaglio=61 --solo-att` (il CONSIGLIATO: 2.883 partite, 99,5%). Zero crediti, pochi minuti |
| **la 1.60.00 («Metà utile») non è ancora stata vista** | lint e build passano; il consiglio di prelievo del passo e il tasto «consigliato» vanno guardati da Mattia. ⚠️ **Il metodo perde nel backtest** (−174 € su 6 stagioni da 100 €): è stato scelto come quello che perde meno, non come uno che vince — *"più avanti capiamo come migliorarlo"* |
| **la 1.59.01 non è ancora stata provata** | lint e build passano, la logica è verificata nel codice; il piano che resta fermo e «Aggiorna calendario» vanno visti da Mattia |
| **il × in «RISULTATO FILTRI» (ex «TUTTE LE CONSIGLIATE») a giro aperto** | barra la partita ma **non la toglie dal passo salvato** (per quello serve il × nella card del passo). Chiesto a Mattia il 24/10 se è il caso che ha visto: senza risposta |
| **la vecchia riga di preferenze condivisa della scalata** | `preferenze` con `ambito='scalata'` e `user_id` nullo, col bankroll 100 del 22/10: dal 24/10 non la legge nessuno. Da cancellare **con l'ok di Mattia** |
| **idea 9** | `CompilaPerQuota` riempie le caselle **vuote** di una spin: va capito se Mattia voleva compilarne una **intera**. Domanda ancora senza risposta |
| **«solo sopra soglia»** | tolto il 22/10 insieme alle slitte, **deciso da me**: diceva la stessa cosa di «attendibilità ≥» in lingua spin. Una riga per rimetterlo |
| ~~**le casse le vedono tutti**~~ | ✅ **chiuso il 24/10** (`1.57.02`): in Road to weekend casse e archivio erano **già** solo per gli admin (lotto 1, `ScalataPage` `{isAdmin && …}`), e questa riga era rimasta indietro. Mattia ha chiesto di togliere agli `user` anche il tasto **Bilancio** del menu: `soloAdmin:true` in `VOCI_MENU`. ⚠️ Nasconde il tasto, **non** i dati: la lettura resta quella delle policy |
| **lo spezza a mano quasi non compare** | col taglio automatico a 2,00 i passi nascono già minimi, e un pezzo minimo non si divide in due pezzi che arrivino entrambi a 2,00. Riappare solo su un passo allungato a mano |
| **un passo può avere 8 gambe** | `fasce()` raggruppa per orario e `MAX_GAMBE` vale solo per la proposta automatica. Mattia: *"decido io a mano"* |
| ~~il lotto 1 non è stato guardato~~ | ✅ **guardato da Mattia il 22/10**, e il giro ha trovato una cosa: gli utenti vedevano *"ARCHIVIO 1"*. Corretto — l'archivio segue le casse |

### 📦 I LOTTI, nell'ordine concordato il 22/10

| # | lotto | stato |
|---|---|---|
| **2** | **Le quattro rifiniture** (idee 2 · 4 · 5 · 7) | ✅ **fatto il 22/10** (`a542cf9`), più la testata rifatta su tre righe (`a095ce0`) e il difetto che Mattia ha fotografato nei filtri (`6bf1468`) |
| **3** | **Gli indirizzi delle pagine** (lotto Q, routing) | ✅ **fatto il 29/10/2026** (`1.66.00`, lotto «2» nella lista di ripartenza). Era: da fare — **prima di aggiungere schermate nuove**, o si ricablano dopo. E toglie la trappola della mappa di `guarda.mjs` |
| **4** | ✅ **La schedina a schermo — fatta il 22/10 come 🎟️ BET BUILDER** (`sql/36`): schedine a quota obiettivo, private per utente, con «giocata» e «cancella», e le partite già usate escluse dalle successive. ⚠️ **Resta aperta solo l'idea 9**: `CompilaPerQuota` riempie le caselle **vuote** di una spin — va capito con Mattia se voleva compilarne una **intera**. |
| **5** | **La barra dei campionati** (idea 3) | ✅ **fatta il 22/10 sera** (`6bf18ae`), anticipata da Mattia prima del routing. La domanda *"cosa si restringe"* ha avuto risposta: **niente** — lo spazio si **riserva** (40px di margine a destra) invece di lasciar galleggiare la striscia sopra la lista |
| **6** | **L'automazione** (lotto F) | ⚠️ Ora i `.plist` sono **due** e **nessuno dei due è installato** (verificato con `launchctl` il 23/10): `aggiornamento.plist` (martedì/venerdì, la routine intera) e `aggiornamento-orario.plist` (solo i risultati da ESPN, **zero crediti**). Due comandi ciascuno, scritti in testa ai file |
| **7** | **Quello che aspetta i dati**: il riepilogo della scalata (a 10-20 chiuse), il Satellite, la spin 2 sotto soglia, i backtest vecchi | non anticipabile |
| **8** | 🧬 **UPGRADE MODELLO DI DATI — fonti** | 🟡 **in corso, e la parte grossa è fatta**: le cinque competizioni nuove da ESPN, angoli e cartellini letti e misurati (U1), la linea 3,5 raccolta (U2'). **Resta**: l'xG da FBref (U4), il live (U5). I falli sono fatti e misurati (29/10, non aiutano); l'arbitro si lascia stare (3 campionati su 15). ⚠️ **Serie C verificata il 29/10 e lasciata perdere** (Mattia): non c'è su football-data (solo I1, I2), né su The Odds API (solo Serie A, Serie B, Coppa Italia), ed ESPN ha `ita.3` ma vuoto, senza squadre né partite. Servirebbe una fonte nuova (API-Football, non verificata) |
| **9** | 🧬 **UPGRADE MODELLO DI DATI — evoluzione predittiva** (U3): matrice dei risultati esatti e fair odds. ⚠️ Il Poisson **esiste già** in `lib/gol.js` con le sue correzioni misurate: qui si estende, non si riscrive — e **non in Python**, o nascono due verità | ⛔ **da decidere**, mai iniziato |

⚠️ Restano fuori dai lotti, **non dimenticate**: la **scala a sette colori per
distanza nel tempo** (idea 1) — proposta e **non fatta**, perché nella pagina
il colore dice già *in quale passo* sta la partita e due significati sullo
stesso canale non si leggono.

### Cosa ha prodotto il lotto 2, oltre alle quattro voci

- **La testata della partita è su tre righe** (squadre · consigli · data), e la
  card si è accorciata di una sessantina di pixel: i due consigli stavano
  incolonnati dentro i **76px** della colonna della giocata.
- ⚠️⚠️ **`guarda.mjs` ha imparato a misurare gli ACCAVALLAMENTI**, perché il
  difetto che Mattia ha fotografato nei filtri — due pastiglie disegnate sopra
  la colonna accanto — **non faceva uscire la pagina di un pixel**. Erano due
  buchi: il pannello dei filtri **nasce chiuso** e non si fotografava mai, e la
  misura guardava la pagina invece dei contenitori. Su tutta l'app riporta un
  caso solo, quindi è una misura e non un allarme.
- ⚠️ E nello script c'era un `Escape` con scritto accanto *"si richiude"*: la
  scheda **non ascolta Escape**, restava aperta e copriva la barra in basso.

### 🧰 Tagliando del 22/10/2026 (sera)

- **`fattoreVpm` e `FATTORE_SCALA` tolti**: erano il cuore del voto vecchio e
  dal cambio di stamattina **non li chiamava più nessuno**. Trovati cercando
  gli export senza usi **in tutto il repo** — `src/lib/` è condivisa col
  motore, e un controllo che guarda solo `app/` sbaglia.
- **`iniziaDopo` era in due copie** (Road to weekend e Bet Builder, identiche):
  salita in `lib/attendibilita.js`, dove stanno le altre regole di tempo. È lo
  stesso difetto già pagato con `pct`, la data breve e la chiave del giorno.
- **`@anthropic-ai/sdk` tolto da `btscout/package.json`**: residuo della
  vecchia fase PWA, e `btscout/api/` non esiste più.
- Dipendenze dell'app: **tutte usate**, nessuna mancante. Pacchetto principale
  **146 kB** (47,6 gzip) + 241 kB di `App` caricato a richiesta.
- ⚠️ Gli altri 30 export "senza usi" **non sono codice morto**: sono le
  costanti misurate (`PAVIMENTI`, `GG_MEDIO`, `DISPERSIONE`…), esportate
  apposta per essere leggibili e provabili da terminale.

### 🎟️ Il Bet Builder, cosa è rimasto aperto

- ✅ **L'archivio c'è** (22/10 sera): interruttore `ATTIVE | ARCHIVIO`, e la
  schedina ci scende **dieci secondi dopo l'esito** — richiesta di Mattia.
  Il criterio è lo **stato**, non il tempo; i dieci secondi sono il tempo per
  accorgersi di un tocco sbagliato, e la card lo scrive mentre scorrono.
  Il dettaglio sta in `note/betbuilder.md`.

- **L'esito automatico** dall'archivio: ogni gamba ha `prossima_id`, ma la
  regola che dice *"questa giocata è arrivata"* vive in
  `btscout/lib/ricostruisci.js` e va **spostata** in `app/src/lib/`, non
  copiata — due versioni direbbero prima o poi cose diverse sulla stessa
  schedina.
- ✅ **I filtri restano** (22/10 sera, chiesto da Mattia): si salvano da sé,
  senza tasto, perché la riga di `preferenze` è **personale** — al contrario
  della scalata, dove il tasto serve perché la riga è condivisa fra sei admin.
  ⚠️ Chi apre e non tocca niente **non scrive niente**.
- ⚠️ **Non si salvano `quota da raggiungere` e il criterio**: non stanno nella
  card dei filtri. Offerto a Mattia, due righe quando vorrà.
- **Il riassunto con le domande vere** (quale criterio sceglie meglio, quanto
  rende davvero) arriva a **dieci o venti schedine**: prima direbbe rumore.

### 🏴 La barra dei campionati e i filtri delle Partite (22/10/2026, sera)

**La barra.** Striscia `fixed` larga 40px sul bordo destro, fra testata e tab
bar: non si muove mai. Ancorata al bordo della **colonna** e non della
finestra — attaccata allo schermo, su un portatile starebbe a un palmo dalla
lista che filtra.

⚠️⚠️ **Filtra, non salta**, ed è la domanda che ha deciso il lotto. Un indice
che porta a un *punto* della lista vorrebbe dire raggrupparla per campionato,
ma la lista è ordinata per voto (o attendibilità, o quota) **attraverso tutte
le leghe**: è il motivo per cui la pagina esiste. Raggrupparla avrebbe tolto
quello per far funzionare la barra. Mattia ha scelto **A** (filtra).

⚠️⚠️ **I numeri accanto alle sigle contano tutti gli altri filtri accesi ma
non sé stessi** — per ottenerlo il filtro del campionato è **uscito dalla
catena** (`filtrate` → `visibili`). Senza, scelta una lega tutte le altre
direbbero zero e la barra non servirebbe più a cambiare lega.
⚠️ Le leghe a zero **restano al loro posto, spente**: sparendo farebbero
saltare in su quelle sotto a ogni tocco di una manopola, e il bersaglio
cambierebbe posto sotto il dito.

**I filtri**, rifatti subito dopo su richiesta di Mattia:
- **via la tendina del campionato**, superflua — due comandi per lo stesso
  filtro si allontanano, e uno dei due finisce per non essere più quello vero.
  Lo stato resta, lo scrive la barra, e la targhetta con la ✕ lo toglie;
- **quattro manopole**: `attendibilità ≥` · `VPM ≥` · `scelta ≥` · `voto ≥`,
  scritte come un **elenco** (`MANOPOLE`) e non come quattro blocchi copiati.
  ⚠️ Il voto arriva a **10**, non a 100: è una pagella da stamattina, e il
  vecchio `votoMin` si confrontava con `1,00`;
- ⚠️⚠️ **via le tre slitte delle soglie di probabilità** (*"le spin stanno
  passando in secondo piano"*). **I numeri restano**: `SOGLIE_DEFAULT` decide
  ancora il colore delle card e il conteggio in cima — se ne va la possibilità
  di muoverli da lì, non le categorie. ⚠️ Via con loro **«solo sopra soglia»**,
  che diceva la stessa cosa di «attendibilità ≥» in lingua spin: **deciso da
  me**, Mattia può rivolerlo.

### 💳 I CREDITI DI THE ODDS API — il conto, che nessuno aveva mai fatto

Contato il 23/10/2026, perché Mattia ha chiesto *"U2 ci manda fuori budget?"*.

| | crediti |
|---|---|
| un giro completo (17 competizioni) | **51** — 34 per l'1X2 (`eu,uk` = 2 regioni) + 17 per l'over (`eu`) |
| due giri a settimana | **~442 al mese** su 500 |
| con Europa e Conference accese | **~494**, cioè il tetto |

⚠️⚠️ **Aggiungendo Champions e J League il costo per giro è passato da 39 a
51**, e non l'avevo detto. Oggi il margine c'è ma è sottile: un mese con
qualche richiamo a mano e i crediti finiscono prima del 30.

⚠️ **Dove si recupera, se servirà**: l'1X2 si chiede su **due** regioni e costa
il doppio dell'over. Togliendo `uk` si passa da 442 a **294 al mese**. Per
l'over la sola `eu` dà già 11-15 book su 172 partite su 172 (misurato il
15/09): se vale anche per l'1X2 sono **148 crediti al mese** per qualche book
in più su una media. ⚠️ **Da misurare prima**, confrontando su un campionato la
media `eu` con la media `eu,uk`: costa **2 crediti** saperlo.

⚠️ `alternate_totals` (la 2,5 esatta per tutti i book) e `btts` (il Goal/NoGoal
di mercato) esistono, ma **solo sull'endpoint per singola partita, 1 credito
l'una**: ~170 a weekend, fuori dal piano gratuito. Non sono in nessun piano.

### ⛔ Le regole di lavoro aggiunte in questi giorni

- ⚠️⚠️⚠️ **Il permesso di guardare vale per UN giro, non per la serata**
  (22/10, detto due volte). La prima volta era la regola generale; la seconda
  perché, avuto il via per *un* giro di `/guarda`, ne ho fatti sei — e ogni
  giro costa un login vero e molti token. **Si chiede ogni volta.**
- ⚠️⚠️ **Non si entra nell'app col browser di propria iniziativa**
  (22/10): niente `scripts/guarda.mjs` e niente script Playwright con
  `E2E_USER` — **lo chiede Mattia quando serve**. Ogni giro è un login vero su
  Supabase (che ha un limite di tentativi) e con una scalata aperta può
  scrivere. Si verifica con lint, build e script da terminale; quando una
  modifica si giudica **solo guardandola**, lo si dice e si chiede.
- ⚠️ **I backtest si chiedono prima di lanciarli** (21/10), e quello della
  Scalata madre è stato autorizzato e fatto: il risultato sta più sotto.


## 🧬 UPGRADE MODELLO DI DATI — il piano (22 ottobre 2026)

Due briefing di Mattia, consegnati insieme: **1. fonti di dati** (football-data,
FBref, ESPN/Sofascore via `soccerdata`; top 5 + Champions; over/under 1,5 · 2,5
· 3,5; GG/NG; **angoli e cartellini**; storico + live) e **2. evoluzione
predittiva** (una classe Python `PoissonMatchPredictor`: forze d'attacco e
difesa, λ casa/trasferta, matrice 0-0…6-6 con `scipy.stats.poisson`, mercati
O/U e GG/NG, fair odds, 1X2).

⛔ **Non sviluppato: questo è il piano, la decisione è di Mattia.**

### ⚠️⚠️ Cosa esiste GIÀ — verificato dal database il 22/10

| | |
|---|---|
| **angoli, cartellini, tiri** | **ci sono già in `partite`** (`sql/05`): `angoli_*`, `gialli_*`, `rossi_*`, `tiri_*`, `tirip_*`. **51.415 righe su 54.249 piene — il 94,8%**, da `1617` a `2627`, 15 campionati. ⚠️⚠️ **Non li legge nessuno**: l'unico file che li tocca oltre agli import è `prova-gol-varianti.js`. Il dato è in casa da sempre, e il lavoro **non è prenderlo: è usarlo** |
| **gol del primo tempo** | `gol1t_*`, **99,9% pieno** — mai usato |
| **il modello di Poisson** | **c'è, in `app/src/lib/gol.js`** (395 righe): `poisson(k, λ)`, `pOver(soglia, λ)` per **0,5 · 1,5 · 2,5 · 3,5**, GG, `intervalloGol`, `consiglioGg`. Il briefing 2 descrive **questo**, in un'altra lingua |
| **le correzioni misurate** | ⚠️ `STRETTA_GG = 0,55`: il prodotto di due Poisson indipendenti è **troppo sicuro di sé** e va stretto verso la media. È la correzione che il briefing non prevede, e **senza di essa i numeri sono peggiori** |
| **quote over/under** | `avg_over25`, `b365_over25` — 38.214 righe (70,4%) |

### ⚠️⚠️ Le quattro cose che non tornano, da dire prima di tutto

1. **Il briefing 2 chiede di riscrivere in Python un motore che esiste in JS.**
   ⚠️ E non è una questione di gusto: l'invariante di questo repo è che *"una
   misura e lo schermo devono dire lo stesso numero, e l'unico modo è che
   eseguano lo stesso codice"* — gli script del motore importano
   `app/src/lib/*.js` apposta. Due Poisson, uno in `gol.js` e uno in Python,
   **divergono**: è lo stesso difetto di `emailDi()` in tre copie e di
   `iniziaDopo` in due, già pagati.
2. **Il GG/NG è già stato misurato, e quasi non si prevede**: 54,0% di volte
   giuste contro una base del 53,2% (`prova-gg.js`, 12/10). ⚠️ **Non è colpa
   del modello** — è il mercato che è quasi efficiente lì. Un modulo nuovo per
   GG/NG non cambierà quel numero: cambiarlo vorrebbe dire un'**informazione**
   nuova (xG, formazioni), non una formula nuova.
3. **Dixon-Coles è già stato provato** nella fase vecchia del motore
   (`btscout/STATO.md`, fasi S1-S6), e `prova-gol-varianti.js` /
   `prova-gol-avversari.js` concludono **no**: l'indice dei gol non migliora
   né con le varianti né correggendo per gli avversari affrontati.
4. **«Live / near-real-time» è una modalità operativa, non una fonte**. Qui la
   regola è che **ESPN non indovina mai**: nel dubbio la riga aspetta una
   persona (`importazioni`). Un flusso live che scrive da solo va contro
   quella regola, e prima del live serve l'**automazione** (lotto F, il
   `.plist` di launchd già pronto).

### ✅ Quello che è stato fatto il 22/10 sera, e perché NON in Python

Mattia: *"priorità flusso di dati… quando torno vorrei avere tutta la
Champions e magari qualche campionato come Olanda 2, Giappone, Serie B
portoghese"*, più **l'aggiornamento orario dei risultati**. Autorizzato a
scaricare.

⚠️⚠️ **La ricerca ha spostato la strada.** Il briefing proponeva
Python + `soccerdata` + FBref: `soccerdata` oggi vuole **Python ≥ 3.10** (qui
c'è il 3.9 di sistema) e si porta dietro **`seleniumbase`**, cioè un browser
intero, perché FBref sta dietro Cloudflare. **ESPN è già dentro il progetto**,
è gratis, senza chiave, e in una chiamata dà gol, tiri, **tiri in porta**,
possesso, **angoli** e **cartellini**. Il dettaglio sta in `note/dati.md`.

| | |
|---|---|
| **`lib/espn.js`** | cinque competizioni nuove (`UCL`, `UEL`, `UECL`, `N2`, `JPN1`), `partiteDelMese()` — ⚠️ lo scoreboard accetta un **mese** ma non un intervallo: 12 chiamate per stagione invece di 330 — e i **cartellini**, che ESPN dava e noi buttavamo via |
| **`scripts/importa-competizione.js`** | nuovo: importa una competizione intera. Prova a vuoto di default, solo partite **finite**, `fonte='espn'` |
| **`scripts/aggiorna-risultati.js`** + **`aggiornamento-orario.plist`** | l'aggiornamento **orario**: solo i risultati, **zero crediti** |
| **`lib/campionati.js`** (app) | sigle e nomi delle cinque competizioni, così la barra non mostra un codice grezzo |
| ⚠️ **tiri in porta** | **c'erano già**: `tirip_*`, pieni al 91-100% su tutti e quindici i campionati. Non era un dato da prendere, era un dato da usare |

### ✅ FINITO — l'archivio è passato da 54.249 a 67.515 partite (23/10)

Tutti e cinque i recuperi sono arrivati in fondo. **+24% in una notte**, con
angoli, cartellini, tiri, tiri in porta e possesso.

| | partite | da | con statistiche |
|---|---|---|---|
| **Champions** | 1.823 | 2016 | **93%** |
| **Europa League** | 3.090 | 2016 | 62% |
| **Conference** | 765 | 2021 | **100%** |
| **Olanda 2** | 3.991 | 2016 | 60% |
| **Giappone J1** | 3.597 | 2016 | **24%** |

⚠️ **Le statistiche sono parziali dove ESPN non ha i riepiloghi vecchi.** I gol
ci sono sempre; angoli, cartellini e tiri no. Non tocca la scheda partita
(`conteggi_dati()` guarda tre anni), **ma tocca chi vorrà misurare in
profondità**: sulla J1 il campione utile è quello recente, non tutto.

⚠️ Il primo tentativo era **morto a metà Europa League** con `ECONNRESET`: non
era ESPN, era il pooler di Supabase che chiude la connessione dopo un'ora di
scritture. La scrittura sta ora in una ripetizione con attesa crescente — si
può riprovare perché è idempotente. **Trappola 44.**

### 🕐 IL FUSO ERA SBAGLIATO — tutto il calendario indietro di un'ora (23/10)

Trovato da Mattia: *"le partite delle 15 le segna alle 14"*. Vero, e
**sistematico**: The Odds API dà un istante UTC e lo formattavamo in
`Europe/London` *"come football-data"*; football-data pubblica `Time` **in ora
inglese** e la copiavamo. Londra è un'ora indietro rispetto a Roma **tutto
l'anno** (UK e UE cambiano l'ora negli stessi due giorni).

La conversione vive ora in `btscout/lib/date.js`, in un posto solo, con **due**
funzioni: da un istante si passa per il fuso, da un'ora inglese si somma l'ora.
⚠️ E si converte **data e ora insieme**: le 23:30 inglesi sono lo 00:30 del
giorno dopo.

**Dati rimessi a posto** (backup prima): 245 partite future reimportate dalla
fonte — gli id restano, quindi le 57 stelle e i 2 flag sono intatti — più le 12
gambe delle schedine salvate, che si erano portate dietro la copia sbagliata.

⚠️⚠️ **Trappola 45, che vale più del difetto**: *un dato sbagliato tutto
insieme non si vede*. Un errore sistematico non rompe l'ordinamento, non crea
buchi e non fa sbagliare i confronti interni — passa ogni controllo di
coerenza. Si trova **solo confrontando con l'esterno**: qui è bastato chiedere
a The Odds API l'istante grezzo e convertirlo a mano.

### 🧮 U1 — misurato su VENTI competizioni, e la scheda ristrutturata (23/10)

`prova-conteggi.js --tabella` **stampa** la tabella nella forma che
`lib/conteggi.js` vuole: niente numeri ricopiati a mano. La soglia scelta è
quella con la **base più vicina al 50%**, l'unica dove un modello può
aggiungere qualcosa.

⚠️⚠️ **In otto competizioni su venti il modello sta SOTTO la base**, e la
scheda lo scrive in ambra invece di tacere. Dove va meglio: cartellini in
Premier (+4,0), Scozia (+3,4), Francia (+2,7); angoli in Serie A (+4,1).
⚠️ **Sui cartellini rende più che sugli angoli**, al contrario di quanto
sembrava misurando solo la Champions.

**Provata anche la base «tiri»** (la letteratura dice che i tiri portano
informazione, e sui gol qui avevano già vinto): **sugli angoli no** — in Serie
A 49,4% contro il 56,1% della storia degli angoli. ⚠️ La prima volta le tre
varianti davano numeri **identici**: la query non leggeva i tiri e la prova
ripiegava in silenzio. *Un interruttore che non morde è peggio di uno che
manca, perché fa credere di aver misurato.*

**La scheda partita**, nell'ordine chiesto da Mattia: testata (data e ora nella
riga di campionato e stelle; quattro voci coi divisori **O/U · GG/NG · ANGOLI ·
GIALLI** spartite con `flex: 1`) → forma (gol fatti|subiti accanto al nome, via
la sezione in fondo: ~90px) → classifica → gol attesi **a scomparsa** →
**due card** angoli e cartellini, a scomparsa → scontri → VPM.
⚠️ `Blocco` ha imparato `sotto` (la parte che si apre) e `avviso` (visibile
anche da chiusa): dove il modello non batte la base, nascondere la cautela
farebbe leggere quei numeri come se fossero l'attendibilità.

### ⏳ Il recupero storico è PARTITO e gira da solo (22/10, 23:15)

```
cd btscout && tail -f recupero.log          # a che punto è
node --env-file=.env -e "import('./lib/db.js').then(async({sql,chiudi})=>{\
  const r=await sql\`select div,count(*) n,min(data) da,max(data) a from partite \
  where div in ('UCL','UEL','UECL','N2','JPN1') group by div\`; console.table(r); await chiudi()})"
```

Cinque competizioni dal 2016, ~11.000 partite stimate, **~1,2 secondi l'una**:
tre o quattro ore. È lanciato **staccato dalla sessione** (`nohup`), quindi
continua anche a terminale chiuso, e **riprende da dove è arrivato** se si
ferma — la chiave è l'indice unico della tabella, non un segnaposto.

⚠️ **Era cinque volte più lento, e il perché conta**: ESPN non ha il riepilogo
delle partite vecchie, e `prendi()` insisteva **tre volte** con attese
crescenti su ogni buco. Da 4,5 a 1,2 secondi a riga aggiungendo un parametro
`tentativi`: per una partita di ieri tre tentativi sono giusti, per una del
2016 il buco è una risposta.

### ✅ Il ponte fra i nomi, e la Champions nella colonna di destra

Fatto la sera del 22/10: **UCL e JPN1 sono accese** in `lib/odds-api.js`,
quindi le loro partite **future** prendono il consenso dei bookmaker come
tutte le altre — e con le quote arrivano attendibilità, scelta e voto. Appena
entrano in `prossime_partite` compaiono **da sole** nella barra dei campionati
a destra: la barra si costruisce da quello che c'è, non da un elenco scritto.

| | |
|---|---|
| **`lib/nomi-squadre.js`** | 18 accoppiamenti nuovi (10 UCL, 8 JPN1). ⚠️ Il verso è **opposto** al resto del file: a destra ci sono i nomi di **ESPN** ("Internazionale", "Sporting CP"), non quelli di football-data. ⚠️ Letti uno per uno: il confronto automatico ne risolveva 8, ma sbaglia in silenzio — è già successo con "Paris Saint Germain" finito su "Paris FC" |
| **`importa-prossime-odds.js`** | ⚠️⚠️ i nomi validi si cercano **per data** (`data > current_date - 730`) e non più per codice stagione: la J1 giapponese ha `stagione = '2026'`, e nel vecchio filtro `in ('2526','2627')` **ogni squadra giapponese risultava sconosciuta**. E il nome della competizione ha un ripiego su `COMPETIZIONI`, perché `CAMPIONATI` elenca i file di football-data e la Champions non ne ha uno |
| **il codice d'uscita** | un nome sconosciuto vale **1 solo nei quindici di football-data**, dove è un segnale. In Champions le partecipanti cambiano **per costruzione** ogni stagione: la partita si salta, l'avviso resta scritto, la routine prosegue |

⚠️⚠️ **La dipendenza da ricordare**: il controllo dei nomi guarda l'archivio
degli **ultimi due anni**, quindi le quote di una competizione nuova entrano
**solo dopo** che il recupero ESPN ha portato le sue stagioni recenti. Il
22/10 il primo tentativo è tornato a mani vuote proprio per questo — il
recupero era al 2017. Per una competizione nuova si parte sempre da
`--da=<anno scorso>`, poi si lascia andare lo storico profondo.

⚠️⚠️ **Un limite che resta:**

1. **La Serie B portoghese non esiste in nessuna delle fonti gratuite**: non
   football-data (`P2` reindirizza su `SP2`, verificato il 16/09), non ESPN
   (sei slug provati), non The Odds API. Resta FBref, cioè Cloudflare e un
   browser: va deciso a parte.

### ✅ U1 — angoli e cartellini: letti, MISURATI, e mostrati in Champions

Mattia, 23/10: *"partiamo con U1, magari mettiamo un'indicazione che quei dati
provengono solo dallo storico. Crea qualcosa che fa previsione di goal
cartellino over calci d'angolo e proviamo a metterlo per ora solo nelle
partite di champion"*.

| | |
|---|---|
| **`app/src/lib/conteggi.js`** | il modello: forza d'attacco × forza di difesa × media della competizione, casa e fuori separati, e Poisson sul totale. ⚠️ **Usa la `pOver()` di `lib/gol.js`**: una seconda Poisson in questo repo sarebbe la copia che prima o poi dice un numero diverso dallo schermo |
| **`app/sql/39-conteggi.sql`** | `conteggi_dati(div, ultime)`: medie per squadra, casa/fuori, fatti/concessi, **con il conteggio accanto**. Per competizione e non per archivio — serve alla scheda di UNA partita |
| **`app/src/hooks/usaConteggi.js`** | memoria **per competizione**: aprire una partita di Champions non butta via i conteggi della Serie A |
| **`btscout/scripts/prova-conteggi.js`** | il banco di prova: cammina nel tempo, non guarda mai avanti, e confronta con la **base** |
| **la scheda partita** | blocco «Angoli e cartellini», **solo UCL** |

⚠️⚠️ **LA MISURA, ed è il motivo per cui il blocco NON dà consigli.** Sulla
soglia centrale, camminando nel tempo su tutto l'archivio:

| | nostra | base | |
|---|---|---|---|
| angoli, Serie A | 56,1% | 52,0% | **+4,1** |
| angoli, Liga | 54,1% | 52,9% | +1,2 |
| **angoli, Champions** | **54,0%** | **53,1%** | **+0,9 — dentro il rumore** |
| cartellini, Champions | 52,2% | 50,6% | +1,6 |
| cartellini, Serie A | 65,3% | 64,9% | +0,4 |

Quindi il blocco **descrive**, non consiglia: niente verde, niente «giocata».
È la stessa riga del verde dei gol — *«più del solito», non «giocata
vincente»*. ⚠️ `K_STRETTA = 12` è **misurato**: con 8 la Champions scende
sotto la base, con 20 non guadagna niente. ⚠️ `MISURA` è **esportata dalla
libreria** e non scritta nel JSX: un risultato copiato in un angolo
dell'interfaccia invecchia senza che nessuno se ne accorga.

⚠️ **Perché solo in Champions, oltre alla richiesta**: lì l'archivio è nostro
(ESPN) e le due squadre si chiamano come le chiamiamo noi. In Serie A i
conteggi ci sono ma i nomi vengono da football-data: lo stesso club nelle due
competizioni è ancora **due squadre diverse**. Il ponte fra i nomi *fra
competizioni* non c'è — ed è il lavoro che aprirebbe il blocco a tutti.

### 🏆 Dove sono arrivati i dati (23/10, notte)

| | |
|---|---|
| **UCL** | ✅ **completa**: 1.823 partite dal 2016, 93% con statistiche. **18 partite future** con 33 bookmaker, exchange e over/under |
| **JPN1** | 1.070 partite (stagioni recenti) + **10 partite future** con le quote |
| **UEL** | in corso, al 2019 |
| **UECL · N2** | in coda |
| **Serie B portoghese** | ⛔ **abbandonata** da Mattia il 23/10 |

### Il piano, in cinque pezzi — da fare in quest'ordine

| # | pezzo | cosa aggiunge DAVVERO | stima |
|---|---|---|---|
| ~~**U1**~~ | ✅ **fatto il 23/10** (`e2a2545`, poi `978d3fd`): due card nella scheda, misurate su venti competizioni. Il dettaglio sta in `note/conteggi.md` | ✅ |
| ~~**U2**~~ | ⚠️⚠️ **ERA GIÀ FATTO, e la riga qui sopra era sbagliata.** «La scheda consiglia solo il 2,5» non l'avevo verificato: `consiglioOver()` scorre **tutte** le soglie e sceglie *la più ambiziosa che regge*, e la griglia della scheda mostra over/under 0,5 · 1,5 · 2,5 · 3,5 con le fasce misurate. Provato il 23/10 sulle 245 partite in calendario: **OVER 1,5 → 149 volte, UNDER 3,5 → 50, OVER 2,5 → 46**. Le due soglie "mancanti" sono la maggioranza dei consigli | ✅ niente da fare |
| **U3** | **La matrice dei risultati esatti e le fair odds**: da λ casa/λ trasferta a 1X2 + O/U + GG in un colpo, **in `lib/gol.js`**, non altrove | ⚠️ Serve a confrontare il nostro 1X2 col **consenso dei book**, che oggi è l'unica fonte dell'attendibilità. Da lì nasce un VPM sui gol | 1 giorno |
| **U4** | **FBref: solo l'xG** — ⚠️ la Champions **non serve più**: dal 23/10 ce l'abbiamo da ESPN, con angoli e cartellini. Resta l'xG, che è l'unico dato davvero nuovo | ⚠️ È anche l'unico pezzo che può muovere il GG, perché aggiunge un dato e non una formula. Ma: fonte nuova, nomi squadra da riconciliare, e `soccerdata` oggi vuole **Python ≥ 3.10** (qui c'è il 3.9) e un **browser** (Cloudflare) | 2-3 giorni |
| **U5** | **Live / Sofascore** | ⏸️ **dopo** l'automazione (lotto F) e **dopo** che U1-U4 hanno detto se il modello vale | non stimabile ora |

### ⚠️ La domanda su Python, e la risposta che consiglio

**Python sì, ma solo come braccio, mai come cervello.** `soccerdata` è la via
più corta per FBref, e scriverne l'equivalente in Node sarebbe lavoro vero.
Quindi:

- **Ingestione in Python** (U4): uno script che scarica, normalizza e **scrive
  in Postgres**, nello stesso schema di tutti gli altri import — con la prova
  a vuoto di default, come ogni script che tocca dati qui.
- **Modello in JS, uno solo** (`app/src/lib/gol.js`): perché è lo stesso codice
  che gira nell'app e nei backtest. ⚠️ **Nessun calcolo di probabilità in
  Python**, o nascono due verità.

### Le decisioni che servono a Mattia prima di partire

⚠️ **Le quattro domande qui sotto sono del 22/10 e hanno avuto risposta**: si
è partiti da U1 (fatto), il GG resta un numero dentro la scheda, la Champions
è entrata come competizione a sé (`div = 'UCL'`) ed è servita per **guardare**
angoli e cartellini, non per giocarli. Restano come traccia del ragionamento.

1. **Si parte da U1** (angoli e cartellini già in casa) o da **U4** (FBref e
   Champions, che è la cosa che più assomiglia al briefing ma costa dieci volte
   tanto)?
2. **Il GG/NG**: sapendo che misurato vale 54,0% contro 53,2%, lo si vuole
   comunque a schermo come mercato, o si tiene solo come numero dentro la
   scheda?
3. **Champions League**: entra nell'archivio come sedicesimo campionato, o è
   una cosa a parte? ⚠️ Le squadre si ripetono fra lega e coppa, e
   `calcola-andamento` conta per campionato.
4. **Angoli e cartellini**: servono per **guardarli** o per **giocarli**? Se
   per giocarli serve una fonte di quote che oggi non abbiamo.

## 🪜 SCALATA MADRE e ⚖️ IL VOTO — spostati in STORICO.md (24/10/2026)

Il piano della scalata (21/10) è stato **eseguito per intero**: pavimenti,
quota 2,00, selezione 61%, i lotti A · B · C · E · F. Il voto è diventato la
**pagella 0-10** il 22/10. Tutte e due le sezioni — misure, decisioni e numeri
— stanno ora in [STORICO.md](STORICO.md), parola per parola.

⚠️ **Quello che resta aperto di quel piano, e non va perso:**
- **D — la Scalata Satellite**: ⏸️ in attesa, priorità futura. Il come è
  descritto in STORICO.
- il **riepilogo della scalata** vuole dieci-venti scalate chiuse: prima
  direbbe rumore.

## 📋 LE DIECI IDEE DI MATTIA — 21 ottobre 2026 (notte)

Consegnate in blocco. **Verificate una per una prima di scriverle qui**: tre
esistevano già in tutto o in parte, e una non è un'idea ma un dato vecchio.
⛔ Nessuna è stata sviluppata: si decide l'ordine con Mattia.

| | voce | stato verificato |
|---|---|---|
| **1** | **Road to weekend: aggiungere partite a mano** | 🆕 da fare — **la più urgente, lo dice lui** |
| 2 | La linea spessa nella scheda + data/ora più piccole | 🆕 trovata la riga esatta |
| 3 | Barra dei campionati fissa, tipo Time Machine | 🆕 da progettare |
| 4 | Filtri: via «voto minimo», dentro «scelta» con `+`/`−` | 🆕 il filtro esiste, va sostituito |
| 5 | Le finestre come card 2×2, con «Domani» | 🆕 «Domani» **oggi non esiste** |
| 6 | API di ESPN | ⚠️ **ESPN è già collegato e funziona** |
| 7 | Il campionato a sinistra nelle spin | 🆕 c'è, ma dopo il nome |
| 8 | Non si vedono le leghe minori (Serie B) | ⚠️ **non è il codice: i dati sono fermi al 15/10** |
| 9 | Spin a quota minima | ✅ **esiste già** |
| 10 | Creatore di schedina | ✅ **fatto il 22/10: è il BET BUILDER** |

### 1 · Road to weekend, partite a mano — la priorità

Un tasto **«+ aggiungi manualmente»** che apre una ricerca *«cerca squadra o
campionato…»*, con sopra i filtri **votate · scelta · attendibilità**. La lista
colorata **per distanza nel tempo**: bianco le più vicine, poi verde, giallo,
arancione, rosso, viola, blu. ⚠️ **La stessa scala va usata anche nella
scaletta** sotto.

⚠️ Non si parte da zero: **`components/ScegliCasella.jsx` fa già ricerca +
filtri + finestra al centro** per le spin, ed è il modello che Mattia cita.
Prima di scrivere un terzo selettore di partite (ce ne sono già due,
`ScegliCasella` e `SceltaPartita`) va deciso se si allarga uno dei due.
⚠️⚠️ **Oggi il `+` della scalata fa un'altra cosa**: tira su la prima gamba del
passo successivo. Non va sostituito — è come si arriva alla quota minima quando
una fascia ha una gamba sola. Il tasto nuovo è un secondo gesto, non lo stesso.
⚠️ La scala a sette colori **è la prima cosa dell'app che codifica il tempo con
un colore**: oggi il colore dice la categoria (centro/giallo/blu) o l'esito. Due
significati sullo stesso canale nella stessa schermata vanno pensati insieme,
non aggiunti di slancio.

### 2 · La linea spessa, e perché si è notata proprio adesso

`DettaglioPartita.jsx:144`: `borderTop: 2px solid alpha(c.colore, 0.35)`, sopra
la barra dei cinque numeri.
⚠️ **Si è fatta notare oggi per colpa mia**: per le partite senza categoria
`c.colore` era `fantasma` (2,27:1, quasi invisibile) e il 21/10 l'ho portato a
`spento` (6,97:1) perché vestiva anche il pronostico, che si deve leggere. La
linea è la stessa di prima, è il colore che è salito. Va tolta o riportata a
`bordoTenue`, e **non ribaltando la correzione sul pronostico**.
Insieme: data e ora nella scheda scendono da `S.grande`.

### 3 · La barra dei campionati, tipo Time Machine

Una barra fissa a destra per saltare da un campionato all'altro.
⚠️ Da progettare con attenzione: su 375px una colonna fissa a destra toglie
larghezza ai **nomi delle squadre**, che il 21/10 sono già stati tarati al
pixel sulla larghezza disponibile (`BOURNEMOUTH` = 8,774px per px di corpo).
Prima di disegnarla va deciso **cosa si restringe**.

### 4 · I filtri

Via **«voto minimo»** (`votoMin` in `PartitePage`, filtro e targhetta), dentro
**«scelta»** con i tasti `+` e `−`. ⚠️ `TastoRipeti` esiste già in `ui.jsx` e si
tiene premuto: è lo stesso pezzo di Andamento e del bankroll della scalata.

### 5 · Le finestre come card

Oggi sono quattro pastiglie in fila (`FINESTRE` in `lib/attendibilita.js`):
`Oggi · Fino a lunedì · Anche la prossima · Tutte`.
⚠️ **«Domani» non esiste**: va aggiunta alla lista, non è solo grafica.

### 6 · ESPN — attenzione, c'è già

⚠️⚠️ **L'integrazione ESPN esiste, è viva e porta i risultati in giornata**:
`btscout/scripts/importa-espn.js`, 59 alias scritti a mano, la pagina
**Importazioni** per i casi dubbi, e `partite.fonte` che dice da dove viene ogni
riga. È stata costruita il 12/10/2026 proprio perché football-data era rimasto
tre settimane indietro.
**Prima di rifare qualcosa va chiarito cosa non funziona**, perché «il
collegamento diretto non funziona» non corrisponde a quello che c'è scritto qui.
⚠️ Quello che ESPN **non** dà sono le quote, e non è un difetto: quelle restano
football-data e The Odds API.

### 7 · Il campionato a sinistra nelle spin

`SpinProvvisoriePage.jsx:58` e `:334` mostrano già `sigla(div) · giorno`, ma
**dopo** il nome delle squadre. Va spostato a sinistra.

### 8 · Le leghe minori — NON è un difetto del codice

Misurato il 21/10:

```
oggi ................................ 21/10
ultimo scarico quote ................ 15/10, 16:16
ultima partita giocata in archivio .. 14/10
```

⚠️⚠️ **L'archivio HA le leghe minori** — stagione in corso: E1 119 partite,
SP2 99, B1 72, F2 72, D2 63, **I2 60**, SC0 48, T1 27 — **ma il calendario no**:
le 67 future coprono solo 7 prime divisioni (SP1, E0, I1, D1, F1, N1, P1).
Il motivo più probabile è che **la routine non gira da sei giorni**, e
`prossime_partite` è la fotografia di quel singolo scarico.
✅ **Prima cosa da fare: `node --env-file=.env scripts/aggiorna.js --esegui`**
e ricontrollare. Se dopo l'aggiornamento la Serie B continua a mancare, allora
è un difetto e si cerca in `importa-prossime.js` / `importa-prossime-odds.js`.
⚠️ Probabilmente spiega anche la pagina **Andamento** vista vuota il 21/10:
`andamento` si ricalcola in coda all'importazione.

### 9 · Spin a quota minima — c'è già

✅ **`components/CompilaPerQuota.jsx`**, tasto *«compila per quota»* nelle Spin
provvisorie: si dà la quota minima e riempie **le caselle vuote** con le più
attendibili che pagano almeno quanto chiedi, mostrando prima quante partite
restano e da che attendibilità si parte.
**Da capire con Mattia cosa manca**: forse che compili una spin **intera** da
zero invece delle sole caselle vuote.

### 10 · Creatore di schedina — ✅ diventato il Bet Builder il 22/10/2026

⚠️ **Com'era previsto, il criterio non è stato inventato**: la pagina usa
`componiPasso` di `lib/scalata.js` — la stessa funzione dei passi della
scalata, perché *un passo* e *una schedina a quota obiettivo* sono la stessa
cosa. Quello che è stato aggiunto è il parametro `ordina` (voto ·
attendibilità · scelta · VPM, scelto schedina per schedina) e il registro.

#### Com'era la voce

⚠️ `app/scripts/schedina-weekend.js --quota=5` fa **esattamente questo**: dalla
quota desiderata sceglie le migliori del weekend e compone la schedina. Il
lavoro quindi non è inventare il criterio — **è portarlo a schermo**, e il
calcolo sta già in `src/lib/`, cioè è usabile dal browser senza riscriverlo.


## ✅ Lotto Q — URL veri per le pagine (routing) — FATTO il 29/10/2026
*Fatto senza libreria router, con le decisioni di Mattia: link scaduto → si apre con «GIÀ GIOCATA»; pagina solo-admin → Dashboard. Le regole in `note/interfaccia.md`. Il testo qui sotto è la valutazione del 12/10.*

*Da un briefing del secondo cervello: `briefing/2026-10-12-routing-v1.0.md`.
Valutato il 12/10/2026, **non sviluppato**: la risposta completa sta in
`briefing/risposte/2026-10-12-routing-v1.0-risposta.md`.*

23. **Ogni pagina ha il suo indirizzo.** Oggi `AppShell` tiene
    `useState('dashboard')` e uno `switch` di nove casi: l'URL non cambia mai,
    quindi non si condivide un link, il tasto indietro non fa niente e **ogni
    ricaricamento riporta alla Dashboard**.
    Rotte: `/` · `/slot` · `/reporting` · `/bilancio` · `/partite` ·
    **`/partite/:id`** · `/provvisorie` · `/votate` · **`/votate/:id`** ·
    `/storico` · `/utenti` · `/login`.
    **Fattibilità alta**: la navigazione è centralizzata in un punto solo
    (`App.jsx` 216 righe, `TabBar` con `onChange`, `Menu` con `onVai`), quindi
    si tocca un file e due componenti. Stima **mezza giornata**.

    ✅ **Verificato il 12/10:** `vercel.json` non esiste da nessuna parte · la
    **Root Directory su Vercel è `app`**, quindi il rewrite va in
    **`app/vercel.json`** · l'URL condiviso al gruppo è quello **di
    produzione**, quindi vedrà il lavoro.

    ⚠️ **Da decidere prima di partire — un link condiviso scade.**
    `usaProssime` carica solo `data >= oggi`: un link mandato venerdì funziona
    domenica, ma **martedì la partita non è più nella lista** e la scheda non si
    apre. O un messaggio *"già giocata"*, o si recupera la riga da `partite`
    (dove resta per sempre). **Senza una delle due è la prima segnalazione che
    arriva dal gruppo.**

    ⚠️ **`/votate/:id` serve quanto `/partite/:id`**: anche `VotatePage` apre la
    stessa scheda col suo `apertaId`. Il briefing non lo citava.

    ⚠️ **Le pagine solo-admin non si difendono da sole, ma RLS tiene.**
    `SpinProvvisoriePage` non ha nessun controllo su `isAdmin`, `UtentiPage` solo
    cosmetici. Con gli URL diventano digitabili — però `griglia_write`
    (`sql/02`) richiede admin/superadmin e `crea_utente` & co. chiamano
    `esigi_superadmin()` dentro la funzione. Quindi il guard serve alla
    **chiarezza, non alla sicurezza**: senza, un utente normale preme "Compila
    spin" e **non succede niente in silenzio** (RLS blocca senza errore).
    ⚠️ **Manca una prova**: `prova-permessi.js` verifica che l'utente normale
    *legga* la griglia, non che **non la scriva**. Tre righe, da aggiungere con
    questo lotto.

    ⚠️ **Il guard deve aspettare `booting`**: la struttura giusta c'è già
    (`if (booting) return <CARICAMENTO…>` prima di tutto), va solo conservata —
    il rischio è metterci un `<Navigate to="/login">` sopra e far lampeggiare
    il login a ogni refresh.
    ⚠️ **Mai `navigate()` dentro `onAuthStateChange`**: stesso lock di
    supabase-js che ha già bloccato il login una volta. La navigazione dopo il
    login si fa dal componente, reagendo al cambio di `currentUser`.
    ⚠️ **`<Link>`, non `onClick` + `navigate()`** su TabBar e menu: genera un
    `<a href>` vero, quindi funziona anche "apri in nuova scheda". (Lezione
    arrivata da IIRF, dove la mancanza è rimasta nascosta per mesi.)

    **Fuori da questo lotto, per scelta:** i filtri nell'URL (otto stati in
    `PartitePage`: raddoppiano il lavoro, è il lotto dopo), le sotto-viste
    modali (`casella`, `perQuota`, `confirmReset`: sono dialoghi, non pagine),
    il dominio personalizzato, altre librerie oltre al router.

    ❌ **Il briefing sbagliava su un punto**, corretto nella risposta: diceva che
    il gesto "torna indietro trascinando" non esiste nel codice. **Esiste**
    (`hooks/usaIndietro.js`, usato da `SchedaScorrevole`): la ricerca cercava
    `onTouchStart`, ma il gesto è agganciato a mano con
    `addEventListener('touchmove')`. E il ripristino dello scorrimento non c'è
    **di proposito**, tolto il 7/10 perché la lista non viene più smontata.
    **STATO.md era corretto, non va cambiato.**

## 🔵 Lotto O — Il metodo di giocata
*Dopo il lotto N, e senza toccare le spin.*

17. **La "scala a recupero"** — definita con Mattia il 10/10/2026. Nome suo il
    concetto, mio il nome. Tre versioni, **base 20 € per tutte** (per poterle
    confrontare, e perché con base 10 la SOFT non sale: l'arrotondamento per
    eccesso dell'accantonamento si mangia il primo passo).

    | | passo | quota | probabilità | resa |
    |---|---|---|---|---|
    | **SOFT** | 1 partita | 1,35-1,40 | ~72% | ~99% |
    | **MEDIUM** | fino a 2 | 1,70 | ~58% | ~98% |
    | **HARD** | fino a 3 | ≥ 2,00 | ~47% | ~97% |

    **L'accantonamento è una percentuale dell'UTILE del passo, arrotondata per
    eccesso** (verificato sull'esempio di Mattia: 10 a 1,70 → 17, utile 7, il
    65% è 4,55 → accantona 5, rigioca 12). La scaletta:
    `65% · 35% · 35% · 30% · 30% · 25% …`. La cassa assorbe anche la frazione
    non giocabile, perché le puntate sono a euro interi.
    Vocabolario: **la cassa** (l'accantonato, intoccabile) · **fase di
    recupero** finché la cassa non copre la base · **fase di corsa** dopo.

    ⚠️ **Tutte e tre rompono il pari esattamente a resa 100%** — calcolato, non
    stimato. La progressione, la scaletta, il numero di passi: **nessuno sposta
    il punto di pareggio**. La scala **ridistribuisce il rischio, non crea
    vantaggio**. Serve solo a raccogliere quello che la selezione trova.
    ⚠️ **Sotto il 100% HARD sanguina 2,5 volte più di SOFT** (−10,6% contro
    −5,0% per ciclo con base 20), perché ogni partita in più moltiplica il
    margine del book — la resa di una combinata è il **prodotto** delle rese.
    Sopra il 100% sono quasi uguali (+5,3% SOFT, +3,9% HARD a resa 101%).
    **Quindi SOFT domina: stesso guadagno possibile, metà della perdita.**
    Quello che HARD dà in cambio è la velocità: recupera la base al **2°** passo
    (47% dei cicli) invece del **5°** (26%), e se cade al secondo hai perso 6 €
    invece di 14. È una scelta di temperamento, non di matematica.
18. [x] **Backtest delle tre versioni — fatto il 10 ottobre 2026.**
    `btscout/scripts/backtest-scala.js`, otto stagioni, VPM ricalcolato per ogni
    partita con le sole partite precedenti. Vincoli dati da Mattia: bankroll
    200 €, dalla 5ª giornata, **una giocata per turno e due turni per weekend**
    (venerdì-sabato e domenica-lunedì, perché il secondo passo vuole il
    risultato del primo).

    **Tre cose hanno cambiato il risultato, in ordine di peso:**

    1. ⚠️ **La base va in percentuale del bankroll, non fissa.** Con 20 € fissi
       la SOFT **si azzera in 2 stagioni su 7** (dopo 47 e 52 turni); con
       **base = 10% del bankroll** non si azzera mai, in nessuna versione, e la
       media sale. Una scala morta costa sempre la stessa frazione.
    2. ⚠️ **Si scegli per RESA, non per attendibilità.** Stesso tutto il resto:
       per resa **299 €** di media, per attendibilità **183 €**, per VPM 212 €.
       Non è una fortuna trovata provando: la resa **è** il rendimento atteso
       per euro, quindi scegliere per resa è scegliere la giocata che rende di
       più. Scegliere per attendibilità prende le più probabili, che stanno
       sulle quote più corte — quelle con la resa peggiore (1,7 punti per gamba).
    3. ⚠️ **Chiudere la scala a 6 passi batte il lasciarla correre.** Senza
       tetto la SOFT scende da 183 a 142 €: se non si chiude mai, la scala muore
       sempre, e muore con una posta più grossa. Da 2 a 6 passi è tutto uguale
       (178-183), oltre peggiora.

    **Il risultato della SOFT** (base 10%, scelta per resa, 6 passi), da 200 €:
    `122 · 454 · 218 · 97 · 151 · 470 · 581` → **mediana 218 €**, media 299 €,
    peggiore 97 €, **mai azzerata**, punto più basso toccato 75 €. Quattro
    stagioni su sette sopra i 200. Gioca 62-67 turni su 80 e apre ~20 scale.

    **MEDIUM** mediana 177 € (3/7 in attivo) · **HARD** mediana 109 € (1/7).
    SOFT vince in ogni configurazione provata.

    ⚠️ **La fascia 1,35-1,45 — quella scelta da Mattia prima di qualsiasi test —
    è la migliore su sette provate** (mediana 218; le altre 76-196). Allargare
    verso l'alto peggiora sempre.

    ⚠️⚠️ **Trappola trovata strada facendo, da non ripetere:** guardando la
    **media** invece della mediana, la fascia 1,50-2,20 sembrava fare 1.158 € e
    la HARD 1,35-1,45 1.026 €. Erano **sei stagioni su sette in perdita più una
    scala fortunata** (7.549 € e 6.606 €). **Con sette stagioni si guarda la
    mediana**, e si apre sempre il dettaglio per stagione.


## 🔵 Lotto E — Le spin
*`SlotPage.jsx`, `SpinProvvisoriePage.jsx`, `lib/spin.js`, `rendiconto.js`.*

5. **Riempire le spin 1 e 2 in griglia.** ⚠️ **Metà fatta da sola**: l'8/10 la
   griglia è risultata **completamente vuota** (`updated_at` 7/10 16:45, le
   prove del lotto I), quindi i dati del 20/09 con `1X` e `X2` e la cella
   storpiata **non ci sono più**. Resta da riempirle, ed è un clic da "Spin
   provvisorie". `scripts/prova-spin.js` mostra prima cosa scriverebbe.
   (24 voti, tutti deliberati — Marco 14, Admin 9, Nico 1.)
   ✅ **Il problema delle date è chiuso l'8/10 con un blocco** (voce 5b).
   - ⚠️ **Resta da decidere la spin 2**, che scende sotto soglia: West Ham-QPR
     al **61,9%** e Cercle Brugge-Anderlecht al **47%** (quota 2,05) entrano
     perché votate da Admin, e stanno davanti a PSV-Heerenveen al 76,2% che non
     ha stelline. È la regola voluta — la stellina scavalca la soglia — ma è la
     prima volta che si vede l'effetto su una spin intera. Mattia valuta dopo
     questo weekend, quando quelle votate avranno risposto.

5b. [x] **Il blocco del weekend** — fatto l'8 ottobre 2026. Mattia: *"il
   problema delle settimane mi fa molta paura"*.
   - `martediChiusura()` in `lib/attendibilita.js`: in una spin entrano **solo**
     le partite fino al **martedì che chiude il weekend**, compreso. Da
     mercoledì il limite è il martedì dopo; il martedì chiude sé stesso.
   - ⚠️ **È un blocco in `candidate()`**, quindi vale per tutte le strade:
     anteprima, "compila spin", "compila per quota" (quella pescava da **tutte**
     le future e il limite non lo vedeva affatto) e la scelta a mano di una
     casella. **Nemmeno una stellina lo scavalca**: la soglia è un giudizio su
     quella partita, la data è un vincolo sulla spin intera.
   - **Via la scelta della finestra** dalle Spin provvisorie (e `finestraUtile`
     con lei): si poteva allargare a "tutte", ed era proprio da lì che i due
     weekend entravano nella stessa spin. Al suo posto una riga fissa con il
     lucchetto che dice il limite.
   - **Le votate tagliate si vedono**, in un riquadro rosso con nomi e date: un
     voto che non produce niente, in silenzio, sembra un difetto. Oggi sono
     Man City-Ipswich e Bayern-Leipzig del 17/10. In "LE VOTATE" la targhetta
     dice `⛔ oltre martedì`, in rosso.
   - **In griglia (Slot) è un avviso, non un blocco**: là la data è testo
     `gg/mm` senza anno, quindi si misura l'**ampiezza** fra la prima e
     l'ultima casella (oltre **4 giorni** → banner rosso) e si deve poter
     correggere a mano. Provato anche il salto di capodanno (30/12 → 02/01 non
     allarma).
   - **Verificato** con `scripts/prova-spin.js`: la spin 1 è passata da
     "otto partite del 10-11 più due del 17" a **un weekend solo**.
   - ⚠️ **Schermata nera subito dopo**: era rimasta una riga
     `const lunedi = lunediProssimo(0)` con l'import già tolto. `vite build`
     passava, la pagina lanciava `ReferenceError` al render. Corretta
     (1.01.01), e da lì è nato `npm run lint`. **Provato da Mattia: funziona.**


## 🔵 Lotto F — Dati e automazione
9. **Installare l'aggiornamento automatico** (`btscout/aggiornamento.plist`,
   launchd martedì e venerdì 18:30): pronto, servono due comandi. Negli ultimi
   dieci giorni l'aggiornamento è stato chiesto tre volte e due sono fallite
   per la rete.
10. **Lanciare il rendiconto ogni settimana** dopo l'aggiornamento, e annotare
    la riga.
11. **Il pulsante "Aggiorna" nell'app**: serve una Supabase Edge Function. Meno
    urgente ora che l'aggiornamento si fa in chat o da launchd.

## 🔵 Lotto M — Quando si riprenderanno i backtest
12. **`backtest.js` e `s1`-`s6` sono fermi alla vecchia fase** e marcati in testa
    al file. I quattro che usano `ps_*` (backtest, s2, s5, s6) **perdono la
    stagione in corso in silenzio**, perché Pinnacle non esiste più dalla 26/27:
    da passare a `bfe_*` o `avg_*` **prima** di rifidarsi dei numeri.
13. **Simulare il criterio sullo storico** prima di cambiarlo ancora: ogni
    modifica alle regole (soglie, over, Grado) si può provare sulle 37.910
    partite con il consenso di apertura, invece che a sensazione.

## Da decidere, non da fare
- **Le spin esistenti si migrano o si riparte puliti** (voce 8).
- **Vietare i bankroll negativi** nel database (`check (bankroll >= 0)`) o
  tenerli come segnale d'allarme.
- **Gli arrotondamenti di `calcSchedule`**: si perde il 3-4% della base. Toccarli
  sposta gli importi giocati davvero — decide Mattia, non è una pulizia.
- ~~**Ambiente di prova su Vercel**~~ — **scartato il 7/10**: `npm run dev` più
  `npm run build` prendono quasi tutto, e il preview costerebbe tre passaggi in
  più a ogni modifica. Copre solo le differenze di ambiente (la schermata nera
  di settembre), che ora non si ripetono perché le chiavi hanno un valore di
  riserva nel codice. **L'abitudine che lo sostituisce: dopo ogni push, aprire
  il sito e controllare che carichi.**

---

# ✅ Fatto di recente


## 🔵 FASE 5 — Il pulsante Aggiorna nell'app

- [x] ~~Menu ad hamburger~~ → fatto con la fase 6.
- [ ] **Voce "Aggiorna dati"**: lancia l'import dello storico e delle partite
      future dall'app, senza terminale.
- [ ] **Nodo tecnico da risolvere prima.** Gli import sono script Node che
      girano sul Mac di Mattia: un pulsante nell'app non può eseguirli. Servirà
      una **Supabase Edge Function**. Non serve più per gli account (vedi fase 9).

**Nel frattempo, due strade che funzionano già (23/09):**
1. **In chat**: basta chiedere, e l'aggiornamento parte da qui. Fatto il 22 e
   il 23 settembre.
2. **Automatico**: `btscout/aggiornamento.plist`, launchd martedì e venerdì
   alle 18:30, log in `btscout/aggiornamento.log`. **Pronto ma non installato**
   — servono due comandi e la decisione di Mattia. Se il Mac è spento all'ora
   prevista, launchd recupera alla riaccensione.

---


## Nodi da decidere

1. ~~Quali campionati aggiungere~~ — deciso: i 9 paesi che Mattia seguiva + Scozia.
2. **Con che cadenza scaricare le partite future** (fase 4): a mano martedì e
   venerdì, o schedulato. Lo script c'è; manca chi lo lancia.
3. **Quando fare la Edge Function** (fase 5): ormai serve solo all'aggiornamento
   dati — gli account passano dalle funzioni SQL (fase 9).
6. **Account (fase 9)**: chi può creare e resettare (solo superadmin o tutti
   gli admin); password solo hashate o anche in chiaro.
4. **Le spin esistenti si migrano o si riparte puliti** (fase 7).
5. **Vietare i bankroll negativi** a livello di database (`check (bankroll >= 0)`)
   o tenerli come segnale d'allarme.

---

## 🧹 Debito tecnico

- [x] ~~**Annidamento `BetterTrade/bettertrade/`**~~ — risolto il 25/09/2026:
      `bettertrade/` è diventata `app/`. Il repo si chiama BetterTrade, la
      cartella dell'app no: niente più nomi ripetuti. ⚠️ Ha richiesto di
      cambiare la *Root Directory* su Vercel.
- [ ] **README.md vuoto** (contiene solo `# BetterTrade`).
- [ ] **`btscout/CLAUDE.md` e `btscout/STATO.md`** parlano ancora di BTScout come
      progetto a sé. Da fondere quando l'archivio si sposta (fase 1).
- [ ] **`btscout/api/` + `index.html`**: una PWA di chat standalone, mai
      deployata. Se non serve, si cancella.
- [ ] **`calcSchedule` arrotonda a zero** — i `Math.floor` in `AuthContext.jsx`
      producono €0 su tutte le voci quando la base è bassa. Correggerlo cambia
      gli importi giocati: è una decisione, non una pulizia.
- [ ] **Nessun ambiente di prova su Vercel.** Ogni push va in produzione: è già
      costato una schermata nera. Un branch di anteprima costa poco.
- [ ] **History git sporca** — vecchi commit `Add files via upload` dalla UI web.

---

