/* Primo Tempo Café — faq.js: domande frequenti generate da SITE_DATA */
(function () {
  "use strict";
  var D = window.SITE_DATA, PT = window.PT;
  var acc = PT && PT.$("[data-faq]");
  if (!acc) return;
  acc.innerHTML = D.faq.map(function (f, i) {
    return '<div class="acc-item"><h3><button type="button" class="acc-btn" aria-expanded="' + (i === 0) + '" aria-controls="faq-' + i + '" id="faq-b-' + i + '"><span>' + PT.esc(f.q) + "</span>" + PT.icon("plus") + '</button></h3><div class="acc-panel" id="faq-' + i + '" role="region" aria-labelledby="faq-b-' + i + '"' + (i === 0 ? "" : " hidden") + "><p>" + PT.esc(f.a) + "</p></div></div>";
  }).join("");
})();
