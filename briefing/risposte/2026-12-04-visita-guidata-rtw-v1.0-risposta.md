# Risposta · Visita guidata di Road to Weekend (v1.0, 2026-12-04)

**In breve: fattibile, senza librerie, in una sessione lunga.** Due cose del
briefing non corrispondono al codice (punti 1 e 2 di «Cosa non torna»), e una
delle due è un difetto mio del 30/11 da sistemare comunque.

## Verifica prima di partire

### 1. Gli stati del giro, come sono davvero

La tabella del brain ha quattro stati; nel codice gli stati **stabili** sono
quattro, ma non gli stessi. «Passo perso» non è uno stato in cui la pagina si
ferma: `chiudi_giro_perso` manda subito il giro in archivio e ne apre uno
nuovo, quindi chi apre la pagina dopo un perso vede già lo stato B.

| | Stato (dal codice, `ScalataGuida`) | Come si riconosce | Il pulsante vero |
|---|---|---|---|
| A | **nessun giro aperto** | `!reg.aperta` | «✓ Conferma giocata» sul passo 1 (`ConfermaGiocata`), che apre il giro |
| B | **giro aperto, passo da confermare** | `reg.aperta`, il passo `frontiera` non confermato | «✓ Conferma giocata» o «Salta» (partita cominciata, 12 ore) |
| C | **passo confermato, esito da segnare** | `esito === 'aperto' && confermato_il` | ✓ / ✗ (`TastiEsito`), poi il pop-up «Sistema i conti» |
| D | **piano finito, tutto vinto** | `aperta && frontiera >= totali` | «↻ Reset partite» |

In più due situazioni che cambiano il testo: **conto sotto 1 €** (serve una
ricarica dalla cassa) e **«Chiudi giro»**, che chiede già due tocchi. Il «perso»
diventa un fumetto al centro dentro A e B.

### 2. I tipi di utente

Lo smistamento sta in `ScalataPage()` (riga ~1027):
- **superadmin** e **chi ha un giro personale** → `ScalataGuida` con i tasti;
- **aiutante in Visione Admin** → `ScalataGuida guarda={idSuper}`, `solaLettura`: nessun tasto;
- **chi segue il banco** (`copia_banco`) → **`BancoUtente`**, un componente
  **diverso** (182 righe): piano e archivio in sola lettura, più il trasferimento
  da e verso la cassa.

### 3. Dove va il «?»

`Tendina` va toccata: oggi l'intestazione intera è un `<button>`. Si aggiunge
una proprietà `azione` che mette il «?» **accanto** al pulsante, nella stessa
riga, come fratello e non come figlio. Il tocco sul «?» non apre la tendina.
`Tendina` è usata anche altrove in `ScalataPage`: senza `azione` resta com'è.

### 4. Gli agganci `data-guida`

Nessun pulsante li ha oggi. Si aggiungono a mano su una decina di elementi:
filtri, interruttore PIANO/ARCHIVIO, card del passo `frontiera`,
`ConfermaGiocata`, `TastiEsito`, percentuale, «Reset partite», «Chiudi giro», e
in `BancoUtente` piano, archivio e trasferimento. Le card dei passi sono
componenti con proprietà già stabili: un attributo fisso non rompe `memo`.

### 5. Il velo

In Beautify c'è `guida-cattura`, un livello sopra la pagina. Qui il velo deve
coprire **anche il pulsante illuminato**: si illumina disegnando un bordo sopra,
non bucando il velo. È la prima cosa da provare, con la pagina montata con dati
finti: tocco sul pulsante illuminato → nessuna funzione chiamata.

## Cosa non torna

1. ⚠️ **Chi segue il banco oggi non vede «Come scegliamo le partite»**, quindi
   non vedrebbe nemmeno il «?». La card sta solo in `ScalataGuida`, e chi
   segue passa da `BancoUtente`. Il 30/11 Mattia aveva chiesto «lo vedono
   tutti»: è un difetto mio, si sistema mettendo la card anche in
   `BancoUtente` (una riga), con o senza la visita.
2. **«Passo perso» non è uno stato da cui partire** (vedi sopra): la visita
   lo racconta, non lo mostra.
3. **L'aiutante in Visione Admin non ha pulsanti**: la sua visita indica le
   cose da guardare (passo, conti, archivio) e dice che i tasti li ha il
   superadmin.
4. Il file del briefing non ha l'intestazione con `stato: consegnato`.
   Nessun problema: è l'unico del 4/12.

## Impatto sui file

| File | Cosa |
|---|---|
| `app/src/lib/guidaRtw.js` (nuovo) | il registro dei testi: per stato e per ruolo, numeri dalle costanti |
| `app/src/components/GuidaRtw.jsx` (nuovo) | velo, fumetto, avanti/indietro, Salta, Esc, salto del bersaglio assente dopo 5 s |
| `app/src/components/Tendina.jsx` | la proprietà `azione` |
| `app/src/components/ComeScegliamo.jsx` | il «?» rosso, lo stato e il ruolo da passare alla visita |
| `app/src/pages/ScalataPage.jsx` | gli attributi `data-guida`, e lo stato del giro passato a `ComeScegliamo` |
| `app/src/components/BancoUtente.jsx` | `ComeScegliamo` (difetto del 30/11) e i suoi `data-guida` |
| `app/scripts/prova-guida.mjs` (nuovo) | ogni stato×ruolo ha i suoi passi, testi entro 3 frasi e 75 parole, ogni bersaglio esiste nel codice |
| `app/src/versione.js` | 1.94.00 |
| `note/scalata.md`, `STATO.md` | la regola e il perché |

Nessuna migrazione e nessuna scrittura su Supabase.

## Stima

Una sessione lunga: circa mezza giornata di lavoro, compresa la prova del velo
e la pagina montata con dati finti in tutti gli stati. Il grosso è scrivere
testi brevi per 4 stati × 4 ruoli, non il codice.

## Domande per Mattia

1. Posso mettere subito «Come scegliamo le partite» anche per chi segue il banco?
2. Va bene la tabella degli stati A-D al posto di quella del brain?

## Esito (4/12/2026, `1.94.00`)

Mattia ha detto sì a tutte e due le domande. Fatto come descritto sopra, con due differenze:
- un solo testo per «gioca» (superadmin e giro personale), quindi 3 ruoli e non 4;
- il bersaglio assente diventa un fumetto al centro dopo 1,5 s, non 5.

Verificato: `prova-guida.mjs` verde (3 ruoli × 4 stati, 50 fumetti); lint 0 errori; build.
Su una pagina finta a 375 e 320 px: sotto il dito, sul pulsante illuminato, c'è il velo;
`#root` inerte; tocco, mouse e Tab non premono il pulsante; Esc chiude; a visita chiusa il
pulsante risponde; bersaglio assente → fumetto al centro. **Provata da Mattia sul telefono il
4/12: funziona.**
