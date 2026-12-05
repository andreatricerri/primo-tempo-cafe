/* Primo Tempo Café — personalizza.js: configuratore panino/piadina */
(function () {
  "use strict";
  var D = window.SITE_DATA, PT = window.PT;
  if (!D || !PT || !PT.$("[data-builder]")) return;

  var STEPS = D.configurator.steps;
  var LAST = STEPS.length; /* indice del riepilogo */
  var priceOf = {};
  STEPS.forEach(function (s) { s.options.forEach(function (o) { priceOf[o[0]] = o[1]; }); });
  var BREAD_COLOR = { "panino-classico": "#E3A857", "panino-integrale": "#9C6B3E", "piadina-classica": "#EED3A0", "piadina-vegana": "#E7CF9A" };

  var state = { step: 0, base: "panino-classico", picks: { farcitura: [], formaggio: [], verdura: [], salsa: [] }, recipe: null, name: "", msg: "" };
  var el = {
    start: PT.$("[data-start]"), note: PT.$("[data-recipe-note]"), stepper: PT.$("[data-stepper]"), panel: PT.$("[data-step-panel]"),
    prev: PT.$("[data-prev]"), next: PT.$("[data-next]"), art: PT.$("[data-preview-art]"), total: PT.$("[data-total]"),
    compare: PT.$("[data-compare]"), list: PT.$("[data-preview-list]"), add: PT.$("[data-add-custom]"),
    barTotal: PT.$("[data-bar-total]"), barNext: PT.$("[data-bar-next]")
  };

  function allPicks() { return [].concat(state.picks.farcitura, state.picks.formaggio, state.picks.verdura, state.picks.salsa); }
  function config() { return { base: state.base, picks: allPicks() }; }
  function total() { return PT.customPrice(config()); }
  function ingName(id) { return D.ingredients[id] ? D.ingredients[id].name : id; }

  /* Ricette di partenza: solo panini e piadine */
  var recipes = D.products.filter(function (p) { return p.cat === "panini" || p.cat === "piadine"; });
  el.start.innerHTML = '<option value="">Da zero</option>' + ["panini", "piadine"].map(function (c) {
    return '<optgroup label="' + PT.category(c).label + '">' + recipes.filter(function (p) { return p.cat === c; }).map(function (p) { return '<option value="' + p.id + '">' + PT.esc(p.name) + " — " + PT.money(p.price) + "</option>"; }).join("") + "</optgroup>";
  }).join("");

  function loadRecipe(id) {
    var p = PT.product(id);
    if (!p || (p.cat !== "panini" && p.cat !== "piadine")) return false;
    state.recipe = p; state.base = p.base;
    state.picks = { farcitura: [], formaggio: [], verdura: [], salsa: [] };
    var excluded = [];
    p.ingredients.forEach(function (ing) {
      var placed = false;
      STEPS.forEach(function (s) {
        if (s.id === "base" || placed) return;
        if (s.options.some(function (o) { return o[0] === ing; }) && state.picks[s.id].length < s.max) { state.picks[s.id].push(ing); placed = true; }
      });
      if (!placed) excluded.push(ingName(ing).toLowerCase());
    });
    el.note.hidden = false;
    el.note.innerHTML = "Partenza: <strong>" + PT.esc(p.name) + "</strong>. Si applica il listino personalizzazione, non uno sconto automatico per gli ingredienti tolti." + (excluded.length ? " Non personalizzabile e quindi non incluso: " + PT.esc(excluded.join(", ")) + "." : "");
    el.start.value = p.id;
    return true;
  }
  function resetAll(keepRecipe) {
    state.base = "panino-classico"; state.picks = { farcitura: [], formaggio: [], verdura: [], salsa: [] }; state.step = 0; state.name = ""; state.msg = "";
    if (!keepRecipe) { state.recipe = null; el.start.value = ""; el.note.hidden = true; }
    try { history.replaceState(null, "", window.location.pathname); } catch (e) {}
  }

  function stepCount(i) {
    if (i === 0) return D.ingredients[state.base] ? "✓" : "—";
    if (i === LAST) return "";
    var s = STEPS[i]; return state.picks[s.id].length + "/" + s.max;
  }
  function renderStepper() {
    var titles = STEPS.map(function (s) { return s.title; }).concat(["Riepilogo"]);
    el.stepper.innerHTML = titles.map(function (t, i) {
      var cur = i === state.step, c = stepCount(i);
      var done = i < LAST && i !== state.step && (i === 0 || state.picks[STEPS[i].id].length > 0);
      return '<li><button type="button" data-goto="' + i + '"' + (cur ? ' aria-current="step"' : "") + ' class="' + (done ? "is-done" : "") + '"><span class="n">' + (i + 1) + "</span><span>" + t + (c ? ' <span class="c">' + c + "</span>" : "") + "</span></button></li>";
    }).join("");
    var curBtn = PT.$('[aria-current="step"]', el.stepper);
    if (curBtn && curBtn.scrollIntoView && el.stepper.scrollWidth > el.stepper.clientWidth) {
      var l = curBtn.parentNode.offsetLeft - 12; el.stepper.scrollTo({ left: l, behavior: "smooth" });
    }
  }

  function optionButton(s, id, price, selected, disabled) {
    var ing = D.ingredients[id], col = s.id === "base" ? BREAD_COLOR[id] : (ing.art && ing.art.color) || "#ccc";
    var extra = "";
    if (s.id === "base") extra = '<span class="ing-btn__price">' + PT.money(price) + " · " + (ing.diet === "vegan" ? "vegana" : ing.diet === "animal" ? "con strutto" : "") + "</span>";
    else extra = '<span class="ing-btn__price">+' + PT.money(price) + (ing.spicy ? " · piccante" : "") + "</span>";
    return '<button type="button" class="ing-btn' + (s.id === "base" ? " ing-btn--base" : "") + '" data-opt="' + id + '" ' + (s.id === "base" ? 'role="radio" aria-checked="' + selected + '"' : 'aria-pressed="' + selected + '"') + (disabled ? ' aria-disabled="true"' : "") + '>' +
      '<span class="ing-btn__dot" style="background:' + col + '">' + PT.icon("check") + '</span><span><span class="ing-btn__name">' + PT.esc(ing.name) + "</span>" + extra + "</span></button>";
  }

  function renderPanel(focus) {
    var html;
    if (state.step < LAST) {
      var s = STEPS[state.step];
      var chosen = s.id === "base" ? [state.base] : state.picks[s.id];
      var full = s.id !== "base" && chosen.length >= s.max;
      var dots = s.id === "base" ? "" : '<span class="limit" aria-label="' + chosen.length + " su " + s.max + ' selezionati"><span class="limit__dots" aria-hidden="true">' + Array.apply(null, Array(s.max)).map(function (_, i) { return '<i class="' + (i < chosen.length ? "on" : "") + '"></i>'; }).join("") + "</span>" + chosen.length + "/" + s.max + "</span>";
      html = '<div class="step-panel__head"><h2 id="step-title">' + (state.step + 1) + ". " + s.title + "</h2>" + dots + "</div>" +
        '<p class="hint">' + s.hint + (s.id === "base" ? " Allergeni della base: " + PT.esc(D.ingredients[state.base].allergens.join(", ")) + "." : "") + "</p>" +
        '<div class="opt-grid' + (s.id === "base" ? " opt-grid--base" : "") + '" ' + (s.id === "base" ? 'role="radiogroup" aria-labelledby="step-title"' : 'role="group" aria-labelledby="step-title"') + ">" +
        s.options.map(function (o) { var sel = chosen.indexOf(o[0]) > -1; return optionButton(s, o[0], o[1], sel, full && !sel); }).join("") + "</div>" +
        (s.id === "base" ? '<p class="hint" style="margin:12px 0 0">Impasto: ' + PT.esc(D.ingredients[state.base].dough) + ".</p>" : "") +
        '<p class="limit-msg" role="status">' + PT.esc(state.msg) + "</p>";
    } else {
      var rows = STEPS.map(function (s, i) {
        var v = s.id === "base" ? ingName(state.base) : (state.picks[s.id].length ? state.picks[s.id].map(ingName).join(", ") : "Nessuna scelta");
        return "<div><dt>" + s.title + "</dt><dd>" + PT.esc(v) + ' <button type="button" class="link-btn" data-goto="' + i + '" aria-label="Modifica ' + s.title + '">Modifica</button></dd></div>';
      }).join("");
      var inf = PT.info({ base: state.base, ingredients: allPicks() });
      html = '<div class="summary-step"><div class="step-panel__head"><h2 id="step-title">6. Riepilogo</h2><span class="price">' + PT.money(total()) + "</span></div>" +
        "<dl>" + rows + "</dl>" +
        '<div class="tags" style="margin-bottom:14px">' + (inf.vegan ? '<span class="tag tag--vegan">' + PT.icon("sprout") + "Vegano</span>" : inf.vegetarian ? '<span class="tag tag--veg">' + PT.icon("leaf") + "Vegetariano</span>" : "") + (inf.spicy ? '<span class="tag tag--spicy">' + PT.icon("flame") + "Piccante</span>" : "") + "</div>" +
        '<p class="muted" style="font-size:.9rem">Allergeni (demo): ' + (inf.allergens.length ? PT.esc(inf.allergens.join(", ")) : "nessuno indicato") + ". " + PT.esc(D.allergenNote) + "</p>" +
        '<div class="field" style="margin:16px 0"><label for="custom-name">Dai un nome alla tua composizione (facoltativo)</label><input class="input" id="custom-name" type="text" maxlength="40" autocomplete="off" value="' + PT.esc(state.name) + '" placeholder="Es. Il mio derby"><p class="hint">Resta solo in questa pagina: non viene salvato e non serve inserire il tuo nome.</p></div>' +
        '<div class="btn-row"><button type="button" class="btn btn--primary" data-add-final>' + PT.icon("plus") + "Aggiungi al mio menù · " + PT.money(total()) + '</button><button type="button" class="btn" data-reset-builder>' + PT.icon("reset") + "Ricomincia</button></div>" +
        '<p class="limit-msg" role="status">' + PT.esc(state.msg) + "</p></div>";
    }
    el.panel.innerHTML = html;
    el.prev.disabled = state.step === 0;
    el.next.innerHTML = state.step < LAST ? (state.step === LAST - 1 ? "Vai al riepilogo " : "Avanti ") + PT.icon("arrow") : PT.icon("plus") + "Aggiungi al mio menù";
    el.barNext.textContent = state.step < LAST ? (state.step === LAST - 1 ? "Riepilogo" : "Avanti: " + (STEPS[state.step + 1] ? STEPS[state.step + 1].title : "")) : "Aggiungi";
    if (focus) el.panel.focus({ preventScroll: true });
  }

  function renderPreview() {
    var t = total();
    el.art.innerHTML = window.PTArt ? window.PTArt.custom(state.base, allPicks(), "Anteprima illustrata: " + ingName(state.base) + (allPicks().length ? " con " + allPicks().map(ingName).join(", ") : "")) : "";
    el.total.textContent = PT.money(t);
    el.barTotal.textContent = PT.money(t);
    if (state.recipe) {
      var diff = t - state.recipe.price;
      el.compare.hidden = false;
      el.compare.textContent = "Ricetta pronta “" + state.recipe.name + "”: " + PT.money(state.recipe.price) + ". Listino personalizzazione applicato (" + (diff === 0 ? "stesso prezzo" : (diff > 0 ? "+" : "−") + PT.money(Math.abs(diff))) + ").";
    } else el.compare.hidden = true;
    var lines = ['<li><span>' + PT.esc(ingName(state.base)) + "</span><span>" + PT.money(priceOf[state.base]) + "</span></li>"];
    allPicks().forEach(function (id) { lines.push("<li><span>" + PT.esc(ingName(id)) + "</span><span>+" + PT.money(priceOf[id]) + "</span></li>"); });
    if (!allPicks().length) lines.push('<li class="is-empty">Aggiungi farciture, formaggi, verdure o salse.</li>');
    el.list.innerHTML = lines.join("");
  }

  function renderAll(focus) { renderStepper(); renderPanel(focus); renderPreview(); }

  function go(i) { state.step = Math.max(0, Math.min(LAST, i)); state.msg = ""; renderAll(true); var top = PT.$(".builder"); if (top && top.getBoundingClientRect().top < 0) top.scrollIntoView({ behavior: "smooth", block: "start" }); }

  function addToMenu() {
    var input = PT.$("#custom-name");
    if (input) state.name = input.value.trim().slice(0, 40);
    PT.cart.add({ k: "c", c: config() }, 1, state.name || null);
    state.msg = "Aggiunto al tuo menù. Puoi comporne un altro o aprire il riepilogo.";
    if (state.step === LAST) renderPanel(false);
  }

  /* Eventi */
  el.panel.addEventListener("click", function (e) {
    var b = e.target.closest("[data-opt]");
    if (b) {
      var id = b.getAttribute("data-opt"), s = STEPS[state.step];
      if (s.id === "base") { state.base = id; state.msg = ""; }
      else {
        var arr = state.picks[s.id], i = arr.indexOf(id);
        if (i > -1) { arr.splice(i, 1); state.msg = ""; }
        else if (arr.length >= s.max) { state.msg = "Hai già scelto " + s.max + " " + s.title.toLowerCase() + ": togline uno per cambiarlo."; }
        else { arr.push(id); state.msg = arr.length === s.max ? "Limite raggiunto per " + s.title.toLowerCase() + "." : ""; }
      }
      renderAll(false);
      var nb = PT.$('[data-opt="' + id + '"]', el.panel); if (nb) nb.focus();
      return;
    }
    var g = e.target.closest("[data-goto]"); if (g) { go(Number(g.getAttribute("data-goto"))); return; }
    if (e.target.closest("[data-add-final]")) addToMenu();
  });
  el.panel.addEventListener("input", function (e) { if (e.target.id === "custom-name") state.name = e.target.value.slice(0, 40); });
  el.stepper.addEventListener("click", function (e) { var g = e.target.closest("[data-goto]"); if (g) go(Number(g.getAttribute("data-goto"))); });
  el.prev.addEventListener("click", function () { go(state.step - 1); });
  el.next.addEventListener("click", function () { if (state.step < LAST) go(state.step + 1); else addToMenu(); });
  el.barNext.addEventListener("click", function () { if (state.step < LAST) go(state.step + 1); else addToMenu(); });
  el.add.addEventListener("click", addToMenu);
  document.addEventListener("click", function (e) { if (e.target.closest("[data-reset-builder]")) { resetAll(false); renderAll(true); PT.toast("Composizione azzerata."); } });
  el.start.addEventListener("change", function () {
    if (el.start.value) { loadRecipe(el.start.value); state.step = 0; try { history.replaceState(null, "", "?ricetta=" + el.start.value); } catch (e) {} }
    else resetAll(false);
    state.msg = ""; renderAll(false);
  });

  /* Avvio da URL */
  var r = PT.params().get("ricetta");
  if (r && !loadRecipe(r)) { PT.toast("Ricetta non trovata: parti da zero."); try { history.replaceState(null, "", window.location.pathname); } catch (e) {} }
  renderAll(false);
})();
