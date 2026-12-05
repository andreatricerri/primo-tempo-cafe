/* Primo Tempo Café — sport.js: palinsesto dimostrativo con filtri */
(function () {
  "use strict";
  var D = window.SITE_DATA, PT = window.PT;
  if (!D || !PT || !PT.$("[data-schedule]")) return;

  var PERIODS = [
    { id: "settimana", label: "Prossimi 7 giorni" }, { id: "oggi", label: "Oggi" },
    { id: "futuri", label: "Tutti i prossimi" }, { id: "conclusi", label: "Conclusi" }
  ];
  var prm = PT.params();
  var state = {
    period: PERIODS.some(function (p) { return p.id === prm.get("periodo"); }) ? prm.get("periodo") : "settimana",
    sport: D.sport.sports.some(function (s) { return s.id === prm.get("sport"); }) ? prm.get("sport") : "tutti",
    comp: D.sport.competitions.some(function (c) { return c.id === prm.get("comp"); }) ? prm.get("comp") : ""
  };
  var el = { dates: PT.$("[data-date-chips]"), sports: PT.$("[data-sport-chips]"), comp: PT.$("[data-comp]"), list: PT.$("[data-schedule]"), empty: PT.$("[data-empty-state]"), count: PT.$("[data-count]"), fcount: PT.$("[data-filter-count]") };
  PT.filterSheet(PT.$("[data-filter-toggle]"), PT.$("[data-filter-panel]"));

  function sameDay(a, b) { return a.getFullYear() === b.getFullYear() && a.getMonth() === b.getMonth() && a.getDate() === b.getDate(); }
  function inPeriod(ev) {
    var st = PT.sportStatus(ev).id, d = PT.sportDate(ev), now = new Date();
    if (state.period === "conclusi") return st === "finito";
    if (st === "finito") return false;
    if (state.period === "oggi") return sameDay(d, now);
    if (state.period === "settimana") { var lim = new Date(now.getFullYear(), now.getMonth(), now.getDate() + 7, 23, 59); return d <= lim; }
    return true;
  }
  function matches(ev) {
    if (state.sport !== "tutti" && ev.sport !== state.sport) return false;
    if (state.comp && ev.competition !== state.comp) return false;
    return inPeriod(ev);
  }

  function renderControls() {
    el.dates.innerHTML = PERIODS.map(function (p) { return '<button type="button" class="chip" data-period="' + p.id + '" aria-pressed="' + (state.period === p.id) + '">' + p.label + "</button>"; }).join("");
    el.sports.innerHTML = [{ id: "tutti", label: "Tutti" }].concat(D.sport.sports).map(function (s) {
      return '<button type="button" class="chip" data-sport="' + s.id + '" aria-pressed="' + (state.sport === s.id) + '">' + (s.id !== "tutti" ? PT.sportIcon(s.id) : "") + s.label + "</button>";
    }).join("");
    var comps = D.sport.competitions.filter(function (c) { return state.sport === "tutti" || c.sport === state.sport; });
    if (state.comp && !comps.some(function (c) { return c.id === state.comp; })) state.comp = "";
    el.comp.innerHTML = '<option value="">Tutte le competizioni</option>' + comps.map(function (c) { return '<option value="' + c.id + '"' + (state.comp === c.id ? " selected" : "") + ">" + PT.esc(c.label) + "</option>"; }).join("");
    var n = (state.sport !== "tutti" ? 1 : 0) + (state.comp ? 1 : 0);
    el.fcount.textContent = n; el.fcount.setAttribute("data-empty", n ? "false" : "true");
  }

  function row(ev) {
    var st = PT.sportStatus(ev), d = PT.sportDate(ev);
    return '<li class="match is-' + st.id + '"><div class="match__time"><b>' + ev.time + '</b><span title="' + PT.esc(PT.sportLabel(ev.sport)) + '">' + PT.sportIcon(ev.sport) + '</span></div><div class="match__main">' +
      '<div class="match__comp"><span class="tag ' + (st.id === "finito" ? "" : "tag--match") + '">' + PT.esc(PT.compLabel(ev.competition)) + "</span>" + (ev.label ? '<span class="tag">' + PT.esc(ev.label) + "</span>" : "") + '' + (st.id === "finito" ? '<span class="tag tag--demo">Concluso</span>' : st.id === "corso" ? '<span class="tag tag--demo">In corso secondo orario demo</span>' : "") + "</div>" +
      '<p class="match__title">' + PT.esc(PT.matchTitle(ev)) + "</p>" +
      '<p class="match__meta"><span class="match__sport">' + PT.sportIcon(ev.sport) + PT.esc(PT.sportLabel(ev.sport)) + "</span><span>" + PT.icon("tv") + "Indicativo: " + PT.esc(ev.broadcaster) + "</span></p></div>" +
      '<div class="match__actions"><button type="button" class="btn btn--sm" data-detail="' + ev.id + '">Dettagli</button>' + (st.id !== "finito" ? '<a class="btn btn--primary btn--sm" href="prenota.html?match=' + ev.id + '">Richiedi un tavolo</a>' : "") + "</div></li>";
  }

  function render() {
    var items = PT.sportEvents().filter(matches);
    if (state.period === "conclusi") items.reverse();
    var groups = [], map = {};
    items.forEach(function (ev) {
      var d = PT.sportDate(ev), k = d.toDateString();
      if (!map[k]) { map[k] = { d: d, items: [] }; groups.push(map[k]); }
      map[k].items.push(ev);
    });
    var today = new Date(), tomorrow = new Date(today.getFullYear(), today.getMonth(), today.getDate() + 1);
    el.list.innerHTML = groups.map(function (g) {
      var rel = sameDay(g.d, today) ? '<span class="tag tag--match">Oggi</span>' : sameDay(g.d, tomorrow) ? '<span class="tag">Domani</span>' : "";
      return '<section class="day-group"><h2>' + PT.esc(PT.cap(PT.dateLabel(g.d))) + rel + '</h2><ul class="match-list">' + g.items.map(row).join("") + "</ul></section>";
    }).join("");
    el.empty.hidden = items.length > 0;
    el.count.textContent = items.length ? items.length + (items.length === 1 ? " evento" : " eventi") + " · " + PERIODS.filter(function (p) { return p.id === state.period; })[0].label.toLowerCase() + " (palinsesto demo)" : "Nessun evento";
    var filtered = state.sport !== "tutti" || state.comp || state.period !== "settimana";
    PT.$$(".results-bar [data-reset]").forEach(function (b) { b.hidden = !filtered; });
    try {
      var p = new URLSearchParams();
      if (state.period !== "settimana") p.set("periodo", state.period);
      if (state.sport !== "tutti") p.set("sport", state.sport);
      if (state.comp) p.set("comp", state.comp);
      history.replaceState(null, "", window.location.pathname + (p.toString() ? "?" + p : ""));
    } catch (e) {}
  }

  function detail(id) {
    var ev = D.sport.events.filter(function (e) { return e.id === id; })[0];
    if (!ev) { PT.toast("Evento non trovato nel palinsesto demo."); return; }
    var st = PT.sportStatus(ev), d = PT.sportDate(ev);
    PT.modal({
      size: "sm",
      html: '<div class="modal__body match-detail"><p class="eyebrow">' + PT.esc(PT.compLabel(ev.competition)) + ' · demo</p><h2 class="modal__title" id="modal-title">' + PT.esc(PT.matchTitle(ev)) + "</h2>" +
        (ev.away ? '<div class="match-detail__score" aria-hidden="true"><strong>' + PT.esc(ev.home) + "</strong><span>" + ev.time + "</span><strong>" + PT.esc(ev.away) + "</strong></div>" : "") +
        "<dl><div><dt>Data (demo)</dt><dd>" + PT.esc(PT.cap(PT.dateLabel(d))) + "</dd></div><div><dt>Orario (demo)</dt><dd>" + ev.time + "</dd></div><div><dt>Sport</dt><dd>" + PT.esc(PT.sportLabel(ev.sport)) + (ev.label ? " · " + PT.esc(ev.label) : "") + "</dd></div><div><dt>Stato</dt><dd>" + st.label + "</dd></div><div><dt>Broadcaster</dt><dd>" + PT.esc(ev.broadcaster) + ' <span class="muted" style="font-weight:500">(etichetta indicativa)</span></dd></div></dl>' +
        '<div class="notice notice--match">' + PT.icon("info") + "<div><p><strong>" + PT.esc(D.sport.confirmMessage) + "</strong></p><p>" + PT.esc(D.sport.disclaimer) + " Squadre e partecipanti sono fittizi.</p></div></div></div>" +
        '<div class="modal__foot"><button type="button" class="btn btn--sm" data-modal-close>Chiudi</button>' + (st.id !== "finito" ? '<a class="btn btn--primary btn--sm" href="prenota.html?match=' + ev.id + '" data-autofocus>Richiedi un tavolo</a>' : '<span class="muted" style="font-size:.88rem">Evento concluso: nessun risultato mostrato</span>') + "</div>"
    });
  }

  el.dates.addEventListener("click", function (e) { var b = e.target.closest("[data-period]"); if (!b) return; state.period = b.getAttribute("data-period"); renderControls(); render(); PT.$('[data-period="' + state.period + '"]', el.dates).focus(); });
  el.sports.addEventListener("click", function (e) { var b = e.target.closest("[data-sport]"); if (!b) return; state.sport = b.getAttribute("data-sport"); renderControls(); render(); PT.$('[data-sport="' + state.sport + '"]', el.sports).focus(); });
  el.comp.addEventListener("change", function () { state.comp = el.comp.value; renderControls(); render(); });
  el.list.addEventListener("click", function (e) { var b = e.target.closest("[data-detail]"); if (b) detail(b.getAttribute("data-detail")); });
  document.addEventListener("click", function (e) { if (e.target.closest("[data-reset]")) { state.period = "settimana"; state.sport = "tutti"; state.comp = ""; renderControls(); render(); } });

  renderControls(); render();
  var openId = prm.get("evento");
  if (openId) detail(openId);
})();
