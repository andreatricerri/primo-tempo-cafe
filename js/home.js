/* Primo Tempo Café — home.js */
(function () {
  "use strict";
  var D = window.SITE_DATA, PT = window.PT;
  if (!D || !PT) return;

  /* Piatto in evidenza nell'hero */
  var dish = PT.$("[data-hero-dish]");
  var hero = PT.product("burger-classic");
  if (dish && hero) dish.innerHTML = PT.media(hero) + "<figcaption><span>Burger " + PT.esc(hero.name) + "</span><span>" + PT.money(hero.price) + "</span></figcaption>";

  /* Prossimo evento sportivo nell'hero */
  var upcoming = PT.sportEvents().filter(function (e) { return PT.sportStatus(e).id !== "finito"; });
  var nm = PT.$("[data-next-match]");
  if (nm && upcoming[0]) {
    var e = upcoming[0], d = PT.sportDate(e);
    nm.innerHTML = "<small><span>" + PT.esc(PT.compLabel(e.competition)) + "</span><span>Demo</span></small><strong>" + PT.esc(PT.matchTitle(e)) + "</strong><span>" + PT.esc(PT.cap(PT.dateLabel(d, { weekday: "short", day: "numeric", month: "short" }))) + " · " + e.time + "</span>";
    nm.setAttribute("aria-label", "Prossimo evento in programma (demo): " + PT.matchTitle(e) + ", " + PT.dateLabel(d) + " alle " + e.time);
    nm.hidden = false;
  }

  /* Preferiti */
  var fav = PT.$("[data-featured]");
  if (fav) {
    var ids = ["la-vita-e-bella", "vacanze-romane", "burger-classic", "pizza-diavola", "rocky", "patatine"];
    fav.innerHTML = ids.map(function (id) { return PT.product(id); }).filter(Boolean).map(PT.card).join("");
  }

  /* Illustrazioni della giornata */
  PT.$$("[data-art]").forEach(function (el) { var p = PT.product(el.getAttribute("data-art")); if (p) el.innerHTML = PT.media(p); });

  /* Prossimi incontri */
  var list = PT.$("[data-next-matches]");
  if (list) {
    var next = upcoming.slice(0, 3);
    list.innerHTML = next.length ? next.map(function (e) {
      var d = PT.sportDate(e);
      return '<a class="ticket" href="sport.html?evento=' + e.id + '"><div class="ticket__when"><b>' + e.time + "</b><span>" + PT.esc(PT.dateLabel(d, { weekday: "short", day: "numeric" })) + '</span></div><div class="ticket__main"><strong>' + PT.esc(PT.matchTitle(e)) + '</strong><div class="tags"><span class="tag tag--match">' + PT.esc(PT.compLabel(e.competition)) + '</span><span class="tag tag--dark">' + PT.esc(PT.sportLabel(e.sport)) + '</span><span class="tag tag--dark">Indicativo: ' + PT.esc(e.broadcaster) + '</span></div></div><span class="ticket__go" aria-hidden="true">' + PT.icon("arrow") + "</span></a>";
    }).join("") : '<p class="muted-dark">Nessun evento demo in programma: apri la pagina Sport.</p>';
  }

  /* Anteprima configuratore: composizioni che si alternano */
  var demo = PT.$("[data-builder-demo]");
  if (demo && window.PTArt) {
    var combos = [
      { base: "panino-classico", picks: ["cotto", "toma", "pomodoro", "insalata", "maionese"] },
      { base: "piadina-classica", picks: ["crudo", "squacquerone", "rucola"] },
      { base: "panino-integrale", picks: ["pollo", "cheddar", "pomodoro", "cetriolini", "barbecue"] },
      { base: "panino-classico", picks: ["salame", "provola", "jalapenos", "piccante"] }
    ];
    var i = 0;
    var paint = function () {
      var c = combos[i % combos.length];
      demo.innerHTML = window.PTArt.custom(c.base, c.picks, "Esempio di composizione") + '<div class="bt-caption"><span>' + PT.esc(D.ingredients[c.base].name) + " + " + c.picks.length + " ingredienti</span><b>" + PT.money(PT.customPrice(c)) + "</b></div>";
      i++;
    };
    paint();
    var reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!reduce) setInterval(function () { if (!document.hidden) paint(); }, 3200);
  }

  /* Orari del giorno nel blocco locale */
  var tc = PT.$("[data-today-card]");
  if (tc) {
    var t = new Date().getDay(), H = D.hours;
    tc.innerHTML = H.bar[t]
      ? "<div><dt>Bar oggi</dt><dd>" + H.bar[t] + "</dd></div><div><dt>Colazione</dt><dd>" + H.colazione[t] + '</dd></div><div class="today-card__wide"><dt>Cucina oggi</dt><dd>' + H.cucina[t] + "</dd></div>"
      : '<div class="today-card__wide"><dt>Oggi</dt><dd>Giorno di chiusura. Ci vediamo da martedì (orari demo).</dd></div>';
  }
})();
