/* =========================================================================
   Primo Tempo Café — main.js
   Funzioni comuni: utilità, header/drawer, modali, riepilogo "Il mio menù",
   card prodotto e dettaglio, accordion, avvisi demo.
   Richiede: data.js, art.js (caricati prima, con defer in ordine).
   ========================================================================= */
(function () {
  "use strict";
  var D = window.SITE_DATA;
  var doc = document.documentElement;
  doc.classList.remove("no-js"); doc.classList.add("js");

  /* ---------- Utilità ---------- */
  var PT = window.PT = {};
  var fmt = new Intl.NumberFormat("it-IT", { style: "currency", currency: "EUR" });
  PT.money = function (cents) { return fmt.format((cents || 0) / 100); };
  PT.esc = function (s) { return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); };
  PT.$ = function (sel, root) { return (root || document).querySelector(sel); };
  PT.$$ = function (sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); };
  PT.params = function () { try { return new URLSearchParams(window.location.search); } catch (e) { return { get: function () { return null; } }; } };
  PT.cap = function (s) { return s ? s.charAt(0).toUpperCase() + s.slice(1) : s; };

  /* Archivio: localStorage con try/catch e fallback in memoria.
     Si salvano SOLO id, varianti, scelte e quantità: mai dati personali. */
  var memory = {};
  PT.store = {
    get: function (k, def) {
      try { var v = window.localStorage.getItem(k); return v ? JSON.parse(v) : def; }
      catch (e) { return memory[k] !== undefined ? memory[k] : def; }
    },
    set: function (k, v) {
      try { window.localStorage.setItem(k, JSON.stringify(v)); } catch (e) { memory[k] = v; }
    }
  };

  /* ---------- Icone SVG ---------- */
  var ICONS = {
    list: '<path d="M9 5h11M9 12h11M9 19h11"/><circle cx="4.5" cy="5" r="1.2"/><circle cx="4.5" cy="12" r="1.2"/><circle cx="4.5" cy="19" r="1.2"/>',
    close: '<path d="M6 6l12 12M18 6 6 18"/>',
    plus: '<path d="M12 5v14M5 12h14"/>',
    minus: '<path d="M5 12h14"/>',
    chevron: '<path d="m6 9 6 6 6-6"/>',
    arrow: '<path d="M5 12h14M13 6l6 6-6 6"/>',
    info: '<circle cx="12" cy="12" r="9"/><path d="M12 11v5M12 8h.01"/>',
    leaf: '<path d="M5 19c0-8 5-13 14-14-1 9-6 14-14 14Z"/><path d="M5 19 13 11"/>',
    sprout: '<path d="M12 20v-8"/><path d="M12 12c0-4-3-6-7-6 0 4 3 6 7 6ZM12 12c0-4 3-7 8-7 0 5-3 7-8 7Z"/>',
    flame: '<path d="M12 21c-4 0-6-3-6-6 0-4 4-6 4-10 3 2 5 4 5 7 1-1 1-2 1-3 2 2 2 4 2 6 0 3-2 6-6 6Z"/>',
    glass: '<path d="M7 3h10l-1 8a4 4 0 0 1-8 0L7 3ZM12 15v6M8 21h8"/>',
    noglass: '<path d="M7 3h10l-1 8a4 4 0 0 1-8 0L7 3ZM12 15v6M8 21h8M4 4l16 16"/>',
    clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
    pin: '<path d="M12 21s-7-6.2-7-11.5A7 7 0 0 1 19 9.5C19 14.8 12 21 12 21Z"/><circle cx="12" cy="9.5" r="2.5"/>',
    mail: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m4 7 8 6 8-6"/>',
    calendar: '<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M8 3v4M16 3v4M3 10h18"/>',
    users: '<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20c.5-3.5 3.2-5.5 6.5-5.5s6 2 6.5 5.5"/><path d="M16 4.5a3.5 3.5 0 0 1 0 7M18 14.5c2 .6 3.3 2.6 3.5 5.5"/>',
    search: '<circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/>',
    filter: '<path d="M4 6h16M7 12h10M10 18h4"/>',
    tv: '<rect x="3" y="5" width="18" height="12" rx="2"/><path d="M8 21h8M12 17v4"/>',
    trash: '<path d="M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13"/>',
    check: '<path d="m5 12 5 5L20 7"/>',
    chat: '<path d="M4 5h16v11H9l-5 4V5Z"/>',
    camera: '<rect x="3" y="6" width="18" height="14" rx="3"/><circle cx="12" cy="13" r="3.5"/><path d="M8 6l1.5-2h5L16 6"/>',
    share: '<circle cx="6" cy="12" r="2.5"/><circle cx="18" cy="6" r="2.5"/><circle cx="18" cy="18" r="2.5"/><path d="m8.2 10.8 7.6-3.6M8.2 13.2l7.6 3.6"/>',
    edit: '<path d="M4 20h4L19 9l-4-4L4 16v4Z"/><path d="m13 7 4 4"/>',
    ball: '<circle cx="12" cy="12" r="9"/><path d="m12 7 4 3-1.5 4.5h-5L8 10l4-3ZM12 3v4M21 10l-5 0M3 10h5M7 20l2.5-5.5M17 20l-2.5-5.5"/>',
    racket: '<ellipse cx="14" cy="9" rx="5.5" ry="6.5" transform="rotate(35 14 9)"/><path d="m9.5 13.5-6 6"/>',
    hoop: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3v18M5.6 5.6c3 3 3 9.8 0 12.8M18.4 5.6c-3 3-3 9.8 0 12.8"/>',
    flag: '<path d="M5 21V4M5 4h12l-2 4 2 4H5"/>',
    coffee: '<path d="M4 9h13v5a5 5 0 0 1-5 5H9a5 5 0 0 1-5-5V9ZM17 10h1.5a2.5 2.5 0 0 1 0 5H17M8 3v3M12 3v3"/>',
    reset: '<path d="M4 4v6h6"/><path d="M5 15a8 8 0 1 0 2-8.5L4 10"/>'
  };
  PT.icon = function (name, cls) {
    return '<svg class="' + (cls || "") + '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">' + (ICONS[name] || "") + "</svg>";
  };
  PT.sportIcon = function (s) { return PT.icon({ calcio: "ball", tennis: "racket", basket: "hoop", motori: "flag" }[s] || "tv"); };

  /* ---------- Dati prodotti ---------- */
  var byId = {};
  D.products.forEach(function (p) { byId[p.id] = p; });
  PT.product = function (id) { return byId[id] || null; };
  PT.category = function (id) { return D.categories.filter(function (c) { return c.id === id; })[0] || null; };
  PT.ing = function (id) { return D.ingredients[id] || null; };
  var DIET_RANK = { vegan: 0, veg: 1, animal: 2 };

  /* Informazioni calcolate: dieta, piccante, allergeni, ingredienti leggibili */
  PT.info = function (p, variantId) {
    var diet = p.diet || "vegan", spicy = false, allergens = [], traces = [], names = [];
    function addA(list) { (list || []).forEach(function (a) { if (allergens.indexOf(a) < 0) allergens.push(a); }); }
    if (p.ingredients) {
      var parts = (p.base ? [p.base] : []).concat(p.ingredients);
      diet = "vegan";
      parts.forEach(function (id) {
        var i = D.ingredients[id]; if (!i) return;
        if (DIET_RANK[i.diet] > DIET_RANK[diet]) diet = i.diet;
        if (i.spicy) spicy = true;
        addA(i.allergens);
        (i.traces || []).forEach(function (t) { if (traces.indexOf(t) < 0) traces.push(t); });
      });
      names = p.ingredients.map(function (id) { return D.ingredients[id] ? D.ingredients[id].name : id; });
      if (p.cat === "pizze") names = names.map(function (n) { return n; });
    } else {
      addA(p.allergens);
      names = p.ingredientsText || [];
    }
    var v = (p.variants || []).filter(function (x) { return x.id === variantId; })[0];
    if (v && v.addAllergens) addA(v.addAllergens);
    return {
      diet: diet, vegetarian: diet !== "animal", vegan: diet === "vegan", spicy: spicy,
      alcohol: !!p.alcohol, allergens: allergens, traces: traces, names: names,
      baseName: p.base && D.ingredients[p.base] ? D.ingredients[p.base].name : "",
      dough: p.base && D.ingredients[p.base] ? D.ingredients[p.base].dough : ""
    };
  };
  PT.ingredientLine = function (p) {
    var inf = PT.info(p);
    return inf.names.join(", ").replace(/^./, function (c) { return c.toUpperCase(); });
  };
  PT.minPrice = function (p) { return p.variants ? Math.min.apply(null, p.variants.map(function (v) { return v.price; })) : p.price; };

  PT.tagsHtml = function (p, opts) {
    var inf = PT.info(p), t = [];
    var food = ["panini", "piadine", "hamburger", "pizze", "patatine", "caffetteria"].indexOf(p.cat) > -1;
    if (food) {
      if (inf.vegan) t.push('<span class="tag tag--vegan">' + PT.icon("sprout") + "Vegano</span>");
      else if (inf.vegetarian) t.push('<span class="tag tag--veg">' + PT.icon("leaf") + "Vegetariano</span>");
    }
    if (inf.spicy) t.push('<span class="tag tag--spicy">' + PT.icon("flame") + "Piccante</span>");
    if (p.cat === "drink") t.push(inf.alcohol ? '<span class="tag tag--alcohol">' + PT.icon("glass") + "Contiene alcol</span>" : '<span class="tag tag--noalc">' + PT.icon("noglass") + "Analcolico</span>");
    if (p.availability === "limitata" && !(opts && opts.noAvail)) t.push('<span class="tag tag--limited">Limitata · demo</span>');
    return t.join("");
  };

  PT.media = function (p, variantId) {
    var src = D.photos && D.photos[p.id];
    if (src) return '<img src="' + PT.esc(src) + '" alt="' + PT.esc(p.name) + '" loading="lazy" width="800" height="600">';
    return window.PTArt ? window.PTArt.product(p, variantId) : "";
  };

  /* ---------- Prezzo e chiave righe del riepilogo ---------- */
  PT.customPrice = function (c) {
    var total = 0;
    D.configurator.steps.forEach(function (s) {
      s.options.forEach(function (o) {
        if (s.id === "base" ? c.base === o[0] : (c.picks || []).indexOf(o[0]) > -1) total += o[1];
      });
    });
    return total;
  };
  PT.customName = function (c) {
    var base = D.ingredients[c.base];
    return base && base.art && base.art.bread === "piadina" ? "Piadina personalizzata" : "Panino personalizzato";
  };
  function extraPrice(p, extras) {
    var t = 0; if (!p.extras) return 0;
    p.extras.options.forEach(function (o) { if ((extras || []).indexOf(o[0]) > -1) t += o[1]; });
    return t;
  }
  PT.linePrice = function (l) {
    if (l.k === "c") return PT.customPrice(l.c);
    var p = PT.product(l.id); if (!p) return 0;
    var v = (p.variants || []).filter(function (x) { return x.id === l.v; })[0];
    return (v ? v.price : p.price) + extraPrice(p, l.x);
  };
  function lineKey(l) {
    if (l.k === "c") return "c|" + l.c.base + "|" + (l.c.picks || []).slice().sort().join(",");
    return "p|" + l.id + "|" + (l.v || "") + "|" + (l.x || []).slice().sort().join(",");
  }

  /* ---------- Riepilogo "Il mio menù" ---------- */
  var CART_KEY = "pt_mio_menu_v1";
  var names = {}; /* nomi facoltativi delle composizioni: solo in memoria, mai salvati */
  function loadCart() {
    var raw = PT.store.get(CART_KEY, []);
    if (!Array.isArray(raw)) return [];
    return raw.filter(function (l) {
      if (!l || typeof l.q !== "number" || l.q < 1) return false;
      if (l.k === "c") return l.c && D.ingredients[l.c.base];
      var p = PT.product(l.id); if (!p) return false;
      if (l.v && !(p.variants || []).some(function (v) { return v.id === l.v; })) return false;
      return true;
    }).map(function (l) { l.q = Math.min(20, Math.round(l.q)); l.key = lineKey(l); return l; });
  }
  var cart = loadCart();
  function saveCart() {
    PT.store.set(CART_KEY, cart.map(function (l) { return l.k === "c" ? { k: "c", c: { base: l.c.base, picks: l.c.picks }, q: l.q } : { k: "p", id: l.id, v: l.v || null, x: l.x || [], q: l.q }; }));
    updateCount(); renderPanel();
  }
  PT.cart = {
    lines: function () { return cart; },
    add: function (line, qty, label) {
      line.key = lineKey(line);
      var ex = cart.filter(function (l) { return l.key === line.key; })[0];
      if (ex) ex.q = Math.min(20, ex.q + (qty || 1)); else { line.q = Math.min(20, qty || 1); cart.push(line); }
      if (label) names[line.key] = label;
      saveCart();
      PT.toast((label || describeLine(line).title) + " aggiunto al tuo menù.", { label: "Apri", fn: PT.openPanel });
    },
    setQty: function (key, q) { cart.forEach(function (l) { if (l.key === key) l.q = Math.max(1, Math.min(20, q)); }); saveCart(); },
    remove: function (key) { cart = cart.filter(function (l) { return l.key !== key; }); delete names[key]; saveCart(); },
    clear: function () { cart = []; names = {}; saveCart(); },
    total: function () { return cart.reduce(function (s, l) { return s + PT.linePrice(l) * l.q; }, 0); },
    count: function () { return cart.reduce(function (s, l) { return s + l.q; }, 0); }
  };

  function describeLine(l) {
    if (l.k === "c") {
      var base = D.ingredients[l.c.base];
      var picks = (l.c.picks || []).map(function (id) { return D.ingredients[id] ? D.ingredients[id].name.toLowerCase() : id; });
      return { title: names[l.key] ? "“" + names[l.key] + "”" : PT.customName(l.c), meta: (base ? base.name : "") + (picks.length ? " · " + picks.join(", ") : " · senza farciture"), thumb: window.PTArt ? window.PTArt.custom(l.c.base, l.c.picks || []) : "" };
    }
    var p = PT.product(l.id), v = (p.variants || []).filter(function (x) { return x.id === l.v; })[0];
    var meta = [];
    if (v) meta.push(v.label);
    if (l.x && l.x.length) meta.push("salse: " + l.x.map(function (id) { return D.ingredients[id].name.toLowerCase(); }).join(", "));
    if (p.noFries) meta.push("patatine non incluse");
    return { title: p.name, meta: meta.join(" · ") || PT.category(p.cat).label, thumb: PT.media(p, l.v) };
  }

  function updateCount() {
    var n = PT.cart.count();
    PT.$$("[data-summary-count]").forEach(function (b) { b.textContent = n; b.setAttribute("data-empty", n ? "false" : "true"); });
    PT.$$("[data-summary-sr]").forEach(function (b) { b.textContent = n === 1 ? "1 prodotto" : n + " prodotti"; });
  }

  var panel, overlay, lastFocus = [];
  function ensureOverlay() {
    if (!overlay) { overlay = document.createElement("div"); overlay.className = "overlay"; overlay.hidden = true; document.body.appendChild(overlay); overlay.addEventListener("click", closeAllLayers); }
    return overlay;
  }
  function buildPanel() {
    panel = document.createElement("aside");
    panel.className = "panel"; panel.id = "mio-menu"; panel.hidden = true;
    panel.setAttribute("role", "dialog"); panel.setAttribute("aria-modal", "true"); panel.setAttribute("aria-labelledby", "panel-title");
    panel.innerHTML = '<div class="panel__grip" aria-hidden="true"></div><div class="panel__head"><h2 id="panel-title">Il mio menù</h2><button type="button" class="icon-btn" data-close-panel aria-label="Chiudi il riepilogo">' + PT.icon("close") + '</button></div>' +
      '<div class="panel__body" data-panel-body></div><div class="panel__foot" data-panel-foot></div>';
    document.body.appendChild(panel);
    panel.addEventListener("click", function (e) {
      var t = e.target.closest("button"); if (!t) return;
      if (t.hasAttribute("data-close-panel")) PT.closePanel();
      var key = t.getAttribute("data-key");
      if (t.hasAttribute("data-inc")) PT.cart.setQty(key, findLine(key).q + 1);
      if (t.hasAttribute("data-dec")) PT.cart.setQty(key, findLine(key).q - 1);
      if (t.hasAttribute("data-remove")) { PT.cart.remove(key); var first = PT.$("[data-remove]", panel) || PT.$("[data-close-panel]", panel); if (first) first.focus(); }
      if (t.hasAttribute("data-clear")) { PT.cart.clear(); PT.$("[data-close-panel]", panel).focus(); }
      if (t.hasAttribute("data-show-receipt")) showReceipt();
    });
    panel.addEventListener("keydown", trapFocus);
  }
  function findLine(key) { return cart.filter(function (l) { return l.key === key; })[0] || { q: 1 }; }
  function renderPanel() {
    if (!panel) return;
    var body = PT.$("[data-panel-body]", panel), foot = PT.$("[data-panel-foot]", panel);
    if (!cart.length) {
      body.innerHTML = '<div class="empty">' + PT.icon("list") + '<h3>Il tuo menù è vuoto</h3><p>Aggiungi panini, pizze, drink o una composizione personalizzata: ti prepari la scelta e la mostri al bancone.</p><div class="btn-row" style="justify-content:center"><a class="btn btn--primary btn--sm" href="menu.html">Guarda il menù</a><a class="btn btn--sm" href="personalizza.html">Personalizza</a></div></div>';
      foot.innerHTML = '<p class="muted" style="margin:0;font-size:.85rem">Demo: nessun ordine, consegna o pagamento online.</p>';
      return;
    }
    body.innerHTML = cart.map(function (l) {
      var d = describeLine(l), price = PT.linePrice(l);
      return '<div class="line"><div class="line__thumb" aria-hidden="true">' + d.thumb + '</div><div><p class="line__name">' + PT.esc(d.title) + '</p><p class="line__meta">' + PT.esc(d.meta) + '</p>' +
        '<div class="line__row"><div class="qty" role="group" aria-label="Quantità di ' + PT.esc(d.title) + '"><button type="button" data-dec data-key="' + l.key + '" aria-label="Diminuisci" ' + (l.q <= 1 ? "disabled" : "") + '>−</button><span aria-live="polite">' + l.q + '</span><button type="button" data-inc data-key="' + l.key + '" aria-label="Aumenta" ' + (l.q >= 20 ? "disabled" : "") + '>+</button></div>' +
        '<span class="price">' + PT.money(price * l.q) + '</span></div>' +
        '<button type="button" class="link-btn" data-remove data-key="' + l.key + '">Rimuovi</button></div></div>';
    }).join("");
    foot.innerHTML = '<div class="panel__total"><span>Totale indicativo</span><span class="tabular">' + PT.money(PT.cart.total()) + '</span></div>' +
      '<button type="button" class="btn btn--primary btn--block" data-show-receipt>Mostra riepilogo demo</button>' +
      '<div class="btn-row" style="justify-content:space-between"><a class="link-btn" href="prenota.html">Prenota un tavolo</a><button type="button" class="link-btn" data-clear>Svuota</button></div>' +
      '<p class="muted" style="margin:0;font-size:.82rem">Non è un ordine: nessuna richiesta viene inviata e non si paga online.</p>';
  }
  function showReceipt() {
    var rows = cart.map(function (l) { var d = describeLine(l); return "<li><span>" + l.q + " × " + PT.esc(d.title) + (d.meta ? '<br><small class="muted">' + PT.esc(d.meta) + "</small>" : "") + "</span><span>" + PT.money(PT.linePrice(l) * l.q) + "</span></li>"; }).join("");
    PT.modal({
      size: "sm", title: "Riepilogo dimostrativo",
      html: '<div class="modal__body"><h2 class="modal__title" id="modal-title">Riepilogo dimostrativo</h2>' +
        '<div class="notice notice--demo" style="margin:12px 0 16px">' + PT.icon("info") + '<p><strong>Nessun ordine è stato inviato.</strong> Questo riepilogo serve solo a ricordare la tua scelta: al locale si ordina al bancone o al tavolo.</p></div>' +
        '<div class="receipt"><h3>Primo Tempo Café · il mio menù</h3><ul>' + rows + '</ul><p style="display:flex;justify-content:space-between;font-weight:800;margin:0"><span>Totale indicativo</span><span>' + PT.money(PT.cart.total()) + '</span></p></div>' +
        '<p class="muted" style="font-size:.86rem;margin-top:12px">Prezzi dimostrativi. ' + PT.esc(D.allergenNote) + '</p></div>' +
        '<div class="modal__foot"><a class="btn btn--sm" href="prenota.html">Prenota un tavolo</a><button type="button" class="btn btn--primary btn--sm" data-modal-close>Ho capito</button></div>'
    });
  }
  PT.openPanel = function () {
    if (!panel) buildPanel();
    renderPanel();
    lastFocus.push(document.activeElement);
    ensureOverlay().hidden = false; panel.hidden = false;
    document.body.classList.add("is-locked");
    requestAnimationFrame(function () { overlay.classList.add("is-visible"); panel.classList.add("is-open"); PT.$("[data-close-panel]", panel).focus(); });
  };
  PT.closePanel = function () {
    if (!panel || panel.hidden) return;
    panel.classList.remove("is-open"); overlay.classList.remove("is-visible");
    setTimeout(function () { panel.hidden = true; if (!drawerOpen()) { overlay.hidden = true; document.body.classList.remove("is-locked"); } }, 230);
    var f = lastFocus.pop(); if (f && f.focus) f.focus();
  };

  /* ---------- Focus trap generico ---------- */
  function focusables(root) {
    return PT.$$('a[href], button:not([disabled]), input:not([disabled]):not([type="hidden"]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])', root)
      .filter(function (el) { return el.offsetParent !== null || el === document.activeElement; });
  }
  function trapFocus(e) {
    if (e.key !== "Tab") return;
    var f = focusables(e.currentTarget); if (!f.length) return;
    var first = f[0], last = f[f.length - 1];
    if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
    else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
  }
  PT.trapFocus = trapFocus;

  /* ---------- Modale ---------- */
  var modalStack = [];
  PT.modal = function (opts) {
    var m = document.createElement("div");
    m.className = "modal";
    m.innerHTML = '<div class="modal__backdrop" data-modal-close></div><div class="modal__dialog' + (opts.size === "sm" ? " modal__dialog--sm" : "") + '" role="dialog" aria-modal="true" aria-labelledby="modal-title">' +
      '<button type="button" class="icon-btn modal__close" data-modal-close aria-label="Chiudi">' + PT.icon("close") + '</button><div class="modal__scroll">' + opts.html + "</div></div>";
    var prev = document.activeElement;
    document.body.appendChild(m); document.body.classList.add("is-locked");
    var api = {
      el: m,
      close: function () {
        if (!m.parentNode) return;
        m.parentNode.removeChild(m);
        modalStack = modalStack.filter(function (x) { return x !== api; });
        if (!modalStack.length && (!panel || panel.hidden) && !drawerOpen()) document.body.classList.remove("is-locked");
        if (opts.onClose) opts.onClose();
        if (prev && prev.focus && document.contains(prev)) prev.focus();
      }
    };
    modalStack.push(api);
    m.addEventListener("click", function (e) { if (e.target.closest("[data-modal-close]")) api.close(); });
    PT.$(".modal__dialog", m).addEventListener("keydown", trapFocus);
    if (opts.onOpen) opts.onOpen(m, api);
    var target = PT.$("[data-autofocus]", m) || PT.$(".modal__close", m);
    setTimeout(function () { target.focus(); }, 30);
    return api;
  };

  /* ---------- Toast ---------- */
  var toastWrap;
  PT.toast = function (msg, action) {
    if (!toastWrap) { toastWrap = document.createElement("div"); toastWrap.className = "toast-wrap"; toastWrap.setAttribute("role", "status"); toastWrap.setAttribute("aria-live", "polite"); document.body.appendChild(toastWrap); }
    var t = document.createElement("div"); t.className = "toast";
    t.innerHTML = PT.icon("check") + "<p>" + PT.esc(msg) + "</p>" + (action ? '<button type="button" class="btn btn--amber btn--sm">' + PT.esc(action.label) + "</button>" : "");
    if (action) PT.$("button", t).addEventListener("click", function () { t.remove(); action.fn(); });
    toastWrap.innerHTML = ""; toastWrap.appendChild(t);
    setTimeout(function () { if (t.parentNode) t.remove(); }, 4200);
  };

  /* ---------- Card prodotto ---------- */
  PT.card = function (p) {
    var cat = PT.category(p.cat);
    var from = p.variants && p.variants.some(function (v) { return v.price !== p.variants[0].price; });
    return '<article class="food-card" data-id="' + p.id + '">' +
      '<button type="button" class="food-card__media" data-open-product="' + p.id + '" aria-label="Dettagli: ' + PT.esc(p.name) + '">' + PT.media(p) + '<span class="food-card__flags">' + PT.tagsHtml(p) + '</span></button>' +
      '<div class="food-card__body"><div class="food-card__top"><h3 class="food-card__title"><a href="menu.html?cat=' + p.cat + '&amp;piatto=' + p.id + '" data-open-product="' + p.id + '">' + PT.esc(p.name) + '</a></h3>' +
      '<span class="price">' + (from ? "<small>da </small>" : "") + PT.money(PT.minPrice(p)) + '</span></div>' +
      '<p class="food-card__ing">' + PT.esc(PT.ingredientLine(p)) + '</p><p class="food-card__desc">' + PT.esc(p.desc) + '</p>' +
      (p.noFries ? '<p class="food-card__note">Patatine non incluse</p>' : "") +
      '<div class="food-card__actions"><button type="button" class="btn btn--sm" data-open-product="' + p.id + '">Dettagli</button>' +
      '<button type="button" class="btn btn--primary btn--sm" data-quick-add="' + p.id + '" aria-label="Aggiungi ' + PT.esc(p.name) + ' al mio menù">' + PT.icon("plus") + 'Aggiungi</button></div></div></article>';
  };

  /* ---------- Dettaglio prodotto in modale ---------- */
  PT.openProduct = function (id, opts) {
    var p = PT.product(id);
    if (!p) { PT.toast("Piatto non trovato: mostriamo il menù completo."); return null; }
    var state = { v: p.variants ? p.variants[0].id : null, x: [], q: 1 };
    var cat = PT.category(p.cat);
    var serviceKey = cat.service;
    function body() {
      var inf = PT.info(p, state.v);
      var html = '<div class="modal__grid"><div class="modal__media" data-media>' + PT.media(p, state.v) + '</div><div><div class="modal__body">' +
        '<p class="eyebrow">' + PT.esc(cat.label) + '</p><h2 class="modal__title" id="modal-title">' + PT.esc(p.name) + '</h2>' +
        '<div class="tags" style="margin:8px 0 12px">' + PT.tagsHtml(p, { noAvail: true }) + '<span class="tag ' + (p.availability === "limitata" ? "tag--limited" : "") + '">' + (p.availability === "limitata" ? "Disponibilità limitata (demo)" : "Disponibile (demo)") + '</span></div>' +
        '<p>' + PT.esc(p.desc) + '</p>';
      html += '<div class="detail-section"><h3>Ingredienti</h3><p style="margin:0">' + PT.esc(PT.ingredientLine(p)) + (inf.baseName ? '<br><span class="muted" style="font-size:.9rem">Base: ' + PT.esc(inf.baseName) + (inf.dough ? " — " + PT.esc(inf.dough) : "") + '</span>' : "") + '</p></div>';
      if (p.noFries) html += '<p class="food-card__note" style="margin-top:12px">Patatine non incluse: puoi aggiungerle dalla sezione Patatine.</p>';
      if (p.variants) {
        html += '<fieldset class="option-list detail-section"><legend>' + (p.cat === "caffetteria" && p.id.indexOf("cornetto") === 0 ? "Farcitura" : "Scegli") + '</legend>' + p.variants.map(function (v) {
          return '<label class="opt"><input type="radio" name="variant" value="' + v.id + '" ' + (v.id === state.v ? "checked" : "") + '><span>' + PT.esc(v.label) + ' <em>' + PT.money(v.price) + '</em></span></label>';
        }).join("") + "</fieldset>";
      }
      if (p.extras) {
        html += '<fieldset class="option-list detail-section" data-extras><legend>' + PT.esc(p.extras.label) + ' · max ' + p.extras.max + '</legend>' + p.extras.options.map(function (o) {
          return '<label class="opt"><input type="checkbox" name="extra" value="' + o[0] + '" ' + (state.x.indexOf(o[0]) > -1 ? "checked" : "") + '><span>' + PT.esc(D.ingredients[o[0]].name) + ' <em>+' + PT.money(o[1]) + '</em></span></label>';
        }).join("") + "</fieldset>";
      }
      html += '<div class="detail-section"><h3>Allergeni (demo)</h3>' + (inf.allergens.length ? '<ul class="allergen-list">' + inf.allergens.map(function (a) { return "<li>" + PT.esc(PT.cap(a)) + "</li>"; }).join("") + "</ul>" : '<p style="margin:0 0 8px">Nessun allergene principale indicato nella ricetta demo.</p>') +
        (inf.traces.length ? '<p class="muted" style="font-size:.88rem;margin:0 0 6px">Può contenere tracce di: ' + inf.traces.join(", ") + ".</p>" : "") +
        (p.possibleTraces ? '<p class="muted" style="font-size:.88rem;margin:0 0 6px">' + PT.esc(p.possibleTraces) + "</p>" : "") +
        '<p class="muted" style="font-size:.86rem;margin:0">' + PT.esc(D.allergenNote) + '</p></div>';
      if (p.cat === "drink" && p.alcohol) html += '<div class="notice notice--match detail-section">' + PT.icon("glass") + '<p>Contiene alcol. Servito solo a maggiorenni. Bevi responsabilmente e non metterti alla guida.</p></div>';
      if (p.breakfast) html += '<p class="muted detail-section" style="font-size:.9rem">' + PT.icon("clock", "inline-ico") + ' Proposta colazione: disponibile nella fascia del mattino.</p>';
      if (serviceKey === "cucina") html += '<p class="muted" style="font-size:.88rem;margin-top:12px">Servito negli orari della cucina, indicati nella pagina <a href="locale.html#orari">Il locale</a>.</p>';
      if (p.cat === "panini" || p.cat === "piadine") html += '<p style="margin-top:14px"><a class="btn btn--sm" href="personalizza.html?ricetta=' + p.id + '">' + PT.icon("edit") + 'Personalizza questa ricetta</a></p>';
      html += '</div></div></div>';
      html += '<div class="modal__foot"><div class="qty" role="group" aria-label="Quantità"><button type="button" data-q="-1" aria-label="Diminuisci quantità">−</button><output data-qty aria-live="polite">1</output><button type="button" data-q="1" aria-label="Aumenta quantità">+</button></div>' +
        '<button type="button" class="btn btn--primary" data-add data-autofocus>' + PT.icon("plus") + 'Aggiungi · <span data-total class="tabular"></span></button></div>';
      return html;
    }
    var api = PT.modal({
      html: body(),
      onOpen: function (m) {
        function unit() { var v = (p.variants || []).filter(function (x) { return x.id === state.v; })[0]; return (v ? v.price : p.price) + extraPrice(p, state.x); }
        function refresh() {
          PT.$("[data-qty]", m).textContent = state.q;
          PT.$("[data-total]", m).textContent = PT.money(unit() * state.q);
          PT.$('[data-q="-1"]', m).disabled = state.q <= 1;
          PT.$('[data-q="1"]', m).disabled = state.q >= 20;
          if (p.extras) PT.$$('input[name="extra"]', m).forEach(function (i) { i.disabled = !i.checked && state.x.length >= p.extras.max; });
        }
        m.addEventListener("change", function (e) {
          if (e.target.name === "variant") { state.v = e.target.value; PT.$("[data-media]", m).innerHTML = PT.media(p, state.v); }
          if (e.target.name === "extra") state.x = PT.$$('input[name="extra"]:checked', m).map(function (i) { return i.value; });
          refresh();
        });
        m.addEventListener("click", function (e) {
          var q = e.target.closest("[data-q]"); if (q) { state.q = Math.max(1, Math.min(20, state.q + Number(q.getAttribute("data-q")))); refresh(); }
          if (e.target.closest("[data-add]")) { PT.cart.add({ k: "p", id: p.id, v: state.v, x: state.x.slice() }, state.q); api.close(); }
        });
        refresh();
      },
      onClose: opts && opts.onClose
    });
    return api;
  };

  /* Click globali: dettaglio, aggiunta rapida, riepilogo, avvisi demo */
  document.addEventListener("click", function (e) {
    var o = e.target.closest("[data-open-product]");
    if (o) { e.preventDefault(); PT.openProduct(o.getAttribute("data-open-product"), { onClose: PT.onProductClose }); return; }
    var q = e.target.closest("[data-quick-add]");
    if (q) { var p = PT.product(q.getAttribute("data-quick-add")); if (p) PT.cart.add({ k: "p", id: p.id, v: p.variants ? p.variants[0].id : null, x: [] }, 1); return; }
    if (e.target.closest("[data-open-summary]")) { PT.openPanel(); return; }
    var d = e.target.closest("[data-demo]");
    if (d) { e.preventDefault(); demoNotice(d.getAttribute("data-demo")); }
  });

  /* Avvisi per funzioni non attive nella demo.
     Punto di configurazione futura: SITE_DATA.info.whatsappUrl / social */
  function demoNotice(kind) {
    var txt = {
      whatsapp: ["WhatsApp non attivo nella demo", "In questa versione dimostrativa il pulsante non apre alcuna chat e non invia messaggi. Il collegamento potrà essere configurato solo con un numero autorizzato dal locale."],
      instagram: ["Profilo social non collegato", "Questa è una demo: non esiste un profilo ufficiale collegato. Il link potrà essere inserito in SITE_DATA.info.social."],
      facebook: ["Pagina social non collegata", "Questa è una demo: non esiste una pagina ufficiale collegata. Il link potrà essere inserito in SITE_DATA.info.social."],
      telefono: ["Numero non pubblicato", "Nella demo non è indicato alcun numero di telefono reale contattabile."]
    }[kind] || ["Funzione dimostrativa", "Questa funzione non è attiva nella demo."];
    PT.modal({ size: "sm", html: '<div class="modal__body"><h2 class="modal__title" id="modal-title">' + txt[0] + '</h2><div class="notice notice--demo">' + PT.icon("info") + "<p>" + txt[1] + '</p></div></div><div class="modal__foot"><span></span><button type="button" class="btn btn--primary btn--sm" data-modal-close data-autofocus>Ok</button></div>' });
  }


  /* ---------- Griglie senza buchi: l'ultima riga si allarga a tutta la larghezza ---------- */
  var fitGrids = [];
  PT.fitGrid = function (grid, opts) {
    if (!grid) return;
    opts = opts || {};
    function apply() {
      var w = grid.clientWidth || grid.parentNode.clientWidth;
      var cols = opts.compact ? (w >= 1050 ? 4 : w >= 700 ? 3 : 2) : (w >= 1050 ? 4 : w >= 740 ? 3 : w >= 500 ? 2 : 1);
      var cards = PT.$$(":scope > .food-card", grid), n = cards.length, r = n % cols;
      grid.style.gridTemplateColumns = cols > 1 ? "repeat(12, minmax(0, 1fr))" : "minmax(0, 1fr)";
      cards.forEach(function (c, i) {
        var last = r && i >= n - r;
        c.style.gridColumn = cols > 1 ? "span " + (last ? 12 / r : 12 / cols) : "";
        c.classList.toggle("food-card--wide", !!last && (12 / r) >= 2 * (12 / cols) && w >= 500);
      });
    }
    apply();
    fitGrids.push(apply);
  };
  var fitTimer;
  window.addEventListener("resize", function () { clearTimeout(fitTimer); fitTimer = setTimeout(function () { fitGrids = fitGrids.filter(function (f) { try { f(); return true; } catch (e) { return false; } }); }, 120); });
  PT.resetFitGrids = function () { fitGrids = []; };

  /* ---------- Pannello filtri: sheet su smartphone, in linea su schermi ampi ---------- */
  var sheets = [];
  PT.filterSheet = function (toggle, panelEl) {
    if (!toggle || !panelEl) return;
    var api = {
      open: function () {
        lastFocus.push(document.activeElement);
        ensureOverlay().hidden = false; panelEl.classList.add("is-open"); toggle.setAttribute("aria-expanded", "true");
        panelEl.setAttribute("role", "dialog"); panelEl.setAttribute("aria-modal", "true"); panelEl.setAttribute("aria-label", "Filtri");
        document.body.classList.add("is-locked");
        requestAnimationFrame(function () { overlay.classList.add("is-visible"); var f = PT.$("[data-filter-close]", panelEl); if (f) f.focus(); });
      },
      close: function () {
        if (!panelEl.classList.contains("is-open")) return;
        panelEl.classList.remove("is-open"); toggle.setAttribute("aria-expanded", "false");
        panelEl.removeAttribute("role"); panelEl.removeAttribute("aria-modal"); panelEl.removeAttribute("aria-label");
        overlay.classList.remove("is-visible"); setTimeout(function () { if (!drawerOpen() && (!panel || panel.hidden)) { overlay.hidden = true; document.body.classList.remove("is-locked"); } }, 200);
        var f = lastFocus.pop(); if (f && f.focus) f.focus();
      },
      isOpen: function () { return panelEl.classList.contains("is-open"); }
    };
    toggle.addEventListener("click", api.open);
    panelEl.addEventListener("click", function (e) { if (e.target.closest("[data-filter-close]")) api.close(); });
    panelEl.addEventListener("keydown", function (e) { if (api.isOpen()) trapFocus(e); });
    window.addEventListener("resize", function () { if (window.innerWidth >= 760) api.close(); });
    sheets.push(api);
    return api;
  };

  /* ---------- Header: scroll, submenu, drawer ---------- */
  var header = PT.$(".site-header");
  function onScroll() { if (header) header.classList.toggle("is-scrolled", window.scrollY > 8); }
  window.addEventListener("scroll", onScroll, { passive: true }); onScroll();

  PT.$$(".nav__subtoggle").forEach(function (btn) {
    var sub = document.getElementById(btn.getAttribute("aria-controls"));
    function set(open) { btn.setAttribute("aria-expanded", open ? "true" : "false"); sub.classList.toggle("is-open", open); }
    btn.addEventListener("click", function (e) { e.stopPropagation(); set(btn.getAttribute("aria-expanded") !== "true"); if (sub.classList.contains("is-open")) { var a = PT.$("a", sub); } });
    sub.addEventListener("keydown", function (e) {
      var links = PT.$$("a", sub), i = links.indexOf(document.activeElement);
      if (e.key === "Escape") { set(false); btn.focus(); }
      if (e.key === "ArrowDown") { e.preventDefault(); (links[i + 1] || links[0]).focus(); }
      if (e.key === "ArrowUp") { e.preventDefault(); (links[i - 1] || links[links.length - 1]).focus(); }
    });
    btn.addEventListener("keydown", function (e) { if (e.key === "ArrowDown") { e.preventDefault(); set(true); PT.$("a", sub).focus(); } if (e.key === "Escape") set(false); });
    document.addEventListener("click", function (e) { if (!btn.parentNode.contains(e.target)) set(false); });
    btn.parentNode.addEventListener("focusout", function (e) { if (!btn.parentNode.contains(e.relatedTarget)) set(false); });
  });

  var drawer = document.getElementById("drawer");
  var burger = PT.$(".burger");
  function drawerOpen() { return drawer && !drawer.hidden; }
  function openDrawer() {
    lastFocus.push(document.activeElement);
    ensureOverlay().hidden = false; drawer.hidden = false;
    document.body.classList.add("is-locked"); burger.setAttribute("aria-expanded", "true");
    requestAnimationFrame(function () { overlay.classList.add("is-visible"); drawer.classList.add("is-open"); PT.$("[data-close-drawer]", drawer).focus(); });
  }
  function closeDrawer() {
    if (!drawerOpen()) return;
    drawer.classList.remove("is-open"); overlay.classList.remove("is-visible"); burger.setAttribute("aria-expanded", "false");
    setTimeout(function () { drawer.hidden = true; if (!panel || panel.hidden) { overlay.hidden = true; document.body.classList.remove("is-locked"); } }, 230);
    var f = lastFocus.pop(); if (f && f.focus) f.focus();
  }
  if (drawer && burger) {
    burger.addEventListener("click", openDrawer);
    drawer.addEventListener("keydown", trapFocus);
    drawer.addEventListener("click", function (e) {
      if (e.target.closest("[data-close-drawer]")) closeDrawer();
      var tg = e.target.closest("[data-drawer-toggle]");
      if (tg) { var s = document.getElementById(tg.getAttribute("aria-controls")); var open = tg.getAttribute("aria-expanded") !== "true"; tg.setAttribute("aria-expanded", open); s.hidden = !open; }
      if (e.target.closest("a[href]") && !e.target.closest("[data-demo]")) { drawer.hidden = true; drawer.classList.remove("is-open"); overlay.hidden = true; overlay.classList.remove("is-visible"); document.body.classList.remove("is-locked"); lastFocus.pop(); }
      if (e.target.closest("[data-open-summary]")) { drawer.hidden = true; drawer.classList.remove("is-open"); lastFocus.pop(); }
    });
    window.addEventListener("resize", function () { if (window.innerWidth >= 1180 && drawerOpen()) closeDrawer(); });
  }
  function closeAllLayers() { sheets.forEach(function (s) { s.close(); }); if (panel && !panel.hidden) PT.closePanel(); if (drawerOpen()) closeDrawer(); }
  document.addEventListener("keydown", function (e) {
    if (e.key !== "Escape") return;
    if (modalStack.length) { modalStack[modalStack.length - 1].close(); return; }
    closeAllLayers();
  });

  /* ---------- Orari dinamici (solo indicazione del giorno, nessun contatore live) ---------- */
  var today = new Date().getDay(), H = D.hours;
  PT.$$("[data-today-hours]").forEach(function (el) {
    var bar = H.bar[today], k = H.cucina[today];
    var c = function (x) { return String(x).replace(/ – /g, "–").replace(/ · /g, " / "); };
    el.textContent = bar ? "Oggi " + H.days[today].slice(0, 3).toLowerCase() + " · bar " + c(bar) + " · cucina " + c(k) : "Oggi " + H.days[today].toLowerCase() + ": chiuso (orari demo)";
  });
  PT.$$("[data-hours-mini]").forEach(function (el) {
    var order = [2, 3, 4, 5, 6, 0];
    el.innerHTML = '<div><dt>Mar – Gio</dt><dd>Bar ' + H.bar[2] + '</dd></div><div><dt>Ven – Sab</dt><dd>Bar fino all\'01:00</dd></div><div><dt>Domenica</dt><dd>Bar ' + H.bar[0] + '</dd></div><div><dt>Cucina</dt><dd>' + H.cucina[2] + '</dd></div><div><dt>Lunedì</dt><dd>Chiuso</dd></div>';
  });
  PT.$$("[data-year]").forEach(function (el) { el.textContent = new Date().getFullYear(); });
  PT.$$("[data-info-email]").forEach(function (el) { el.textContent = D.info.email; });
  PT.$$("[data-info-address]").forEach(function (el) { el.textContent = D.info.address; });

  /* ---------- Accordion ---------- */
  PT.$$("[data-accordion]").forEach(function (acc) {
    acc.addEventListener("click", function (e) {
      var b = e.target.closest(".acc-btn"); if (!b) return;
      var open = b.getAttribute("aria-expanded") !== "true";
      b.setAttribute("aria-expanded", open ? "true" : "false");
      document.getElementById(b.getAttribute("aria-controls")).hidden = !open;
    });
  });

  /* ---------- Comparsa sobria degli elementi ---------- */
  PT.reveal = function (root) {
    var els = PT.$$(".reveal:not(.is-in)", root);
    if (!("IntersectionObserver" in window) || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) { if (en.isIntersecting) { en.target.classList.add("is-in"); en.target.classList.remove("is-waiting"); io.unobserve(en.target); } });
    }, { rootMargin: "0px 0px -8% 0px" });
    els.forEach(function (el) {
      var r = el.getBoundingClientRect();
      if (r.top < window.innerHeight) return; /* già visibile: niente animazione */
      el.classList.add("is-waiting"); io.observe(el);
    });
    /* sicurezza: se qualcosa va storto, mostra tutto dopo 2,5 s */
    setTimeout(function () { PT.$$(".reveal.is-waiting").forEach(function (el) { el.classList.remove("is-waiting"); }); }, 2500);
  };

  /* ---------- Date sport demo ---------- */
  PT.sportDate = function (ev) {
    var anchor = D.sport.anchor === "today" || !D.sport.anchor ? new Date() : new Date(D.sport.anchor + "T12:00:00");
    if (isNaN(anchor)) anchor = new Date();
    var d = new Date(anchor.getFullYear(), anchor.getMonth(), anchor.getDate() + ev.dayOffset);
    var t = String(ev.time || "20:00").split(":");
    d.setHours(Number(t[0]) || 0, Number(t[1]) || 0, 0, 0);
    return d;
  };
  PT.sportStatus = function (ev) {
    var start = PT.sportDate(ev), end = new Date(start.getTime() + (ev.duration || 110) * 60000), now = new Date();
    if (now > end) return { id: "finito", label: "Concluso" };
    if (now >= start) return { id: "corso", label: "In corso secondo orario demo" };
    return { id: "futuro", label: "In programma" };
  };
  PT.dateLabel = function (d, opts) {
    return new Intl.DateTimeFormat("it-IT", opts || { weekday: "long", day: "numeric", month: "long" }).format(d);
  };
  PT.compLabel = function (id) { var c = D.sport.competitions.filter(function (x) { return x.id === id; })[0]; return c ? c.label : id; };
  PT.sportLabel = function (id) { var c = D.sport.sports.filter(function (x) { return x.id === id; })[0]; return c ? c.label : id; };
  PT.matchTitle = function (ev) { return ev.away ? ev.home + " – " + ev.away : ev.home; };
  PT.sportEvents = function () {
    return D.sport.events.slice().sort(function (a, b) { return PT.sportDate(a) - PT.sportDate(b); });
  };

  updateCount();
  document.addEventListener("DOMContentLoaded", function () { PT.reveal(); });
  if (document.readyState !== "loading") PT.reveal();
})();
