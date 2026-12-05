/* Primo Tempo Café — menu.js: categorie, ricerca, filtri combinabili, dettaglio in modale */
(function () {
  "use strict";
  var D = window.SITE_DATA, PT = window.PT;
  if (!D || !PT) return;

  var FILTERS = {
    vegetariano: { label: "Vegetariano", icon: "leaf", test: function (inf) { return inf.vegetarian; } },
    vegano:      { label: "Vegano", icon: "sprout", test: function (inf) { return inf.vegan; } },
    piccante:    { label: "Piccante", icon: "flame", test: function (inf) { return inf.spicy; } },
    alcolico:    { label: "Alcolico", icon: "glass", test: function (inf) { return inf.alcohol; }, excl: "analcolico" },
    analcolico:  { label: "Analcolico", icon: "noglass", test: function (inf) { return !inf.alcohol; }, excl: "alcolico" }
  };
  var COMPACT = ["caffetteria", "bibite", "drink"];
  var catIds = D.categories.map(function (c) { return c.id; });

  var prm = PT.params();
  var state = {
    cat: catIds.indexOf(prm.get("cat")) > -1 ? prm.get("cat") : "tutto",
    q: (prm.get("q") || "").slice(0, 60),
    f: (prm.get("f") || "").split(",").filter(function (x) { return FILTERS[x]; })
  };
  if (state.f.indexOf("alcolico") > -1 && state.f.indexOf("analcolico") > -1) state.f = state.f.filter(function (x) { return x !== "analcolico"; });

  var els = {
    cats: PT.$("[data-cats]"), results: PT.$("[data-results]"), empty: PT.$("[data-empty-state]"), count: PT.$("[data-count]"),
    search: PT.$("#menu-search"), diet: PT.$("[data-diet-filters]"), help: PT.$("[data-filter-help]"),
    fcount: PT.$("[data-filter-count]")
  };
  PT.filterSheet(PT.$("[data-filter-toggle]"), PT.$("[data-filter-panel]"));

  function norm(s) { return String(s || "").toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, ""); }
  function searchText(p) { return norm([p.name, p.desc, PT.category(p.cat).label].concat(PT.info(p).names).join(" ")); }
  var index = {};
  D.products.forEach(function (p) { index[p.id] = searchText(p); });

  function relevantFilters() {
    if (state.cat === "tutto") {
      var all = []; D.categories.forEach(function (c) { c.filters.forEach(function (f) { if (all.indexOf(f) < 0) all.push(f); }); }); return all;
    }
    return PT.category(state.cat).filters;
  }
  function matches(p) {
    if (state.cat !== "tutto" && p.cat !== state.cat) return false;
    if (state.q) {
      var words = norm(state.q).split(/\s+/).filter(Boolean);
      if (!words.every(function (w) { return index[p.id].indexOf(w) > -1; })) return false;
    }
    var active = state.f.filter(function (f) { return relevantFilters().indexOf(f) > -1; });
    if (!active.length) return true;
    var catFilters = PT.category(p.cat).filters;
    var applicable = active.filter(function (f) { return catFilters.indexOf(f) > -1; });
    if (!applicable.length) return false; /* filtro non pertinente per questa categoria */
    var inf = PT.info(p);
    return applicable.every(function (f) { return FILTERS[f].test(inf); });
  }

  function renderCats() {
    var counts = { tutto: 0 };
    D.products.forEach(function (p) { counts[p.cat] = (counts[p.cat] || 0) + 1; counts.tutto++; });
    var chips = [{ id: "tutto", label: "Tutto" }].concat(D.categories);
    els.cats.innerHTML = chips.map(function (c) {
      return '<button type="button" class="chip" data-cat="' + c.id + '" aria-pressed="' + (state.cat === c.id) + '">' + PT.esc(c.label) + ' <span class="chip__n">' + counts[c.id] + "</span></button>";
    }).join("");
  }
  function renderFilters() {
    var rel = relevantFilters();
    state.f = state.f.filter(function (f) { return rel.indexOf(f) > -1; });
    els.diet.innerHTML = rel.length ? rel.map(function (f) {
      return '<button type="button" class="chip" data-filter="' + f + '" aria-pressed="' + (state.f.indexOf(f) > -1) + '">' + PT.icon(FILTERS[f].icon) + FILTERS[f].label + "</button>";
    }).join("") : '<span class="muted" style="font-size:.9rem">Nessun filtro per questa categoria</span>';
    els.help.textContent = state.cat === "tutto" && state.f.length ? "In “Tutto” ogni filtro vale solo per le categorie pertinenti (es. Alcolico solo per Birre e drink)." : (state.f.indexOf("vegetariano") > -1 || state.f.indexOf("vegano") > -1 ? "Alcuni formaggi possono essere prodotti con caglio animale: chiedi al personale." : "");
    els.fcount.textContent = state.f.length; els.fcount.setAttribute("data-empty", state.f.length ? "false" : "true");
  }

  function serviceNote(c) {
    var t = new Date().getDay(), H = D.hours;
    if (c.service === "cucina") return PT.icon("clock") + "Cucina: " + (H.cucina[t] ? "oggi " + H.cucina[t] : "oggi chiusa");
    if (c.id === "caffetteria") return PT.icon("clock") + "Colazione: " + (H.colazione[t] ? "oggi " + H.colazione[t] : "oggi chiuso") + " · caffetteria tutto il giorno";
    return PT.icon("clock") + "Bar: " + (H.bar[t] ? "oggi " + H.bar[t] : "oggi chiuso");
  }

  function render() {
    PT.resetFitGrids();
    var groups = D.categories.map(function (c) { return { c: c, items: D.products.filter(function (p) { return p.cat === c.id && matches(p); }) }; }).filter(function (g) { return g.items.length; });
    var total = groups.reduce(function (s, g) { return s + g.items.length; }, 0);
    els.results.innerHTML = groups.map(function (g) {
      return '<section class="menu-group" id="cat-' + g.c.id + '" aria-labelledby="h-' + g.c.id + '"><div class="menu-group__head"><h2 id="h-' + g.c.id + '">' + PT.esc(g.c.label) + '</h2><div class="menu-group__meta"><span>' + serviceNote(g.c) + "</span><span>" + g.items.length + (g.items.length === 1 ? " proposta" : " proposte") + "</span></div></div>" +
        (g.c.note ? '<p class="menu-group__note">' + PT.esc(g.c.note) + "</p>" : "") +
        '<div class="food-grid' + (COMPACT.indexOf(g.c.id) > -1 ? " food-grid--compact" : "") + '" data-grid="' + g.c.id + '">' + g.items.map(PT.card).join("") + "</div></section>";
    }).join("");
    PT.$$("[data-grid]", els.results).forEach(function (gr) { PT.fitGrid(gr, { compact: COMPACT.indexOf(gr.getAttribute("data-grid")) > -1 }); });
    els.empty.hidden = total > 0;
    var filtered = state.q || state.f.length || state.cat !== "tutto";
    els.count.textContent = total === 0 ? "Nessun risultato" : total + (total === 1 ? " proposta" : " proposte") + (state.cat !== "tutto" ? " in " + PT.category(state.cat).label : "") + (state.q ? " per “" + state.q + "”" : "");
    PT.$$(".results-bar [data-reset]").forEach(function (b) { b.hidden = !filtered; });
    PT.$$("[data-filter-apply]").forEach(function (b) { b.textContent = total ? "Mostra " + total + (total === 1 ? " risultato" : " risultati") : "Nessun risultato"; });
    syncUrl();
  }

  function syncUrl() {
    try {
      var p = new URLSearchParams();
      if (state.cat !== "tutto") p.set("cat", state.cat);
      if (state.q) p.set("q", state.q);
      if (state.f.length) p.set("f", state.f.join(","));
      var openId = currentModalId ? "&piatto=" + currentModalId : "";
      var qs = p.toString();
      history.replaceState(null, "", window.location.pathname + (qs || openId ? "?" + qs + (qs ? openId : openId.slice(1)) : ""));
    } catch (e) { /* file:// o browser senza History API: nessun problema */ }
  }

  function resetAll() {
    state.q = ""; state.f = []; state.cat = "tutto"; els.search.value = "";
    renderCats(); renderFilters(); render();
  }

  /* Eventi */
  els.cats.addEventListener("click", function (e) {
    var b = e.target.closest("[data-cat]"); if (!b) return;
    state.cat = b.getAttribute("data-cat");
    renderCats(); renderFilters(); render();
    b = PT.$('[data-cat="' + state.cat + '"]', els.cats);
    if (b) { b.focus(); if (b.scrollIntoView) b.scrollIntoView({ block: "nearest", inline: "center" }); }
    var top = PT.$(".menu-results"); if (top && window.scrollY > top.offsetTop) window.scrollTo({ top: top.offsetTop - 70, behavior: "smooth" });
  });
  els.diet.addEventListener("click", function (e) {
    var b = e.target.closest("[data-filter]"); if (!b) return;
    var f = b.getAttribute("data-filter"), i = state.f.indexOf(f);
    if (i > -1) state.f.splice(i, 1); else { state.f.push(f); if (FILTERS[f].excl) state.f = state.f.filter(function (x) { return x !== FILTERS[f].excl; }); }
    renderFilters(); render();
    var nb = PT.$('[data-filter="' + f + '"]', els.diet); if (nb) nb.focus();
  });
  var timer;
  els.search.value = state.q;
  els.search.addEventListener("input", function () { clearTimeout(timer); timer = setTimeout(function () { state.q = els.search.value.trim().slice(0, 60); render(); }, 160); });
  els.search.addEventListener("search", function () { state.q = els.search.value.trim(); render(); });
  els.search.addEventListener("keydown", function (e) { if (e.key === "Enter") { e.preventDefault(); els.search.blur(); } });
  document.addEventListener("click", function (e) { if (e.target.closest("[data-reset]")) { resetAll(); } });

  /* Dettaglio da URL (?piatto=id) */
  var currentModalId = null;
  PT.onProductClose = function () { currentModalId = null; syncUrl(); };
  document.addEventListener("click", function (e) { var o = e.target.closest("[data-open-product]"); if (o) { currentModalId = o.getAttribute("data-open-product"); setTimeout(syncUrl, 0); } }, true);

  renderCats(); renderFilters(); render();
  var pid = prm.get("piatto");
  if (pid) {
    if (PT.product(pid)) { currentModalId = pid; PT.openProduct(pid, { onClose: PT.onProductClose }); }
    else PT.toast("Il piatto richiesto non esiste: ecco il menù completo.");
  }
  if (prm.get("cat") && catIds.indexOf(prm.get("cat")) < 0) PT.toast("Categoria non trovata: mostriamo tutto il menù.");
})();
