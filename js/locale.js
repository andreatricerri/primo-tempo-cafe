/* Primo Tempo Café — locale.js: tabella orari e galleria con lightbox */
(function () {
  "use strict";
  var D = window.SITE_DATA, PT = window.PT;
  if (!D || !PT) return;
  var H = D.hours, t = new Date().getDay();
  var table = PT.$("[data-hours-table]");
  if (table) {
    var order = [1, 2, 3, 4, 5, 6, 0];
    var cell = function (v, label) { return '<td data-label="' + label + '"' + (v ? "" : ' class="closed"') + ">" + (v ? String(v).replace(/ · /g, "<br>") : H.closedLabel) + "</td>"; };
    table.innerHTML += '<thead><tr><th scope="col">Giorno</th><th scope="col">Bar</th><th scope="col">Colazione</th><th scope="col">Cucina</th><th scope="col">Aperitivo</th></tr></thead><tbody>' +
      order.map(function (d) {
        return '<tr' + (d === t ? ' class="is-today"' : "") + '><th scope="row">' + H.days[d] + "</th>" + cell(H.bar[d], "Bar") + cell(H.colazione[d], "Colazione") + cell(H.cucina[d], "Cucina") + cell(H.aperitivo[d], "Aperitivo") + "</tr>";
      }).join("") + "</tbody>";
    var note = PT.$("[data-hours-note]"); if (note) note.textContent = H.note;
  }
  var gallery = PT.$("[data-gallery]");
  if (gallery) {
    var items = PT.$$(".gallery__item", gallery);
    var open = function (idx) {
      var cur = idx;
      var show = function (m) {
        var it = items[cur], img = PT.$("img", it);
        PT.$("[data-lb-img]", m).innerHTML = '<img src="' + img.getAttribute("src") + '" alt="' + PT.esc(img.alt) + '">';
        PT.$("[data-lb-cap]", m).textContent = PT.$("span", it).textContent + " · " + (cur + 1) + "/" + items.length;
      };
      PT.modal({
        html: '<div class="lightbox"><h2 class="visually-hidden" id="modal-title">Galleria del locale</h2><div data-lb-img></div><div class="lightbox__bar"><button type="button" class="icon-btn" data-lb="-1" aria-label="Immagine precedente">‹</button><p data-lb-cap aria-live="polite"></p><button type="button" class="icon-btn" data-lb="1" aria-label="Immagine successiva">›</button></div></div>',
        onOpen: function (m) {
          show(m);
          m.addEventListener("click", function (e) { var b = e.target.closest("[data-lb]"); if (b) { cur = (cur + Number(b.getAttribute("data-lb")) + items.length) % items.length; show(m); } });
          m.addEventListener("keydown", function (e) { if (e.key === "ArrowRight" || e.key === "ArrowLeft") { cur = (cur + (e.key === "ArrowRight" ? 1 : -1) + items.length) % items.length; show(m); } });
        }
      });
    };
    items.forEach(function (it, i) { it.setAttribute("aria-label", "Ingrandisci: " + PT.$("span", it).textContent); it.addEventListener("click", function () { open(i); }); });
  }
})();
