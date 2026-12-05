/* =========================================================================
   Primo Tempo Café — SITE_DATA
   Tutti i contenuti modificabili del sito: menu, prezzi (in centesimi),
   ingredienti, allergeni, orari, eventi, palinsesto sport demo, immagini.
   Menu, prezzi, allergeni e palinsesto sono DIMOSTRATIVI.
   ========================================================================= */
(function () {
  "use strict";

  /* ---------------------------------------------------------------------
     INGREDIENTI
     diet: "vegan" = nessun ingrediente animale
           "veg"   = vegetariano (latte/uova ammessi)
           "animal"= carne, pesce o grassi animali
     art: istruzioni per l'illustrazione generata (js/art.js)
     --------------------------------------------------------------------- */
  var ingredients = {
    /* Basi configuratore + basi ricette */
    "panino-classico": { name: "Panino classico", group: "base", diet: "vegan", allergens: ["glutine"], traces: ["sesamo"],
      dough: "Farina di grano tenero tipo 0, acqua, lievito, sale, olio extravergine d'oliva", art: { bread: "bun" } },
    "panino-integrale": { name: "Panino integrale", group: "base", diet: "vegan", allergens: ["glutine", "sesamo"], traces: [],
      dough: "Farina integrale di grano tenero, farina tipo 0, acqua, lievito, sale, semi di sesamo", art: { bread: "bun-integrale" } },
    "piadina-classica": { name: "Piadina classica", group: "base", diet: "animal", allergens: ["glutine"], traces: [],
      dough: "Farina di grano tenero, strutto, acqua, sale, bicarbonato (impasto tradizionale con grasso animale)", art: { bread: "piadina" } },
    "piadina-vegana": { name: "Piadina senza ingredienti animali", group: "base", diet: "vegan", allergens: ["glutine"], traces: [],
      dough: "Farina di grano tenero, olio extravergine d'oliva, acqua, sale, bicarbonato", art: { bread: "piadina" } },
    "pane-burger": { name: "Pane burger al latte", group: "altro", diet: "veg", allergens: ["glutine", "latte", "uova", "sesamo"], traces: [],
      dough: "Farina di grano tenero, latte, burro, uova, lievito, zucchero, sale, semi di sesamo", art: { bread: "burger" } },
    "pane-burger-vegano": { name: "Pane burger senza ingredienti animali", group: "altro", diet: "vegan", allergens: ["glutine", "sesamo"], traces: [],
      dough: "Farina di grano tenero, acqua, olio di semi, lievito, sale, semi di sesamo", art: { bread: "burger" } },
    "impasto-pizza": { name: "Impasto pizza", group: "altro", diet: "vegan", allergens: ["glutine"], traces: [],
      dough: "Farina di grano tenero, acqua, lievito, sale, olio extravergine d'oliva", art: {} },

    /* Farciture principali */
    "cotto":   { name: "Prosciutto cotto", group: "farcitura", diet: "animal", allergens: [], art: { shape: "slice", color: "#E9A3A0", pizza: "slice" } },
    "crudo":   { name: "Prosciutto crudo", group: "farcitura", diet: "animal", allergens: [], art: { shape: "slice", color: "#C9605F", pizza: "slice" } },
    "speck":   { name: "Speck", group: "farcitura", diet: "animal", allergens: [], art: { shape: "slice", color: "#9C4A45", pizza: "slice" } },
    "salame":  { name: "Salame piccante", group: "farcitura", diet: "animal", spicy: true, allergens: [], art: { shape: "salami", color: "#B23B36", pizza: "salami" } },
    "tacchino":{ name: "Tacchino arrosto", group: "farcitura", diet: "animal", allergens: [], art: { shape: "slice", color: "#E8C9A8" } },
    "pollo":   { name: "Pollo grigliato", group: "farcitura", diet: "animal", allergens: [], art: { shape: "grill", color: "#D9A56A" } },
    "tonno":   { name: "Tonno", group: "farcitura", diet: "animal", allergens: ["pesce"], art: { shape: "flakes", color: "#C8A27C", pizza: "flakes" } },
    "hummus":  { name: "Hummus di ceci", group: "farcitura", diet: "vegan", allergens: ["sesamo"], art: { shape: "spread", color: "#D8BE8E" } },

    /* Formaggi */
    "toma":        { name: "Toma", group: "formaggio", diet: "veg", allergens: ["latte"], art: { shape: "cheese", color: "#F1D58A" } },
    "brie":        { name: "Brie", group: "formaggio", diet: "veg", allergens: ["latte"], art: { shape: "cheese", color: "#F6EBCB", pizza: "cheese" } },
    "mozzarella":  { name: "Mozzarella", group: "formaggio", diet: "veg", allergens: ["latte"], art: { shape: "cheese", color: "#FBF7EE", pizza: "mozzarella" } },
    "cheddar":     { name: "Cheddar", group: "formaggio", diet: "veg", allergens: ["latte"], art: { shape: "cheese", color: "#F0A93B" } },
    "provola":     { name: "Provola", group: "formaggio", diet: "veg", allergens: ["latte"], art: { shape: "cheese", color: "#E9C77E" } },
    "squacquerone":{ name: "Squacquerone", group: "formaggio", diet: "veg", allergens: ["latte"], art: { shape: "spread", color: "#FAF6EC" } },
    "robiola":     { name: "Robiola", group: "formaggio", diet: "veg", allergens: ["latte"], art: { shape: "spread", color: "#F7F1E3" } },

    /* Verdure */
    "insalata":      { name: "Insalata", group: "verdura", diet: "vegan", allergens: [], art: { shape: "leaf", color: "#7DB35A" } },
    "pomodoro":      { name: "Pomodoro", group: "verdura", diet: "vegan", allergens: [], art: { shape: "rounds", color: "#D9463B", inner: "#F07A62" } },
    "rucola":        { name: "Rucola", group: "verdura", diet: "vegan", allergens: [], art: { shape: "leaf", color: "#3F7A3A", jagged: true, pizza: "leaf" } },
    "cetriolini":    { name: "Cetriolini", group: "verdura", diet: "vegan", allergens: ["solfiti"], art: { shape: "rounds", color: "#6E8B3D", inner: "#B9C97A" } },
    "zucchine":      { name: "Zucchine grigliate", group: "verdura", diet: "vegan", allergens: [], art: { shape: "rounds", color: "#4F7D3A", inner: "#C9D9A0", pizza: "round" } },
    "melanzane":     { name: "Melanzane grigliate", group: "verdura", diet: "vegan", allergens: [], art: { shape: "rounds", color: "#5B3A5E", inner: "#D9C49A", pizza: "round" } },
    "funghi":        { name: "Funghi", group: "verdura", diet: "vegan", allergens: [], art: { shape: "rounds", color: "#A9825A", inner: "#E3CDA8", pizza: "mushroom" } },
    "pomodori-secchi":{ name: "Pomodori secchi", group: "verdura", diet: "vegan", allergens: ["solfiti"], art: { shape: "rounds", color: "#9E2F25", inner: "#C4513C" } },
    "cipolla":       { name: "Cipolla", group: "verdura", diet: "vegan", allergens: [], art: { shape: "rings", color: "#C98BB0", pizza: "ring" } },
    "jalapenos":     { name: "Jalapeños", group: "verdura", diet: "vegan", spicy: true, allergens: [], art: { shape: "rounds", color: "#3E8E3A", inner: "#A6CF6B" } },
    "peperoni":      { name: "Peperoni", group: "verdura", diet: "vegan", allergens: [], art: { shape: "rounds", color: "#E2A531", inner: "#D9483B", pizza: "strip" } },

    /* Salse */
    "maionese": { name: "Maionese", group: "salsa", diet: "veg", allergens: ["uova", "senape"], art: { shape: "sauce", color: "#F6EBC2" } },
    "ketchup":  { name: "Ketchup", group: "salsa", diet: "vegan", allergens: [], art: { shape: "sauce", color: "#C8312A" } },
    "barbecue": { name: "Salsa barbecue", group: "salsa", diet: "vegan", allergens: ["senape"], art: { shape: "sauce", color: "#6B2E1E" } },
    "piccante": { name: "Salsa piccante", group: "salsa", diet: "vegan", spicy: true, allergens: [], art: { shape: "sauce", color: "#D9541E" } },
    "yogurt":   { name: "Salsa yogurt", group: "salsa", diet: "veg", allergens: ["latte"], art: { shape: "sauce", color: "#FBFAF4" } },
    "olio":     { name: "Olio extravergine", group: "salsa", diet: "vegan", allergens: [], art: { shape: "sauce", color: "#C9B23A" } },

    /* Ingredienti non personalizzabili (solo ricette) */
    "basilico":     { name: "Basilico", group: "altro", diet: "vegan", allergens: [], art: { shape: "leaf", color: "#2F7D3B", pizza: "basil" } },
    "manzo":        { name: "Hamburger di manzo 150 g", group: "altro", diet: "animal", allergens: [], art: { shape: "patty", color: "#6A3B26" } },
    "bacon":        { name: "Bacon", group: "altro", diet: "animal", allergens: [], art: { shape: "slice", color: "#B5524A" } },
    "burger-ceci":  { name: "Burger vegetale di ceci", group: "altro", diet: "vegan", allergens: ["glutine"], art: { shape: "patty", color: "#B98A45" } },
    "cipolla-grigliata": { name: "Cipolla grigliata", group: "altro", diet: "vegan", allergens: [], art: { shape: "rings", color: "#9A6A4E" } },
    "sugo":         { name: "Pomodoro", group: "altro", diet: "vegan", allergens: [], art: {} }
  };

  /* ---------------------------------------------------------------------
     CONFIGURATORE: listino personalizzazione (centesimi) e limiti
     --------------------------------------------------------------------- */
  var configurator = {
    steps: [
      { id: "base",      title: "Base",               hint: "Scegli il pane o la piadina.", min: 1, max: 1,
        options: [ ["panino-classico", 300], ["panino-integrale", 350], ["piadina-classica", 300], ["piadina-vegana", 350] ] },
      { id: "farcitura", title: "Farcitura",          hint: "Facoltativa: fino a 2 farciture principali.", min: 0, max: 2,
        options: [ ["cotto", 150], ["crudo", 200], ["speck", 200], ["salame", 180], ["tacchino", 180], ["pollo", 250], ["tonno", 200], ["hummus", 150] ] },
      { id: "formaggio", title: "Formaggi",           hint: "Fino a 2 formaggi.", min: 0, max: 2,
        options: [ ["toma", 100], ["brie", 120], ["mozzarella", 100], ["cheddar", 100], ["provola", 100], ["squacquerone", 120], ["robiola", 120] ] },
      { id: "verdura",   title: "Verdure",            hint: "Fino a 4 verdure.", min: 0, max: 4,
        options: [ ["insalata", 30], ["pomodoro", 50], ["rucola", 40], ["cetriolini", 40], ["zucchine", 80], ["melanzane", 80], ["funghi", 70], ["pomodori-secchi", 80], ["cipolla", 40], ["jalapenos", 50], ["peperoni", 80] ] },
      { id: "salsa",     title: "Salse",              hint: "Fino a 2 salse.", min: 0, max: 2,
        options: [ ["maionese", 30], ["ketchup", 30], ["barbecue", 40], ["piccante", 40], ["yogurt", 40], ["olio", 20] ] }
    ]
  };

  /* ---------------------------------------------------------------------
     CATEGORIE MENU
     service: chiave in hours per indicare quando è servita
     --------------------------------------------------------------------- */
  var categories = [
    { id: "panini",      label: "Panini",          service: "cucina",    filters: ["vegetariano", "vegano", "piccante"] },
    { id: "piadine",     label: "Piadine",         service: "cucina",    filters: ["vegetariano", "vegano", "piccante"] },
    { id: "hamburger",   label: "Hamburger",       service: "cucina",    filters: ["vegetariano", "vegano", "piccante"], note: "Patatine non incluse: aggiungile dalla sezione Patatine." },
    { id: "pizze",       label: "Pizze",           service: "cucina",    filters: ["vegetariano", "vegano", "piccante"] },
    { id: "patatine",    label: "Patatine",        service: "cucina",    filters: ["vegetariano", "vegano"], note: "L'unico contorno della casa: patatine fritte classiche. Salse extra a parte." },
    { id: "caffetteria", label: "Caffetteria",     service: "bar",       filters: ["vegetariano", "vegano"], note: "Cornetti disponibili nella fascia colazione." },
    { id: "bibite",      label: "Bibite",          service: "bar",       filters: [] },
    { id: "drink",       label: "Birre e drink",   service: "bar",       filters: ["alcolico", "analcolico"], note: "Bevande alcoliche servite solo a maggiorenni. Bevi responsabilmente." }
  ];

  /* ---------------------------------------------------------------------
     PRODOTTI (prezzi in centesimi)
     ingredients: id da `ingredients` → allergeni e filtri calcolati
     availability: "disponibile" | "limitata" (indicazione demo)
     --------------------------------------------------------------------- */
  var products = [
    /* PANINI PRONTI */
    { id: "la-vita-e-bella", cat: "panini", name: "La vita è bella", base: "panino-classico", ingredients: ["cotto", "toma", "pomodoro", "insalata"], price: 700, featured: true,
      desc: "Il classico che mette d'accordo tutti: cotto morbido, toma che si scioglie appena e verdure fresche." },
    { id: "il-grande-lebowski", cat: "panini", name: "Il grande Lebowski", base: "panino-classico", ingredients: ["speck", "brie", "rucola", "maionese"], price: 780,
      desc: "Speck affumicato e brie cremoso, con rucola e un velo di maionese. Rilassato, ma deciso." },
    { id: "mediterraneo", cat: "panini", name: "Mediterraneo", base: "panino-classico", ingredients: ["mozzarella", "pomodoro", "basilico", "olio"], price: 680,
      desc: "Mozzarella, pomodoro e basilico con un filo d'olio. Semplice come deve essere." },
    { id: "rocky", cat: "panini", name: "Rocky", base: "panino-classico", ingredients: ["pollo", "cheddar", "insalata", "pomodoro", "barbecue"], price: 850, featured: true,
      desc: "Pollo grigliato, cheddar e salsa barbecue: il panino da secondo tempo." },
    { id: "pulp-fiction", cat: "panini", name: "Pulp Fiction", base: "panino-classico", ingredients: ["salame", "provola", "cetriolini", "piccante"], price: 800,
      desc: "Salame piccante e provola, cetriolini croccanti e salsa piccante per chi ama osare." },
    { id: "notting-hill", cat: "panini", name: "Notting Hill", base: "panino-classico", ingredients: ["tacchino", "robiola", "zucchine", "insalata"], price: 780,
      desc: "Tacchino arrosto, robiola fresca e zucchine grigliate. Leggero nel gusto, pieno nel morso." },
    { id: "amelie", cat: "panini", name: "Il favoloso mondo di Amélie", base: "panino-classico", ingredients: ["brie", "melanzane", "pomodori-secchi", "rucola"], price: 750,
      desc: "Brie, melanzane grigliate e pomodori secchi: il vegetariano che non fa rimpiangere nulla." },
    { id: "ritorno-al-futuro", cat: "panini", name: "Ritorno al futuro", base: "panino-classico", ingredients: ["crudo", "mozzarella", "pomodoro", "rucola"], price: 800,
      desc: "Crudo, mozzarella, pomodoro e rucola: una combinazione che torna sempre di moda." },

    /* PIADINE PRONTE */
    { id: "vacanze-romane", cat: "piadine", name: "Vacanze romane", base: "piadina-classica", ingredients: ["crudo", "squacquerone", "rucola"], price: 750, featured: true,
      desc: "La piadina che non sbaglia: crudo, squacquerone e rucola, calda appena tolta dalla piastra." },
    { id: "grease", cat: "piadine", name: "Grease", base: "piadina-classica", ingredients: ["cotto", "mozzarella", "funghi", "maionese"], price: 750,
      desc: "Cotto, mozzarella filante, funghi e maionese. Comfort food in formato piadina." },
    { id: "into-the-wild", cat: "piadine", name: "Into the Wild", base: "piadina-vegana", ingredients: ["hummus", "zucchine", "melanzane", "pomodoro", "insalata"], price: 780,
      desc: "Hummus di ceci e verdure grigliate su impasto senza ingredienti animali." },
    { id: "top-gun", cat: "piadine", name: "Top Gun", base: "piadina-classica", ingredients: ["pollo", "cheddar", "insalata", "cetriolini", "yogurt"], price: 850,
      desc: "Pollo grigliato e cheddar, rinfrescati da insalata, cetriolini e salsa yogurt." },
    { id: "diavolo-veste-prada", cat: "piadine", name: "Il diavolo veste Prada", base: "piadina-classica", ingredients: ["speck", "brie", "pomodori-secchi", "piccante"], price: 800,
      desc: "Speck, brie e pomodori secchi con una punta di salsa piccante. Elegante, con carattere." },

    /* HAMBURGER — patatine non incluse */
    { id: "burger-classic", cat: "hamburger", name: "Classic", base: "pane-burger", ingredients: ["manzo", "cheddar", "insalata", "pomodoro", "cetriolini", "ketchup"], price: 1000, featured: true, noFries: true,
      desc: "Manzo 150 g, cheddar fuso e tutte le verdure al loro posto. Il riferimento." },
    { id: "burger-smoky", cat: "hamburger", name: "Smoky", base: "pane-burger", ingredients: ["manzo", "bacon", "cheddar", "cipolla-grigliata", "barbecue"], price: 1150, noFries: true,
      desc: "Bacon croccante, cipolla grigliata e barbecue sopra il manzo 150 g." },
    { id: "burger-spicy", cat: "hamburger", name: "Spicy", base: "pane-burger", ingredients: ["manzo", "provola", "jalapenos", "insalata", "piccante"], price: 1100, noFries: true,
      desc: "Provola, jalapeños e salsa piccante: per le partite che scaldano." },
    { id: "burger-chicken", cat: "hamburger", name: "Chicken", base: "pane-burger", ingredients: ["pollo", "insalata", "pomodoro", "maionese"], price: 1000, noFries: true,
      desc: "Pollo grigliato, insalata, pomodoro e maionese nel pane al latte." },
    { id: "burger-green", cat: "hamburger", name: "Green", base: "pane-burger-vegano", ingredients: ["burger-ceci", "hummus", "insalata", "pomodoro", "cipolla-grigliata"], price: 1050, noFries: true,
      desc: "Burger vegetale di ceci con hummus e verdure, in pane senza ingredienti animali." },

    /* PIZZE FARCITE */
    { id: "pizza-margherita", cat: "pizze", name: "Margherita", base: "impasto-pizza", ingredients: ["sugo", "mozzarella", "basilico"], price: 700,
      desc: "Pomodoro, mozzarella e basilico. Quella da cui si parte." },
    { id: "pizza-prosciutto-funghi", cat: "pizze", name: "Prosciutto e funghi", base: "impasto-pizza", ingredients: ["sugo", "mozzarella", "cotto", "funghi"], price: 850,
      desc: "Cotto e funghi su pomodoro e mozzarella." },
    { id: "pizza-diavola", cat: "pizze", name: "Diavola", base: "impasto-pizza", ingredients: ["sugo", "mozzarella", "salame"], price: 850, featured: true,
      desc: "Salame piccante su pomodoro e mozzarella. Un grande classico da partita." },
    { id: "pizza-speck-brie", cat: "pizze", name: "Speck e brie", base: "impasto-pizza", ingredients: ["sugo", "mozzarella", "speck", "brie"], price: 950,
      desc: "Speck e brie aggiunti su pomodoro e mozzarella." },
    { id: "pizza-vegetariana", cat: "pizze", name: "Vegetariana", base: "impasto-pizza", ingredients: ["sugo", "mozzarella", "zucchine", "melanzane", "peperoni"], price: 900,
      desc: "Zucchine, melanzane e peperoni su pomodoro e mozzarella." },
    { id: "pizza-tonno-cipolla", cat: "pizze", name: "Tonno e cipolla", base: "impasto-pizza", ingredients: ["sugo", "mozzarella", "tonno", "cipolla"], price: 900,
      desc: "Tonno e cipolla su pomodoro e mozzarella." },

    /* CONTORNI: solo patatine */
    { id: "patatine", cat: "patatine", name: "Patatine fritte classiche", diet: "vegan", allergens: [], price: 350, featured: true,
      ingredientsText: ["Patate", "olio di semi di girasole", "sale"],
      variants: [ { id: "porzione", label: "Porzione", price: 350 }, { id: "grande", label: "Grande", price: 500 } ],
      extras: { label: "Salse extra (a parte)", max: 2, options: [ ["ketchup", 30], ["maionese", 30], ["barbecue", 40], ["piccante", 40] ] },
      desc: "Dorate e croccanti, con sale. Le salse arrivano separate, solo se le scegli.",
      art: { kind: "fries" }, possibleTraces: "Frittura in olio condiviso con prodotti impanati: possibili tracce di glutine." },

    /* CAFFETTERIA */
    { id: "espresso", cat: "caffetteria", name: "Espresso", price: 150, diet: "vegan", allergens: [], ingredientsText: ["Caffè miscela della casa"], art: { kind: "espresso" }, desc: "Corto, con crema nocciola." },
    { id: "macchiato", cat: "caffetteria", name: "Macchiato", price: 160, diet: "veg", allergens: ["latte"], ingredientsText: ["Espresso", "schiuma di latte"], art: { kind: "macchiato" }, desc: "Espresso con una nuvola di latte." },
    { id: "decaffeinato", cat: "caffetteria", name: "Decaffeinato", price: 170, diet: "vegan", allergens: [], ingredientsText: ["Caffè decaffeinato"], art: { kind: "espresso" }, desc: "Tutto il gusto, quando è già tardi." },
    { id: "americano-caffe", cat: "caffetteria", name: "Caffè americano", price: 220, diet: "vegan", allergens: [], ingredientsText: ["Espresso", "acqua calda"], art: { kind: "mug", color: "#3B2418" }, desc: "Lungo e morbido, da sorseggiare." },
    { id: "cappuccino", cat: "caffetteria", name: "Cappuccino", price: 220, featured: true, diet: "veg", allergens: ["latte"], ingredientsText: ["Espresso", "latte montato"], art: { kind: "cappuccino" }, desc: "Schiuma fitta e vellutata, come a colazione si deve." },
    { id: "cappuccino-avena", cat: "caffetteria", name: "Cappuccino con bevanda d'avena", price: 250, diet: "vegan", allergens: ["glutine"], ingredientsText: ["Espresso", "bevanda vegetale all'avena"], art: { kind: "cappuccino", foam: "#EADBC2" }, desc: "Alternativa vegetale, cremosa e leggera." },
    { id: "te", cat: "caffetteria", name: "Tè", price: 250, diet: "vegan", allergens: [], ingredientsText: ["Tè nero o verde in infusione"], art: { kind: "tea" }, desc: "In tazza grande, con limone o latte a richiesta.",
      variants: [ { id: "nero", label: "Tè nero", price: 250 }, { id: "verde", label: "Tè verde", price: 250 } ] },
    { id: "cioccolata", cat: "caffetteria", name: "Cioccolata calda", price: 350, diet: "veg", allergens: ["latte"], ingredientsText: ["Cacao", "latte", "zucchero", "amido di mais"], art: { kind: "mug", color: "#4A2617", top: "#6B3A22" }, desc: "Densa, da cucchiaino." },
    { id: "cornetto-vuoto", cat: "caffetteria", name: "Cornetto vuoto", price: 150, diet: "veg", allergens: ["glutine", "latte", "uova"], ingredientsText: ["Farina di grano tenero", "burro", "zucchero", "uova", "lievito"], art: { kind: "cornetto" }, breakfast: true, desc: "Sfogliato al burro, semplice." },
    { id: "cornetto-farcito", cat: "caffetteria", name: "Cornetto farcito", price: 180, diet: "veg", allergens: ["glutine", "latte", "uova"], ingredientsText: ["Farina di grano tenero", "burro", "zucchero", "uova", "lievito", "farcitura a scelta"], art: { kind: "cornetto", filling: true }, breakfast: true,
      desc: "Con la farcitura che preferisci.",
      variants: [
        { id: "crema", label: "Crema pasticcera", price: 180, addAllergens: ["latte", "uova"] },
        { id: "albicocca", label: "Confettura di albicocca", price: 180 },
        { id: "cacao-nocciole", label: "Crema cacao e nocciole", price: 180, addAllergens: ["frutta a guscio", "latte", "soia"] },
        { id: "miele", label: "Miele", price: 180, vegNote: "Il miele è di origine animale" }
      ] },

    /* BIBITE */
    { id: "acqua", cat: "bibite", name: "Acqua 50 cl", price: 150, diet: "vegan", allergens: [], ingredientsText: ["Naturale o frizzante"], art: { kind: "bottle", color: "#BFE0E6" }, desc: "Naturale o frizzante.",
      variants: [ { id: "naturale", label: "Naturale", price: 150 }, { id: "frizzante", label: "Frizzante", price: 150 } ] },
    { id: "cola", cat: "bibite", name: "Cola 33 cl", price: 300, diet: "vegan", allergens: [], ingredientsText: ["Bibita gassata alla cola, contiene caffeina"], art: { kind: "can", color: "#7A3D3D" }, desc: "Ben fredda, in lattina." },
    { id: "cola-zero", cat: "bibite", name: "Cola senza zucchero 33 cl", price: 300, diet: "vegan", allergens: [], ingredientsText: ["Bibita gassata alla cola senza zucchero, con edulcoranti, contiene caffeina"], art: { kind: "can", color: "#2D3430" }, desc: "Stesso gusto deciso, senza zucchero." },
    { id: "aranciata", cat: "bibite", name: "Aranciata", price: 300, diet: "vegan", allergens: [], ingredientsText: ["Bibita gassata all'arancia"], art: { kind: "can", color: "#E58A2B" }, desc: "Frizzante e agrumata." },
    { id: "limonata", cat: "bibite", name: "Limonata", price: 300, diet: "vegan", allergens: [], ingredientsText: ["Bibita gassata al limone"], art: { kind: "can", color: "#E7CD4A" }, desc: "Fresca e un po' aspra." },
    { id: "te-freddo", cat: "bibite", name: "Tè freddo", price: 300, diet: "vegan", allergens: [], ingredientsText: ["Infuso di tè", "zucchero", "aroma"], art: { kind: "can", color: "#BA8B4A" }, desc: "Al limone o alla pesca.",
      variants: [ { id: "limone", label: "Limone", price: 300 }, { id: "pesca", label: "Pesca", price: 300 } ] },
    { id: "succhi", cat: "bibite", name: "Succhi di frutta", price: 300, diet: "vegan", allergens: [], ingredientsText: ["Succo e polpa di frutta"], art: { kind: "juice", color: "#E9A23B" }, desc: "Pesca, pera o ACE.",
      variants: [ { id: "pesca", label: "Pesca", price: 300 }, { id: "pera", label: "Pera", price: 300 }, { id: "ace", label: "ACE", price: 300 } ] },
    { id: "tonica", cat: "bibite", name: "Acqua tonica", price: 300, diet: "vegan", allergens: [], ingredientsText: ["Acqua gassata", "chinino", "zucchero"], art: { kind: "can", color: "#9DBFB4" }, desc: "Amaricante e frizzante." },
    { id: "analcolico-agrumi", cat: "bibite", name: "Analcolico agli agrumi", price: 500, diet: "vegan", allergens: [], ingredientsText: ["Succo d'arancia", "pompelmo", "limone", "soda"], art: { kind: "tumbler", color: "#EE9B3C", garnish: "orange" }, desc: "Aperitivo senza alcol, servito con ghiaccio e scorza." },

    /* BIRRE E DRINK */
    { id: "birra-chiara", cat: "drink", name: "Birra chiara alla spina", price: 350, featured: true, alcohol: true, diet: "vegan", allergens: ["glutine"], ingredientsText: ["Acqua", "malto d'orzo", "luppolo", "lievito"], art: { kind: "pint", color: "#F0C04A" },
      desc: "Chiara, fresca, dalla spina.",
      variants: [ { id: "20cl", label: "Piccola 20 cl", price: 350 }, { id: "40cl", label: "Media 40 cl", price: 550 } ] },
    { id: "birra-ambrata", cat: "drink", name: "Birra ambrata 33 cl", price: 500, alcohol: true, diet: "vegan", allergens: ["glutine"], ingredientsText: ["Acqua", "malto d'orzo", "luppolo", "lievito"], art: { kind: "pint", color: "#B5652A" }, desc: "Note di caramello e un finale morbido." },
    { id: "birra-analcolica", cat: "drink", name: "Birra analcolica 33 cl", price: 400, alcohol: false, diet: "vegan", allergens: ["glutine"], ingredientsText: ["Acqua", "malto d'orzo", "luppolo", "lievito"], art: { kind: "pint", color: "#E9CB6E" }, desc: "Il gusto della birra, senza alcol." },
    { id: "vino-calice", cat: "drink", name: "Calice di vino", price: 500, alcohol: true, diet: "vegan", allergens: ["solfiti"], ingredientsText: ["Vino bianco o rosso della casa"], art: { kind: "wine", color: "#7A2E35" }, desc: "Bianco o rosso, alla mescita.",
      variants: [ { id: "bianco", label: "Bianco", price: 500, artColor: "#E8D27A" }, { id: "rosso", label: "Rosso", price: 500, artColor: "#7A2E35" } ] },
    { id: "spritz", cat: "drink", name: "Spritz", price: 650, featured: true, alcohol: true, diet: "vegan", allergens: ["solfiti"], ingredientsText: ["Bitter all'arancia", "prosecco", "soda", "fetta d'arancia"], art: { kind: "wine", color: "#EE6A2C", garnish: "orange", ice: true }, desc: "L'aperitivo arancione, con ghiaccio e fetta d'arancia." },
    { id: "gin-tonic", cat: "drink", name: "Gin tonic", price: 800, alcohol: true, diet: "vegan", allergens: [], ingredientsText: ["Gin", "acqua tonica", "scorza di limone"], art: { kind: "highball", color: "#E7F0EA", garnish: "lime" }, desc: "Secco e frizzante." },
    { id: "americano-drink", cat: "drink", name: "Americano", price: 700, alcohol: true, diet: "vegan", allergens: ["solfiti"], ingredientsText: ["Bitter", "vermouth rosso", "soda", "scorza d'arancia"], art: { kind: "tumbler", color: "#B3362C", garnish: "orange" }, desc: "Il cocktail all'italiana, con soda." },
    { id: "negroni", cat: "drink", name: "Negroni", price: 700, alcohol: true, diet: "vegan", allergens: ["solfiti"], ingredientsText: ["Gin", "bitter", "vermouth rosso", "scorza d'arancia"], art: { kind: "rocks", color: "#8E1F22", garnish: "orange" }, desc: "In parti uguali, intenso." },
    { id: "cocktail-analcolico", cat: "drink", name: "Cocktail analcolico frutta e agrumi", price: 550, alcohol: false, diet: "vegan", allergens: [], ingredientsText: ["Succo di frutti rossi", "arancia", "lime", "soda"], art: { kind: "highball", color: "#E0606A", garnish: "lime" }, desc: "Colorato e dissetante, senza alcol." }
  ];

  /* Disponibilità indicativa demo: prodotti segnalati come "limitata" */
  var limited = ["burger-green", "cornetto-farcito", "birra-ambrata"];
  products.forEach(function (p) { p.availability = limited.indexOf(p.id) > -1 ? "limitata" : "disponibile"; });

  /* ---------------------------------------------------------------------
     ORARI (dimostrativi) — giorno 0 = domenica
     --------------------------------------------------------------------- */
  var hours = {
    days: ["Domenica", "Lunedì", "Martedì", "Mercoledì", "Giovedì", "Venerdì", "Sabato"],
    bar:       { 0: "8:00 – 23:00", 1: null, 2: "7:00 – 24:00", 3: "7:00 – 24:00", 4: "7:00 – 24:00", 5: "7:00 – 01:00", 6: "8:00 – 01:00" },
    colazione: { 0: "8:00 – 11:30", 1: null, 2: "7:00 – 11:00", 3: "7:00 – 11:00", 4: "7:00 – 11:00", 5: "7:00 – 11:00", 6: "8:00 – 11:30" },
    cucina:    { 0: "12:00 – 14:30 · 18:30 – 22:00", 1: null, 2: "12:00 – 14:30 · 18:30 – 22:30", 3: "12:00 – 14:30 · 18:30 – 22:30", 4: "12:00 – 14:30 · 18:30 – 22:30", 5: "12:00 – 14:30 · 18:30 – 23:00", 6: "12:00 – 15:00 · 18:30 – 23:00" },
    aperitivo: { 0: "18:00 – 21:00", 1: null, 2: "18:00 – 21:00", 3: "18:00 – 21:00", 4: "18:00 – 21:00", 5: "18:00 – 21:00", 6: "18:00 – 21:00" },
    closedLabel: "Chiuso",
    note: "Orari dimostrativi. Durante le serate partita la cucina può restare aperta fino a fine primo tempo: chiedi al personale."
  };

  /* ---------------------------------------------------------------------
     SPORT — palinsesto DIMOSTRATIVO
     Squadre e partecipanti fittizi. dayOffset è relativo a sport.anchor.
     broadcaster: etichetta informativa ("DAZN", "Sky", "Da verificare")
     --------------------------------------------------------------------- */
  var sport = {
    /* "today" = date calcolate dal giorno di visualizzazione (la demo resta sempre attuale).
       In alternativa una data fissa "AAAA-MM-GG", es. "2026-11-19" (data di creazione). */
    anchor: "today",
    disclaimer: "Programmazione esemplificativa; trasmissioni nel locale subordinate agli abbonamenti commerciali e ai diritti disponibili.",
    confirmMessage: "Contatta il locale per confermare evento, disponibilità e copertura.",
    sports: [
      { id: "calcio", label: "Calcio" }, { id: "tennis", label: "Tennis" },
      { id: "basket", label: "Basket" }, { id: "motori", label: "Motori" }
    ],
    competitions: [
      { id: "serie-a", label: "Serie A", sport: "calcio" },
      { id: "nazionale", label: "Nazionale italiana", sport: "calcio" },
      { id: "coppe", label: "Coppe europee", sport: "calcio" },
      { id: "coppa-italia", label: "Coppa nazionale", sport: "calcio" },
      { id: "tennis-tour", label: "Torneo tennis", sport: "tennis" },
      { id: "basket-lega", label: "Campionato basket", sport: "basket" },
      { id: "motori-gp", label: "Gran Premio", sport: "motori" }
    ],
    events: [
      { id: "m01", sport: "calcio", competition: "serie-a",     home: "Riva Nord",          away: "Atletico Colle Alto", dayOffset: -3, time: "20:45", duration: 115, broadcaster: "DAZN" },
      { id: "m02", sport: "tennis", competition: "tennis-tour", home: "M. Ferraris",        away: "L. Ortega",           dayOffset: -1, time: "14:00", duration: 150, broadcaster: "Sky", label: "Quarti di finale" },
      { id: "m03", sport: "calcio", competition: "serie-a",     home: "Sporting Valmonte",  away: "Unione Portobello",   dayOffset: 0,  time: "18:00", duration: 115, broadcaster: "DAZN" },
      { id: "m04", sport: "basket", competition: "basket-lega", home: "Delfini Bassamarea", away: "Orsi del Passo",      dayOffset: 0,  time: "20:30", duration: 130, broadcaster: "Da verificare" },
      { id: "m05", sport: "calcio", competition: "coppe",       home: "Real Sanlorenzo",    away: "FC Lindenburg",       dayOffset: 1,  time: "21:00", duration: 115, broadcaster: "Sky" },
      { id: "m06", sport: "calcio", competition: "nazionale",   home: "Italia",             away: "Valdoria (nazionale fittizia)", dayOffset: 2, time: "20:45", duration: 115, broadcaster: "Da verificare", label: "Amichevole demo" },
      { id: "m07", sport: "motori", competition: "motori-gp",   home: "Gran Premio di Valdoria", away: "", dayOffset: 3, time: "15:00", duration: 120, broadcaster: "Sky", label: "Gara" },
      { id: "m08", sport: "calcio", competition: "serie-a",     home: "Atletico Colle Alto",away: "Sporting Valmonte",   dayOffset: 3,  time: "20:45", duration: 115, broadcaster: "DAZN" },
      { id: "m09", sport: "calcio", competition: "serie-a",     home: "Unione Portobello",  away: "Riva Nord",           dayOffset: 4,  time: "12:30", duration: 115, broadcaster: "DAZN" },
      { id: "m10", sport: "tennis", competition: "tennis-tour", home: "A. Bellandi",        away: "K. Moreau",           dayOffset: 5,  time: "16:00", duration: 150, broadcaster: "Sky", label: "Finale" },
      { id: "m11", sport: "calcio", competition: "coppa-italia",home: "Pro Lagonero",       away: "Real Sanlorenzo",     dayOffset: 6,  time: "21:00", duration: 125, broadcaster: "Da verificare", label: "Ottavi" },
      { id: "m12", sport: "basket", competition: "basket-lega", home: "Orsi del Passo",     away: "Aquile di Montefosco",dayOffset: 8,  time: "18:15", duration: 130, broadcaster: "Da verificare" },
      { id: "m13", sport: "calcio", competition: "coppe",       home: "FC Lindenburg",      away: "Sporting Valmonte",   dayOffset: 9,  time: "18:45", duration: 115, broadcaster: "Sky" }
    ]
  };

  /* ---------------------------------------------------------------------
     EVENTI DEL LOCALE (dimostrativi)
     --------------------------------------------------------------------- */
  var events = [
    { id: "serata-partita", title: "Serata partita", when: "Nelle sere dei big match del palinsesto demo", time: "Dalle 19:30",
      image: "evento-partita", text: "Sala con più schermi, tavoli prenotabili e cucina aperta prima del calcio d'inizio. Panino o pizza, birra alla spina e posto a sedere: il resto lo fa la partita.",
      points: ["Tavoli da 2 a 10 persone", "Cucina fino a fine primo tempo", "Programma da confermare con il locale"] },
    { id: "quiz-cinema", title: "Quiz cinema", when: "Ogni mercoledì (demo)", time: "21:15",
      image: "evento-quiz", text: "Squadre da 2 a 6, cinque round di domande su film e colonne sonore. Niente premi in denaro: si gioca per la gloria e per un giro di patatine al tavolo vincente.",
      points: ["Iscrizione della squadra al bancone", "Si gioca dal telefono o su carta", "Panini con nomi di film, ovviamente"] },
    { id: "aperitivo-sport", title: "Aperitivo sport", when: "Dal martedì al sabato", time: "18:00 – 21:00",
      image: "evento-aperitivo", text: "Spritz, birra o analcolico con un tagliere di assaggi dalla cucina, mentre sugli schermi scorrono gli highlights e le dirette pomeridiane disponibili.",
      points: ["Drink alcolici e analcolici", "Assaggi dalla cucina", "Consumo responsabile, solo maggiorenni per l'alcol"] },
    { id: "finale-demo", title: "Serata finale", when: "Data della finale da annunciare (demo)", time: "Dalle 19:00",
      image: "evento-finale", text: "La serata più attesa della stagione: sala allestita, menu ridotto per un servizio veloce e prenotazione consigliata. Le informazioni su orario e trasmissione verranno confermate dal locale.",
      points: ["Menu veloce: panini, burger, pizze, patatine", "Prenotazione consigliata", "Nessuna garanzia di copertura TV"] }
  ];

  /* ---------------------------------------------------------------------
     IMMAGINI — percorsi centralizzati (sostituibili con foto reali)
     I prodotti usano illustrazioni generate da js/art.js; per usare una foto
     aggiungi photos["id-prodotto"] = "assets/images/menu/id-prodotto.jpg".
     --------------------------------------------------------------------- */
  var images = {
    hero:            { src: "assets/images/hero-locale.svg",     alt: "Illustrazione del locale: bancone in legno, luci calde e uno schermo con il campo da gioco" },
    "locale-sala":   { src: "assets/images/locale-sala.svg",     alt: "Illustrazione della sala con tavoli in legno e lampade a sospensione" },
    "locale-bancone":{ src: "assets/images/locale-bancone.svg",  alt: "Illustrazione del bancone con macchina da caffè e tazze" },
    "locale-schermi":{ src: "assets/images/locale-schermi.svg",  alt: "Illustrazione della parete con gli schermi, usata come ambientazione" },
    "locale-dehors": { src: "assets/images/locale-dehors.svg",   alt: "Illustrazione del dehors con tavolini e luci a filo" },
    "evento-partita":{ src: "assets/images/evento-partita.svg",  alt: "Illustrazione di una serata partita con tavoli e schermo" },
    "evento-quiz":   { src: "assets/images/evento-quiz.svg",     alt: "Illustrazione del quiz cinema con cartellini e ciak generico" },
    "evento-aperitivo":{ src: "assets/images/evento-aperitivo.svg", alt: "Illustrazione di un aperitivo con spritz e assaggi" },
    "evento-finale": { src: "assets/images/evento-finale.svg",   alt: "Illustrazione di una serata finale con coppa generica e coriandoli" },
    mappa:           { src: "assets/images/mappa-demo.svg",      alt: "Mappa stilizzata e fittizia della zona del locale" }
  };
  var photos = {
    /* esempio: "la-vita-e-bella": "assets/images/menu/la-vita-e-bella.jpg" */
  };

  /* ---------------------------------------------------------------------
     INFO LOCALE (tutte dimostrative)
     --------------------------------------------------------------------- */
  var info = {
    name: "Primo Tempo Café",
    tagline: "Bar, cucina semplice e sport",
    address: "Via dell'Esempio 12, 00000 Città Demo",
    email: "ciao@primotempo.example",
    phoneNote: "Numero non pubblicato nella versione demo",
    seats: "circa 60 posti in sala e 20 nel dehors (dato dimostrativo)",
    /* Punto di configurazione futura: inserire qui link autorizzati e verificati */
    whatsappUrl: null,
    social: { instagram: null, facebook: null }
  };

  var faq = [
    { q: "Le partite in programma sono garantite?", a: "No. Il palinsesto sul sito è esemplificativo: le trasmissioni nel locale dipendono dagli abbonamenti commerciali e dai diritti disponibili. Contatta il locale per conferma prima di venire." },
    { q: "Il sito accetta ordini o consegne a domicilio?", a: "No. “Il mio menù” è solo un promemoria dimostrativo: puoi preparare la tua scelta e mostrarla al bancone, ma nessun ordine viene inviato e non è previsto alcun pagamento online." },
    { q: "Posso personalizzare un panino della casa?", a: "Sì, dalla pagina Personalizza puoi partire da una ricetta pronta e modificarla. Si applica il listino personalizzazione: il prezzo si ricalcola sugli ingredienti scelti, senza sconti automatici per gli ingredienti tolti." },
    { q: "Ci sono opzioni vegetariane e vegane?", a: "Sì: nel menù puoi filtrare i piatti vegetariani e vegani. La piadina classica è preparata con strutto, per questo esiste anche la piadina senza ingredienti animali. Alcuni formaggi possono essere prodotti con caglio animale: chiedi al personale." },
    { q: "Avete piatti senza glutine?", a: "Non dichiariamo prodotti senza glutine: in cucina si lavorano farine e la friggitrice è condivisa. Gli allergeni indicati sono dimostrativi: verifica sempre con il personale." },
    { q: "Quali contorni ci sono?", a: "Solo patatine fritte classiche, in porzione normale o grande. Le salse extra sono servite a parte, solo se le scegli." },
    { q: "Quando è aperta la cucina?", a: "La cucina ha orari distinti dal bar: pranzo e cena, con la colazione al mattino. Trovi gli orari dimostrativi nella pagina Il locale e nel footer." },
    { q: "Come funziona la prenotazione?", a: "In questa demo il modulo mostra solo un riepilogo: nessuna richiesta viene inoltrata e nessun tavolo è garantito. Non serve carta di credito né caparra." },
    { q: "Servite alcolici ai minori?", a: "No, le bevande alcoliche sono servite solo a maggiorenni. Trovi sempre anche birra analcolica, analcolici e cocktail senza alcol." },
    { q: "Posso venire con un gruppo numeroso?", a: "Nel modulo demo puoi indicare fino a 12 persone. Per gruppi più grandi, nella versione reale, sarà necessario contattare il locale." }
  ];

  window.SITE_DATA = {
    info: info, ingredients: ingredients, configurator: configurator, categories: categories,
    products: products, hours: hours, sport: sport, events: events, images: images, photos: photos, faq: faq,
    allergenNote: "Allergeni dimostrativi: le informazioni non costituiscono certificazione. Verifica sempre con il personale prima di ordinare, in particolare in caso di allergie o intolleranze. Non è possibile escludere contaminazioni crociate."
  };
})();
