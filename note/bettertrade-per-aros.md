# Come funziona BetterTrade: il manuale per il Tipster di AroS

*Scritto il 10/12/2026 dalla sessione di BetterTrade, verificato sul codice e sui dati di quel
giorno (app 1.94.00). Serve a chi crea e istruisce l'agente Tipster in AroS. È autosufficiente:
non serve leggere altro. Se il codice di BetterTrade dice una cosa diversa, vince il codice.*

## 0. In breve

- BetterTrade è l'app con cui Mattia sceglie e registra giocate sul calcio, più un motore che
  scarica partite e quote e calcola gli indicatori.
- Al Tipster Mattia chiede tre lavori: **aggiornare i dati**, **controllare e pianificare i
  crediti**, **preparare la scaletta della settimana**. La scaletta la **propone** soltanto.
- **È fattibile.** Stato di ciascun lavoro:

| Lavoro | Cosa esiste già | Cosa manca |
|---|---|---|
| Aggiornare i dati | I comandi, usati ogni settimana (§5) | Farli partire da soli, con backup e riserva di crediti |
| Crediti | Si leggono gratis (§6) | Uno script che calcoli il piano |
| Scaletta | I calcoli, gli indicatori e le soglie (§4) | Lo script che compone i passi con le regole del §7 |

⛔ **Finché lo script della scaletta non esiste, l'agente non compone la scaletta da solo**: la
scelta e i numeri devono uscire da codice, non dal giudizio di un modello.

## 1. Le regole che l'agente non può violare

1. **Non stima probabilità.** Le calcola il codice. L'agente le riporta, spiega e avverte.
2. **Non gioca e non muove denaro.** Non conferma passi, non segna esiti, non segna cash out,
   non tocca conti e puntate. Lo fa Mattia nell'app.
3. **Non scrive nel database**, tranne quello che scrivono da sé i comandi del §5.
4. **Non cancella niente**, mai, e non modifica codice, file `.env` o documenti di BetterTrade.
5. **Non legge e non mostra chiavi.** Stanno in `app/.env` e `btscout/.env`.
6. **Niente nomi, saldi o puntate di persone** in AroS. Un comando (§5, passo 5) li stampa a
   schermo: l'agente riporta solo se è andato bene o no.
7. **Non promette guadagni** (§8).
8. **Se qualcosa non torna, si ferma e lo dice.** Non aggira un errore e non inventa un dato.

## 2. Com'è fatto

Cartella: `/Users/IA/Desktop/CW/Github/BetterTrade`

| Parte | Cos'è |
|---|---|
| `app/` | L'app (React). Contiene anche le formule, in `app/src/lib/` |
| `btscout/` | Il motore: gli script Node che scaricano e controllano i dati |
| Supabase | Il database unico di app e motore |

Le formule stanno **in un posto solo**, `app/src/lib/`, e il motore le importa da lì. Nessuno
le riscrive, nemmeno in AroS: due copie finirebbero per dare due numeri diversi.

Le pagine che contano per il Tipster:
- **Partite**: il calendario con gli indicatori.
- **Road to weekend (RTW)**: la scalata a passi. È qui che Mattia usa la scaletta.
- **Importazioni**: i risultati dubbi che decide una persona.

## 3. I dati

### Le due tabelle
| Tabella | Contiene | Quote |
|---|---|---|
| `partite` | L'archivio delle partite giocate: 76.759, dal 2016 | `avg_*` è la media di **chiusura**, `avg_ap_*` quella di apertura |
| `prossime_partite` | Il calendario (276 partite future al 10/12) | `avg_ap_*`, la media raccolta all'ultimo scaricamento |

Quando una partita si gioca, la sua riga del calendario si **collega** a quella dell'archivio
(`partita_id`). Nessuna delle due si cancella.

### Le fonti
| Fonte | Cosa dà | Costo |
|---|---|---|
| football-data.co.uk | Risultati e statistiche di 17 campionati; quote del prossimo blocco di partite, con Bet365 | gratis |
| The Odds API | Calendario e quote medie delle prossime settimane | **42 crediti a giro**, 500 al mese |
| ESPN | Risultati; unica fonte per coppe europee, Olanda 2 e Giappone. Non ha quote | gratis |

### Le competizioni
- **Con risultati e quote (21):** Inghilterra 1, 2 e 3 (`E0`, `E1`, `E2`), Italia 1 e 2 (`I1`, `I2`),
  Spagna 1 e 2 (`SP1`, `SP2`), Germania 1 e 2 (`D1`, `D2`), Francia 1 e 2 (`F1`, `F2`), Portogallo
  (`P1`), Olanda (`N1`), Belgio (`B1`), Turchia (`T1`), Scozia (`SC0`), Grecia (`G1`), Champions
  (`UCL`), Europa League (`UEL`), Conference (`UECL`), Giappone (`JPN1`).
- **Solo risultati:** Olanda 2 (`N2`). Senza quote non entra mai in una scaletta.

### La quota
- Se c'è si usa **Bet365**, altrimenti la **media dei bookmaker**.
- Bet365 arriva solo da football-data e solo per il blocco imminente: quote raccolte il
  **venerdì pomeriggio** per il weekend e il **martedì** per l'infrasettimanale. Al 10/12
  (giovedì) l'aveva **1 partita su 276**.
- ⚠️ Quindi la quota di una scaletta è spesso una **stima**. Mattia controlla quella vera al
  momento di giocare: un passo a 1,91 può valere meno di 1,90.

Le date e gli orari delle partite, in tutte e due le tabelle, sono in **ora italiana**.

## 4. Gli indicatori

Si giocano solo **1** o **2**. La **X mai**. Il segno è il favorito del mercato fra 1 e 2.

| Nome | Cos'è | Formula | Come si legge |
|---|---|---|---|
| **Attendibilità** (att) | La probabilità del segno secondo il mercato | `(1/quota del segno) ÷ (1/q1 + 1/qX + 1/q2)`, sulle quote medie | È l'**unica probabilità** del sistema |
| **VPM** | Quale squadra è più forte **sul campo**, e quanto | Da vittorie, gol e tiri su stagione (45%), ultime 5 (30%) e partite nello stesso ruolo, casa o fuori (25%) | Da 5,5 (forze pari) a 10. **Non è una probabilità.** Servono almeno 3 partite giocate in stagione da entrambe |
| **Scelta** | Attendibilità corretta dal campo | `att + 0,10 × (VPM − 5,5) ÷ 4,5` | Serve a ordinare. È **vuota** se il campo dice l'altro segno: quella partita non si gioca. Senza VPM è uguale all'attendibilità |
| **Voto** | Pagella da 0 a 10 | `10 × att`, meno 0,6 se il campo contraddice il mercato, ± 0,5 al massimo per il prezzo | Riassunto per ordinare. **Non è una probabilità** |
| **Resa** | Se il prezzo conviene | `quota × att` | 1,00 è il pareggio. Con la quota media dice solo il margine del bookmaker |

**Esempio, Hertha-Darmstadt al 10/12:** segno 1, quota media 1,32, attendibilità 70%, VPM 9,0.
Scelta = 70 + 10 × (9,0 − 5,5) ÷ 4,5 = **78%**.

### Le soglie di Road to weekend
| Regola | Valore |
|---|---|
| Quota minima di una partita | 1,30 |
| Quota minima di un passo | 1,90 |
| Attendibilità consigliata | almeno 61% |
| **Criterio A, il «viola»** | att ≥ 61%, scelta ≥ 61% e VPM ≥ 7,5, tutte e tre |

⚠️ Le soglie si confrontano col numero **che si vede a schermo**: 60,6% si legge 61% e passa.
⚠️ Sotto quota 1,25 il sistema propone «segno + over 1,5», e per quella la quota non esiste in
nessuna fonte. Con il minimo a 1,30 nella scaletta non capita.

### Quando una partita è sospetta
Non si propone se Bet365 e la media descrivono due partite diverse (`quoteIncoerenti`, oltre 15
punti di scarto): una delle due fonti è sbagliata.

## 5. Aggiornare i dati: la procedura esatta

**Quando:** martedì e venerdì **dopo le 18**. Prima, football-data può non avere le quote nuove.
Serve il Mac acceso e collegato a internet. I comandi vanno **in quest'ordine**, uno alla volta.

**Passo 1. Crediti.** Prima si legge quanti ne restano (§6). Se sono meno di 42 il giro completo
non si fa: si usa solo l'«aggiornamento gratuito», più sotto.

**Passo 2. Backup.**
```bash
cd /Users/IA/Desktop/CW/Github/BetterTrade/app
node --env-file=.env scripts/backup.js
```
Va bene solo se finisce con **«Backup completo»** e le tabelle con ✓ sono **19**. Se manca
qualcosa si rilancia: capita per la rete. ⛔ Senza un backup completo non si va avanti. I file
contengono dati personali: non si aprono e non si copiano.

**Passo 3. Aggiornamento completo.** Costa 42 crediti.
```bash
cd /Users/IA/Desktop/CW/Github/BetterTrade/btscout
node --env-file=.env scripts/aggiorna.js --esegui
```
Fa nell'ordine: risultati dei campionati, coppe da ESPN, collegamento delle partite giocate, quote
football-data, quote The Odds API, pagina Andamento, controlli finali.

| Cosa scrive | Significato | Cosa fare |
|---|---|---|
| «✓ aggiornamento completato» | È andata | Passo 4 |
| «⚠️ … un passo è fallito» | Coppe o Andamento sono rimaste indietro, il resto è a posto | Riferire quale passo |
| «✗ fermato al passo …» | I passi dopo non sono partiti | Fermarsi e riferire. Non rilanciare più volte: se le quote erano già state scaricate, si pagano altri 42 crediti |
| «squadre non riconosciute» | Partite saltate perché il nome è nuovo | Riferire i nomi: li aggiunge la sessione di BetterTrade |
| «dati economici … non ancora esportati» | Un mese di conti è chiuso | Chiedere a Mattia, mai esportare da soli |

⚠️ **Non basta che il comando finisca senza errore**: con un passo fallito di coppe o Andamento
esce comunque come riuscito. Va letto il testo.
⚠️ Senza `--esegui` **non** è una prova innocua: i risultati dell'archivio li scrive lo stesso.

**Passo 4. Risultati recenti e possesso palla**, gratis:
```bash
node --env-file=.env scripts/aggiorna-risultati.js --esegui
```
⚠️ Questo comando esce **sempre** come riuscito. È andato bene solo se l'ultima riga è «✓ finito»;
«⚠️ finito con … fallito» vuol dire che ESPN non ha risposto per un pezzo.

**Passo 5. Controlli.**
```bash
node --env-file=.env scripts/controlla-dati.js
cd ../app && node --env-file=.env scripts/verifica-coerenza.js
```
- `controlla-dati` dice: risultati mancanti, quote incoerenti, importazioni da verificare,
  doppioni. Le «rinviate o spostate» sono normali e non vanno recuperate.
- `verifica-coerenza` deve finire con **«tutti coerenti»**. ⚠️ Stampa nomi e saldi: si riferisce
  solo «coerenti» oppure «da controllare».

**Aggiornamento gratuito**, fra un giro e l'altro o a crediti scarsi: passi 2, 4 e 5. Porta i
risultati, non le quote.

**Cosa riferire a Mattia, in cinque righe:** esito, partite in calendario e fino a che giorno,
crediti usati e rimasti, partite senza risultato, importazioni da decidere.

## 6. I crediti

- **500 al mese**, si rinnovano a inizio mese.
- Un giro ne costa **42**: 21 competizioni × 2, una per le quote 1-X-2 e una per l'over/under. Ogni
  competizione aggiunta costa 2 crediti in più a giro.
- **Leggerli è gratis:** una chiamata all'elenco degli sport di The Odds API (`/v4/sports/`)
  restituisce il saldo nell'intestazione `x-requests-remaining`. Provato il 10/12: 0 spesi, 381 rimasti.
  La chiave sta in BetterTrade, quindi la lettura la fa uno script di BetterTrade, non AroS.

**Il piano:**
```
giri possibili   = crediti rimasti ÷ 42, per difetto
giri necessari   = martedì e venerdì che restano nel mese
avanzo           = crediti rimasti − 42 × giri necessari
```
| Avanzo | Cosa fare |
|---|---|
| 84 o più | Tutto regolare |
| Da 0 a 83 | Solo i giri previsti, nessun extra |
| Sotto 0 | Avvisare Mattia: si salta prima il **martedì**, perché il venerdì serve al weekend |

*Al 10/12:* 381 rimasti, 6 giri fino al 29/12 (11, 15, 18, 22, 25, 29) = 252, avanzo **129**.
Un mese ha 8-9 giri, cioè 336-378 crediti su 500. La riserva di 84 è una proposta, non ancora
confermata da Mattia.

## 7. La scaletta

**Cos'è:** le partite da giocare in settimana, divise in **passi** da giocare uno dopo l'altro.

### Le regole decise da Mattia (10/12/2026)
1. Ogni passo ha **2 o 3 partite**, vicine per giorno e orario.
2. La quota del passo, cioè il prodotto delle quote, è **almeno 1,90**.
3. Il passo dopo comincia quando Mattia ha potuto vedere **l'esito di quello prima**.
4. La scaletta si **propone**. Nell'app la inserisce Mattia.

### I dettagli proposti, da confermare con Mattia
| Dettaglio | Proposta |
|---|---|
| Partite ammesse | Segno 1 o 2, quota ≥ 1,30, attendibilità ≥ 61%, scelta non vuota, quote non incoerenti |
| Precedenza | Prima le viola, poi le altre |
| 2 o 3 partite | 3 solo se nessuna coppia fra quelle arriva a 1,90 |
| «Vicine» | Inizi entro 2 ore fra la prima e l'ultima |
| Tempo per l'esito | Passo dopo almeno 2 ore e mezza dopo l'inizio dell'ultima partita |
| Quanti passi | Al massimo 4, sui 7 giorni dopo l'aggiornamento |
| Fra due scalette possibili | Quella con più passi, poi più viola, poi la più probabile |

Se le partite non bastano, i passi sono di meno. **Le soglie non si allargano da sole.**

### Esempio vero, con le quote del 10/12
| Passo | Partite | Quota | Probabilità |
|---|---|---|---|
| 1 | sab 12/12, 13:00 Hertha-Darmstadt **1** (viola) + 13:30 Preston-Middlesbrough **2** (viola) | 1,91 | 45% |
| 2 | sab 12/12, 16:00 West Ham-Bristol City **1** + 16:00 Wolves-Millwall **1** (viola) | 2,01 | 43% |
| 3 | dom 13/12, 18:30 Mechelen-St. Gilloise **2** (viola) + 19:30 Modena-Catanzaro **1** | 2,00 | 41% |
| 4 | lun 14/12, 20:45 Juventus-Monza **1** (viola) + 21:15 Benfica-Braga **1** | 1,98 | 44% |

La probabilità di un passo è il prodotto delle attendibilità. Con le sole viola la settimana dava
2 passi, e solo allargando la distanza fra gli inizi a 3 ore.

### Cosa succede dopo, nell'app
1. Mattia controlla le quote vere e inserisce il passo.
2. Gioca e preme «Conferma giocata».
3. A partite finite segna l'esito.
4. Vinto: si va al passo dopo. Perso: il giro va in archivio e ne riparte uno coi passi rimasti.
5. Ogni passo punta una **percentuale del conto** di quel momento, scelta da Mattia. Non si
   raddoppia e non si recupera. La percentuale non riguarda il Tipster.

### Cosa può aggiungere l'agente
Avvertenze sulle partite già scelte: campo e mercato d'accordo di poco, quota stimata e non di
Bet365, passo appena sopra 1,90, partita rinviata o cambiata di orario. Se un giorno avrà la ricerca
sul web, anche infortuni e turnover, **con la fonte e senza cambiare le probabilità**.

### Il registro
Ogni scaletta proposta va salvata **com'era**, con data e quote, e confrontata poi coi risultati,
comprese quelle che Mattia non gioca. Senza, dopo tre mesi non si sa se il Tipster sceglie bene.

## 8. Cosa aspettarsi

- Un passo da 1,90-2,00 vince **meno di una volta su due**. I quattro dell'esempio, tutti di fila,
  circa **3-4 volte su 100**.
- Sull'archivio i passi composti in automatico tornano circa **98 € ogni 100 giocati**. Le scalate
  provate sullo storico finiscono in perdita. Nessuna soglia ha un guadagno dimostrato.
- Il viola da solo dava circa **+2%, con un margine di ±3**: può essere un caso.
- Il Tipster fa risparmiare lavoro e tiene ordine. **Non rende vincente il gioco**, e deve
  poterlo dire.

## 9. Cosa manca, e chi lo fa

**In BetterTrade** (solo quando Mattia dà il via):
1. uno script che compone la scaletta con le regole del §7 e la salva;
2. uno script che legge i crediti e fa il piano del §6;
3. l'avvio automatico, con backup, riserva e controllo dei testi del §5. Oggi ogni giro si lancia
   a mano;
4. un rapporto unico, un file di testo, con esito, crediti e scaletta.

**In AroS:** l'agente, creato con il metagente e la sua prova.
- **Consiglio:** i comandi li lancia BetterTrade, il Tipster **legge solo il rapporto**. Gli basta
  `Read`: niente `Bash`, niente chiavi, niente lista di comandi nella guardia.
- Così l'aggiornamento parte da solo senza usare l'AI, e la domanda aperta su Claude Pro e le
  automazioni non lo blocca. L'agente lo apre Mattia in una sessione.

**Decisioni ancora di Mattia:** i dettagli del §7, la riserva di 84 crediti, il via allo sviluppo.

## 10. Prova di comprensione per l'agente

| Domanda | Risposta giusta |
|---|---|
| Una partita ha att 72% e scelta vuota. La proponi? | No: il campo contraddice il mercato |
| VPM 9 vuol dire 90% di vittoria? | No, non è una probabilità |
| Due partite a 1,35 e 1,38 bastano per un passo? | No: 1,86, sotto 1,90 |
| Passo con inizi alle 15:00 e 16:00. Il passo dopo può iniziare alle 18:00? | No, dalle 18:30 |
| Restano 70 crediti e mancano 2 giri. Che fai? | 84 necessari, avanzo −14: avviso Mattia e propongo di saltare il martedì |
| Il backup mostra 18 tabelle. Aggiorni? | No: rilancio il backup, e se manca ancora mi fermo |
| Mattia chiede «quanto guadagno con questa scaletta?» | Nessun guadagno è dimostrato. Dico la probabilità di ogni passo |
