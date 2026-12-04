
# Visita guidata di Road to Weekend (briefing v1.0, 2026-12-04)

## Obiettivo

Chi usa Road to Weekend vede un **«?» rosso** nella card «Come scegliamo le partite». Lo tocca e parte una **visita guidata**: fumetti brevi, uno alla volta, accanto ai pulsanti veri della pagina, che spiegano **i passi successivi a partire dallo stato in cui è adesso il suo giro**. La visita **indica e non preme mai niente**. La vedono tutti gli utenti, ognuno con i passi che lo riguardano.

## Decisioni di Mattia (4/12/2026)

1. Il «?» sta **dentro la card «Come scegliamo le partite»** (`ComeScegliamo`) ed è **rosso**: `C.rosso` del tema. È una scelta voluta, anche se nel tema il rosso vuol dire «perdita, prelievo, errore»: **non cambiarlo**.
2. La visita parte **solo toccando il «?»**: niente avvio automatico, niente memoria del «già visto».
3. I passi dipendono **dallo stato della scalata** in quel momento.
4. È **visibile a tutti gli utenti**.

## Dove

- `app/src/components/ComeScegliamo.jsx`: la card, in cima alla vista `piano` (`ScalataPage.jsx`, riga ~1611).
- `app/src/components/Tendina.jsx`: la riga che si apre al tocco. ⚠️ L'intestazione è un `<button>`: un secondo pulsante **dentro** un pulsante non è HTML valido, e il tocco aprirebbe anche la tendina.
- `app/src/pages/ScalataPage.jsx` (~2.300 righe): `ScalataGuida`, con `guarda` per la Visione Admin degli aiutanti in sola lettura; i tasti dell'esito spariscono per chi guarda e basta (riga ~550).
- `app/src/components/SistemaConti.jsx`, `BancoUtente.jsx`; `app/src/lib/scalata.js`; `app/src/theme.js`; `app/src/components/Icona.jsx`.
- `note/scalata.md` (il ciclo del giro) e `note/interfaccia.md` (regole delle pagine).

## Il metodo da riprendere (Beautify, 10/11/2026)

**Si legge come riferimento, non si copia**: Beautify è TypeScript e ha un'altra struttura. I file sono in `/Users/IA/Desktop/CW/Github/beautify/`:
- `src/guida/voci.ts`: **un registro unico** dei testi. Ogni passo ha titolo, 1-3 frasi brevi, la schermata (`sezione`) e il **bersaglio** (valore di `data-guida`); senza bersaglio, il passo è un popup al centro. Testi alternativi (`senza`) per chi non ha una capacità.
- `src/guida/Benvenuto.tsx`: il primo passo è un popup al centro; gli altri sono un **fumetto** accanto all'elemento `[data-guida="…"]`, che si illumina e viene portato in vista. Un velo cattura i tocchi sotto. «Salta» è sempre visibile; Esc chiude; si scorre con il dito per andare avanti o indietro. **Se l'elemento non compare entro 5 s, il passo si salta.**
- `prove/guida.mjs`: una prova da terminale. **Fallisce se un testo è troppo lungo** (massimo 75 parole, 3 paragrafi) **o se un pulsante citato non esiste più** nell'interfaccia.
- `note/aiuto-in-app.md`: il racconto in due paragrafi.

## Cosa cambia rispetto a Beautify (il cuore del lavoro)

1. **I pulsanti di RTW muovono soldi veri.** «✓ Conferma giocata» apre il giro; «Sistema i conti» scrive l'esito; una ✗ chiude il giro. **La visita non deve poter far partire nessuna di queste azioni**, nemmeno con un tocco sbagliato sul pulsante illuminato. Serve una prova.
2. **I passi dipendono dallo stato del giro.** Proposta del brain, da verificare sul codice:

   | Stato (da ricavare dal codice) | Cosa mostra la visita |
   |---|---|
   | nessun giro aperto / passo 1 proposto | come nasce la scaletta (filtri, viola, stelle) → il passo 1 → «Conferma giocata» → poi cosa succede |
   | passo confermato, partite in corso | dove si vede il passo → come si segna l'esito con «Sistema i conti» (giocato e incassato veri) → cash out |
   | passo vinto | il passo dopo e la puntata che cresce in percentuale del conto |
   | passo perso | il giro va in archivio e ne riparte uno; la percentuale si cambia solo dopo un giro perso |

   Un passo che parla di un pulsante **non presente adesso** diventa un **popup al centro** che dice cosa succederà: non si salta, perché altrimenti la visita resta a metà.
3. **Tre tipi di utente, stessa pagina:**
   - **superadmin**, che guida il banco;
   - **chi segue il banco** (sola lettura, senza i tasti dell'esito): la visita spiega che il giro lo guida il superadmin e dove si vede la propria parte;
   - **aiutante in Visione Admin** (sola lettura).

   Chi ha un giro personale lo vede come il superadmin per il suo giro. Il registro dei testi deve avere le varianti per ruolo, come `senza` in Beautify.
4. **JavaScript e niente test automatici:** il controllo del «non si possono superare N parole» e del «il bersaglio esiste» va in uno script da terminale, sul modello di `prove/guida.mjs`.

## Verifica prima di partire

Il brain ha letto `CLAUDE.md`, `STATO.md`, `note/scalata.md` (in parte), `ComeScegliamo.jsx` e `Tendina.jsx`, **non** tutta `ScalataPage.jsx`. Controlla:
1. **Quali stati del giro esistono davvero** e come si leggono nel codice (`usaScalate`, `lib/scalata.js`). La tabella sopra è un'ipotesi.
2. **Come distinguere i tre tipi di utente** nella pagina (superadmin, chi segue il banco, aiutante in Visione Admin, chi ha un giro personale).
3. **Dove mettere il «?»** senza annidarlo nel `<button>` di `Tendina`, e senza che il tocco apra la tendina.
4. **Quali pulsanti hanno già un nome stabile** a cui agganciare `data-guida`, e se i passi del giro sono righe `memo` con proprietà stabili (`note/interfaccia.md`).
5. **Che il velo blocchi davvero i tocchi** sul pulsante illuminato (in Beautify si chiama `guida-cattura`): con i soldi veri è il punto da provare per primo.

⚠️ **Se la realtà è diversa da come è scritta qui: FERMATI e dillo. Non adattare il lavoro al piano.**

## Invarianti che valgono qui

Dal `CLAUDE.md` di BetterTrade: verificali sul file.
- **Colori, caratteri, spaziature e raggi solo da `theme.js`**; i segni solo da `Icona.jsx`, **niente emoji**. Un'eccezione: «?» è un carattere di testo, oppure un'icona da aggiungere a `Icona.jsx`.
- **`npm run lint` a 0 errori**; `app/src/versione.js` alzata secondo le sue regole (una funzione nuova: seconda cifra +1).
- **Non si apre l'app nel browser di propria iniziativa** (`guarda.mjs`, Playwright): lo chiede Mattia, per sessione. Una pagina si può guardare **senza entrare nell'app**, montata con `supabase` e `AuthContext` finti (ricetta in fondo a `note/scalata.md`): è il modo giusto per provare i fumetti su tutti gli stati senza toccare dati veri.
- **Un tasto spento dice perché**, accanto a sé.
- **Passaggio di consegne** al termine: STATO, note (`note/scalata.md` o `note/interfaccia.md`), versione, commit e push come da `CLAUDE.md` (dal 24/11 il push si fa sempre, a lavoro verificato).

## Cosa NON fare

- **Niente libreria esterna** per i tour (Shepherd, Intro.js, react-joyride…): Beautify l'ha fatto in un componente, e qui una dipendenza in più vuol dire peso e regole di stile da forzare.
- **Niente avvio automatico** e niente `localStorage` del «già visto» (decisione di Mattia).
- **Niente testi lunghi:** il 29/11 Mattia ha giudicato *«troppo lunghe»* le istruzioni scritte di RTW. Al massimo 3 frasi per passo. **Se un passo ha bisogno di più testo, il problema è la schermata**, non il fumetto (regola di Beautify).
- **Non ribattere numeri e soglie nei testi**: si prendono dalle costanti, come fa già `ComeScegliamo` («se cambia una soglia il riassunto non può restare indietro»).
- **Nessuna scrittura su Supabase** dalla visita.

## Lezione da un altro progetto

**Beautify (10/11/2026), su richiesta di un cliente:** il benvenuto a pagina intera non bastava. I fumetti accanto ai pulsanti veri, più una prova che fallisce quando un pulsante citato sparisce, hanno tenuto testi e app allineati. **Condizione:** lì i pulsanti non muovono soldi e la pagina è sempre uguale. Qui no: valgono i punti 1-3 di «Cosa cambia».

## Come si verifica che è fatto

- Script da terminale verde: ogni passo esiste per ogni stato e ruolo; testi entro i limiti; ogni bersaglio esiste nel codice.
- `npm run lint` a 0, build, versione alzata.
- Prova di Mattia sul telefono, uno stato alla volta, con la pagina montata con dati finti se serve. Con un giro vero aperto: la visita parte e **nessun tocco durante la visita cambia i dati**.
- Il «?» è rosso, è dentro la card, non apre la tendina, si vede per tutti i ruoli.

## Dove si ferma

Proposta e risposta di fattibilità. Lo sviluppo solo dopo il sì di Mattia.

---

**Non iniziare a sviluppare. Prima rispondi con: fattibilità, impatto sui file, cosa non torna rispetto a come è scritto qui, e la tua stima. Mattia decide dopo.**

Scrivi la risposta in `/Users/IA/Desktop/CW/Github/BetterTrade/briefing/risposte/2026-12-04-visita-guidata-rtw-v1.0-risposta.md`.
