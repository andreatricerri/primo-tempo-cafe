# Primo Tempo Café — sito dimostrativo

Sito statico multipagina per un **bar sportivo fittizio** con caffetteria, aperitivi, panini e piadine personalizzabili, hamburger, pizze farcite e solo patatine come contorno. Progetto portfolio: menu, prezzi, allergeni, orari, eventi e palinsesto sportivo sono **dimostrativi**. Nessun ordine, prenotazione, email o messaggio viene inviato.

HTML5, CSS custom (Grid/Flexbox) e JavaScript vanilla. Nessun framework, nessuna build, nessun backend.

## Avvio

- **Più semplice:** apri `index.html` con un doppio clic. Funziona anche da `file://` perché i dati stanno in `js/data.js` (nessun `fetch`).
- **Consigliato** (comportamento identico alla pubblicazione):
  ```bash
  cd primo-tempo-cafe
  python3 -m http.server 8000
  # poi apri http://localhost:8000
  ```
- **Limiti di `file://`:** alcuni browser (es. Safari) possono isolare il `localStorage` per ogni file. In quel caso “Il mio menù” può non conservarsi passando da una pagina all'altra. Con un server locale o online funziona normalmente. Se il `localStorage` non è disponibile, il sito usa la memoria della pagina e non va in errore.

## Struttura

```
index.html          Home
menu.html           Menu interattivo (categorie, ricerca, filtri, dettaglio in modale)
personalizza.html   Configuratore panino/piadina (anche partendo da una ricetta)
sport.html          Palinsesto demo con filtri e dettaglio incontro
eventi.html         Serata partita, quiz cinema, aperitivo sport, serata finale
locale.html         Galleria, orari bar/colazione/cucina/aperitivo, dove siamo
prenota.html        Richiesta tavolo dimostrativa (precompilabile da partita o evento)
faq.html            Domande frequenti
contatti.html       Recapiti demo e modulo di prova
privacy.html        Come funziona la demo rispetto ai dati
css/base.css        Variabili (colori, spaziature, raggi, ombre), reset, tipografia
css/components.css  Header, drawer, pulsanti, card, modali, pannello, form, footer
css/pages.css       Stili specifici delle pagine
js/data.js          SITE_DATA: tutti i contenuti modificabili
js/art.js           Illustrazioni SVG generate dagli ingredienti
js/main.js          Funzioni comuni (navigazione, modali, riepilogo, card, utilità)
js/home.js · menu.js · personalizza.js · sport.js · eventi.js · locale.js · faq.js · forms.js
assets/images/      Illustrazioni SVG locali e favicon
```

Ordine degli script (tutti `defer`): `data.js` → `art.js` → `main.js` → script della pagina.

## Parametri URL gestiti

| URL | Effetto |
|---|---|
| `menu.html?cat=pizze` | apre una categoria (valori non validi → menu completo + avviso) |
| `menu.html?q=brie&f=vegetariano` | ricerca e filtri (`vegetariano`, `vegano`, `piccante`, `alcolico`, `analcolico`) |
| `menu.html?piatto=rocky` | apre il dettaglio (ID inesistente → avviso) |
| `personalizza.html?ricetta=vacanze-romane` | parte da una ricetta pronta |
| `sport.html?periodo=futuri&sport=tennis&comp=tennis-tour` | filtri del palinsesto |
| `sport.html?evento=m05` | apre il dettaglio di un incontro |
| `prenota.html?match=m05` / `prenota.html?evento=quiz-cinema` | prenotazione precompilata |

## Modificare i contenuti

Tutto è in **`js/data.js`** (`window.SITE_DATA`):

- **Prezzi:** sempre in **centesimi** (`700` = 7,00 €). Formattazione automatica in euro italiano.
- **Ingredienti** (`ingredients`): nome, gruppo, `diet` (`vegan` / `veg` / `animal`), `spicy`, `allergens`. I filtri vegetariano, vegano e piccante e gli allergeni delle ricette vengono **calcolati dagli ingredienti**: cambiando un ingrediente si aggiornano filtri, allergeni e illustrazione.
- **Prodotti** (`products`): categoria, base, ingredienti, varianti, salse extra, disponibilità demo.
- **Configuratore** (`configurator.steps`): listino personalizzazione e limiti (1 base, max 2 farciture, 2 formaggi, 4 verdure, 2 salse).
- **Orari** (`hours`): bar, colazione, cucina e aperitivo per ogni giorno (`null` = chiuso).
- **Sport** (`sport.events`): squadre fittizie, `dayOffset` rispetto a `sport.anchor`, orario, durata, broadcaster indicativo. `anchor: "today"` mantiene la demo sempre attuale; per fissare le date usa per esempio `"2026-11-19"`.
- **Eventi, FAQ, informazioni locale:** `events`, `faq`, `info`.
- **WhatsApp e social:** `info.whatsappUrl` e `info.social` sono il punto di configurazione futura. Oggi i pulsanti aprono un avviso demo; per attivarli servono link autorizzati e una piccola modifica a `demoNotice()` in `main.js`.

## Colori e font

Le variabili sono in cima a `css/base.css`: crema `#F7F3EC`, card `#FFFFFF`, sezioni `#EEE7DC`, testo `#2D3430` / `#5D665F`, verde bosco `#274C40` (hover `#1D392F`), ambra `#BA8B4A`, superfici scure `#202E28` (solo footer e sport), bordeaux `#7A3D3D` per le partite. Per il testo piccolo in ambra si usa `--c-amber-text` (`#8A6330`), più scuro, così il contrasto su sfondo chiaro resta sufficiente.

Font: **Manrope** (titoli) e **Inter** (testo) da Google Fonts con `display=swap`. Se Google Fonts non risponde, si usano i font di sistema. Per evitare ogni richiesta esterna, scarica i file `.woff2`, mettili in `assets/fonts/`, dichiarali con `@font-face` in `base.css` e togli i `<link>` a Google Fonts dalle pagine.

## Foto da sostituire

Nel progetto **non ci sono foto reali**: non è stato possibile scaricare immagini con licenza verificabile. Al loro posto ci sono **illustrazioni SVG locali**:

- **Piatti e bevande:** disegnati da `js/art.js` in base agli ingredienti, quindi sempre coerenti con la ricetta. Per usare una foto aggiungi in `data.js`:
  ```js
  var photos = { "la-vita-e-bella": "assets/images/menu/la-vita-e-bella.jpg" };
  ```
  Formato consigliato 4:3, almeno 1200×900, JPG/WebP di circa 150 KB. La foto deve mostrare gli stessi ingredienti principali della ricetta.
- **Ambiente** (percorsi in `SITE_DATA.images` e nelle pagine):

| File attuale | Foto reale consigliata |
|---|---|
| `hero-locale.svg` | ambiente caldo con bancone e un panino o hamburger in primo piano |
| `locale-sala.svg` | sala con tavoli |
| `locale-bancone.svg` | bancone e macchina del caffè, cornetti |
| `locale-schermi.svg` | parete schermi (spenti o con immagini generiche, senza loghi di broadcaster) |
| `locale-dehors.svg` | dehors serale |
| `evento-partita.svg`, `evento-quiz.svg`, `evento-aperitivo.svg`, `evento-finale.svg` | foto degli eventi |
| `mappa-demo.svg` | mappa reale (embed solo dopo verifica di privacy e cookie) |

Foto prioritarie per il menu: un panino, una piadina, un hamburger, una pizza, le patatine, un espresso o cappuccino, uno spritz. Non usare locandine o immagini dei film per illustrare i panini e non attribuire identità fittizie a persone riconoscibili.

## Scelte su contenuti e conformità

- I nomi dei panini richiamano titoli di film solo come gioco testuale: niente citazioni, personaggi, loghi o poster. Non è stata verificata la loro disponibilità commerciale come nomi di prodotto.
- DAZN e Sky compaiono solo come **etichette testuali** informative, senza loghi né affiliazioni. Sul sito non ci sono streaming, player o link a dirette.
- Nessun “senza glutine”, nessuna certificazione su allergeni o contaminazioni: c'è sempre l'invito a verificare con il personale. La piadina classica contiene strutto; per questo esiste la base senza ingredienti animali.
- Gli alcolici sono indicati come tali, con invito al consumo responsabile e indicazione “solo maggiorenni”. Non c'è un age gate scenografico.
- Niente analytics, pixel o cookie. Nel browser si salvano solo ID, varianti, scelte e quantità di “Il mio menù”; il nome facoltativo di una composizione non viene salvato.

## Test eseguiti

Eseguiti in questo ambiente con **Chrome headless (Playwright)**:

- Tutte le 10 pagine a **320, 375, 390, 430, 768, 820, 1024, 1280, 1440 px**: nessuno scroll orizzontale, nessun errore JavaScript in console.
- Smartphone in orizzontale (844×390) per le modali.
- Flussi provati: categorie, ricerca, filtri combinati e azzeramento, stato vuoto, parametri URL validi e non validi; dettaglio prodotto con varianti, salse e quantità; aggiunta al riepilogo, righe distinte, totali in centesimi, riepilogo demo; configuratore da ricetta, limiti, riepilogo e nome facoltativo; filtri sport, eventi conclusi, dettaglio, prenotazione precompilata, errori di validazione e conferma; drawer mobile con Escape e focus; sottomenu da tastiera; accordion FAQ; galleria con frecce; avvisi WhatsApp e social; funzionamento da `file://`.

**Da verificare ancora** su dispositivi e browser reali (non eseguito qui): Safari iOS/iPadOS (tastiera virtuale, `100dvh`, safe area), Chrome Android, Firefox, Edge, Safari desktop, lettori di schermo (VoiceOver, TalkBack, NVDA) e il caricamento reale di Google Fonts.

## Checklist di pubblicazione

1. Sostituisci le illustrazioni con foto reali con licenza (vedi tabella) e aggiorna gli `alt`.
2. Inserisci dati reali in `SITE_DATA.info` e `hours` solo con l'approvazione del locale.
3. Verifica nomi dei prodotti, prezzi e allergeni con il locale; aggiorna testi e avvisi demo.
4. Togli o adatta le diciture “demo” solo quando moduli e prenotazioni saranno collegati a un servizio reale e conforme.
5. Fai redigere privacy (ed eventuale cookie policy) da un professionista prima di attivare servizi esterni.
6. Ospita i font in locale, se vuoi zero richieste esterne.
7. Prova il sito su iPhone, Android e tablet reali, in verticale e in orizzontale.
8. Pubblica la cartella così com'è (GitHub Pages, Netlify, Vercel): non serve nessuna build.
