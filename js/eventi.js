/* Primo Tempo Café — eventi.js: eventi del locale generati da SITE_DATA */
(function () {
  "use strict";
  var D = window.SITE_DATA, PT = window.PT;
  var wrap = PT && PT.$("[data-events]");
  if (!wrap) return;
  var jump = PT.$("[data-event-jump]");
  jump.innerHTML = D.events.map(function (e) { return '<a class="chip" href="#' + e.id + '">' + PT.esc(e.title) + "</a>"; }).join("");
  wrap.innerHTML = D.events.map(function (e, i) {
    var img = D.images[e.image] || {};
    return '<article class="event reveal" id="' + e.id + '" aria-labelledby="ev-' + e.id + '"><div class="event__media"><img src="' + PT.esc(img.src) + '" alt="' + PT.esc(img.alt || "") + '" width="1200" height="800"' + (i ? ' loading="lazy"' : "") + '></div>' +
      '<div class="event__body"><div class="event__when"><span class="tag tag--match">' + PT.icon("calendar") + PT.esc(e.when) + '</span><span class="tag">' + PT.icon("clock") + PT.esc(e.time) + '</span><span class="tag tag--demo">Demo</span></div>' +
      '<h2 id="ev-' + e.id + '">' + PT.esc(e.title) + "</h2><p>" + PT.esc(e.text) + '</p><ul class="event__points">' + e.points.map(function (p) { return "<li>" + PT.icon("check") + "<span>" + PT.esc(p) + "</span></li>"; }).join("") + "</ul>" +
      '<div class="btn-row"><a class="btn btn--primary" href="prenota.html?evento=' + e.id + '">Richiedi un tavolo</a>' + (e.id === "serata-partita" || e.id === "finale-demo" ? '<a class="btn" href="sport.html">Programma sport</a>' : e.id === "aperitivo-sport" ? '<a class="btn" href="menu.html?cat=drink">Drink</a>' : '<a class="btn" href="menu.html?cat=panini">Panini “da film”</a>') + "</div></div></article>";
  }).join("");
  PT.reveal(wrap);
})();
