/* Primo Tempo Café — forms.js: prenotazione e contatti DIMOSTRATIVI.
   Nessun dato viene inviato, salvato o trasmesso. */
(function () {
  "use strict";
  var D = window.SITE_DATA, PT = window.PT;
  if (!D || !PT) return;

  var EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
  function iso(d) { return d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0"); }
  function parseISO(s) { var p = String(s || "").split("-"); if (p.length !== 3) return null; var d = new Date(+p[0], +p[1] - 1, +p[2]); return isNaN(d) ? null : d; }

  function setError(form, name, msg) {
    var f = form.elements[name]; if (!f) return;
    var field = f.closest ? f.closest(".field") : null;
    var errId = (f.getAttribute("aria-describedby") || "").split(" ").filter(function (id) { return /-err$/.test(id); })[0];
    var err = errId && document.getElementById(errId);
    if (err) err.textContent = msg || "";
    if (field) field.classList.toggle("has-error", !!msg);
    if (msg) f.setAttribute("aria-invalid", "true"); else f.removeAttribute("aria-invalid");
  }
  function focusFirstError(form) { var f = PT.$('[aria-invalid="true"]', form); if (f) f.focus(); }
  function clearErrors(form) { Array.prototype.forEach.call(form.elements, function (f) { if (f.name) setError(form, f.name, ""); }); }

  /* ======================= PRENOTAZIONE ======================= */
  var booking = PT.$("[data-booking]");
  if (booking) {
    var result = PT.$("[data-booking-result]"), evSel = booking.elements.event, card = PT.$("[data-event-card]"), hint = PT.$("[data-event-hint]");
    var today = new Date(); today.setHours(0, 0, 0, 0);
    booking.elements.date.min = iso(today);
    var max = new Date(today); max.setDate(max.getDate() + 90); booking.elements.date.max = iso(max);

    var upcoming = PT.sportEvents().filter(function (e) { return PT.sportStatus(e).id !== "finito"; });
    evSel.innerHTML = '<option value="">Nessun evento in particolare</option><optgroup label="Eventi del locale">' +
      D.events.map(function (e) { return '<option value="evento:' + e.id + '">' + PT.esc(e.title) + "</option>"; }).join("") + '</optgroup><optgroup label="Partite e sport (demo)">' +
      upcoming.map(function (e) { return '<option value="match:' + e.id + '">' + PT.esc(PT.cap(PT.dateLabel(PT.sportDate(e), { weekday: "short", day: "numeric", month: "short" }))) + " " + e.time + " · " + PT.esc(PT.matchTitle(e)) + "</option>"; }).join("") + "</optgroup>";

    var kh = PT.$("[data-kitchen-hours]");
    if (kh) kh.textContent = "Mar – Gio: " + D.hours.cucina[2] + ". Ven – Sab fino alle 23:00. Domenica " + D.hours.cucina[0] + ". Lunedì chiuso (demo).";

    function findEvent(v) {
      if (!v) return null;
      var p = v.split(":");
      if (p[0] === "match") { var m = D.sport.events.filter(function (e) { return e.id === p[1]; })[0]; return m ? { type: "match", ev: m } : null; }
      var e = D.events.filter(function (x) { return x.id === p[1]; })[0]; return e ? { type: "evento", ev: e } : null;
    }
    function slotForTime(t) { var h = Number(String(t).split(":")[0]); return h < 11 ? "colazione" : h < 16 ? "pranzo" : h < 19 ? "aperitivo" : "partita"; }
    function updateEventCard() {
      var sel = findEvent(evSel.value);
      if (!sel) { card.hidden = true; hint.textContent = ""; return; }
      card.hidden = false;
      if (sel.type === "match") {
        var d = PT.sportDate(sel.ev);
        card.innerHTML = '<p class="eyebrow">Partita selezionata · demo</p><h2 class="h-sm">' + PT.esc(PT.matchTitle(sel.ev)) + '</h2><p class="muted" style="margin:0 0 8px">' + PT.esc(PT.cap(PT.dateLabel(d))) + " alle " + sel.ev.time + " · " + PT.esc(PT.compLabel(sel.ev.competition)) + " · broadcaster indicativo: " + PT.esc(sel.ev.broadcaster) + '</p><p style="margin:0;font-weight:600;color:var(--c-bordeaux)">' + PT.esc(D.sport.confirmMessage) + "</p>";
        hint.textContent = "Trasmissione non garantita: dipende da abbonamenti e diritti disponibili.";
      } else {
        card.innerHTML = '<p class="eyebrow">Evento selezionato · demo</p><h2 class="h-sm">' + PT.esc(sel.ev.title) + '</h2><p class="muted" style="margin:0">' + PT.esc(sel.ev.when) + " · " + PT.esc(sel.ev.time) + "</p>";
        hint.textContent = "Data e disponibilità dell'evento da confermare con il locale.";
      }
    }
    evSel.addEventListener("change", function () {
      var sel = findEvent(evSel.value);
      if (sel && sel.type === "match") { booking.elements.date.value = iso(PT.sportDate(sel.ev)); booking.elements.slot.value = slotForTime(sel.ev.time); setError(booking, "date", ""); }
      updateEventCard();
    });

    /* Precompilazione da URL: ?match=id oppure ?evento=id */
    var prm = PT.params(), mId = prm.get("match"), eId = prm.get("evento");
    if (mId) {
      if (PT.$('option[value="match:' + mId + '"]', evSel)) { evSel.value = "match:" + mId; evSel.dispatchEvent(new Event("change")); }
      else PT.toast("La partita indicata non è più in programma (demo).");
    } else if (eId) {
      if (PT.$('option[value="evento:' + eId + '"]', evSel)) { evSel.value = "evento:" + eId; updateEventCard(); }
      else PT.toast("Evento non trovato: scegli dalla lista.");
    }

    /* Stepper persone */
    var people = booking.elements.people;
    booking.addEventListener("click", function (e) {
      var b = e.target.closest("[data-people]"); if (!b) return;
      var v = Math.max(1, Math.min(12, (parseInt(people.value, 10) || 0) + Number(b.getAttribute("data-people"))));
      people.value = v; setError(booking, "people", "");
    });

    function validate() {
      var f = booking.elements, ok = true;
      clearErrors(booking);
      var d = parseISO(f.date.value);
      if (!f.date.value || !d) { setError(booking, "date", "Scegli il giorno."); ok = false; }
      else if (d < today) { setError(booking, "date", "La data non può essere nel passato."); ok = false; }
      else if (d > max) { setError(booking, "date", "Puoi scegliere un giorno entro 90 giorni."); ok = false; }
      else if (!D.hours.bar[d.getDay()]) { setError(booking, "date", "Il lunedì il locale è chiuso (orari demo): scegli un altro giorno."); ok = false; }
      if (!f.slot.value) { setError(booking, "slot", "Scegli una fascia oraria."); ok = false; }
      var n = Number(f.people.value);
      if (!Number.isInteger(n) || n < 1 || n > 12) { setError(booking, "people", "Indica un numero di persone da 1 a 12."); ok = false; }
      if (f.name.value.trim().length < 2) { setError(booking, "name", "Inserisci un nome (anche di fantasia)."); ok = false; }
      if (!EMAIL_RE.test(f.email.value.trim())) { setError(booking, "email", "Inserisci un'email valida, ad esempio nome@esempio.example."); ok = false; }
      if (!f.demo.checked) { setError(booking, "demo", "Conferma di aver capito che è una demo."); ok = false; }
      return ok;
    }
    booking.addEventListener("submit", function (e) {
      e.preventDefault();
      if (!validate()) { focusFirstError(booking); return; }
      var f = booking.elements, d = parseISO(f.date.value), sel = findEvent(f.event.value);
      var slotLabel = f.slot.options[f.slot.selectedIndex].text;
      var evLabel = sel ? (sel.type === "match" ? PT.matchTitle(sel.ev) + " (demo)" : sel.ev.title) : "Nessuno";
      result.innerHTML = '<div class="result-card"><h2>' + PT.icon("check") + 'Riepilogo pronto, nulla è stato inviato</h2><p>Nessuna richiesta, email o messaggio è stato realmente inoltrato e nessun tavolo è stato riservato. I dati non sono stati salvati.</p>' +
        "<dl><div><dt>Giorno</dt><dd>" + PT.esc(PT.cap(PT.dateLabel(d))) + "</dd></div><div><dt>Fascia</dt><dd>" + PT.esc(slotLabel) + "</dd></div><div><dt>Persone</dt><dd>" + Number(f.people.value) + "</dd></div><div><dt>Evento</dt><dd>" + PT.esc(evLabel) + "</dd></div><div><dt>Nome</dt><dd>" + PT.esc(f.name.value.trim()) + "</dd></div></dl>" +
        (sel && sel.type === "match" ? '<p style="font-weight:600;color:var(--c-bordeaux)">' + PT.esc(D.sport.confirmMessage) + "</p>" : "") +
        '<div class="btn-row"><button type="button" class="btn btn--primary" data-new-booking>Nuova richiesta</button><a class="btn" href="menu.html">Guarda il menù</a></div></div>';
      booking.reset(); clearErrors(booking); updateEventCard();
      booking.hidden = true; result.hidden = false; result.focus();
      result.scrollIntoView({ behavior: "smooth", block: "start" });
    });
    booking.addEventListener("reset", function () { setTimeout(function () { clearErrors(booking); updateEventCard(); }, 0); });
    result.addEventListener("click", function (e) { if (e.target.closest("[data-new-booking]")) { result.hidden = true; result.innerHTML = ""; booking.hidden = false; booking.elements.date.focus(); } });
    PT.$$("input, select, textarea", booking).forEach(function (i) { ["input", "change"].forEach(function (ev) { i.addEventListener(ev, function () { if (i.getAttribute("aria-invalid") && i.type !== "checkbox" ? ev === "input" : ev === "change") setError(booking, i.name, ""); }); }); });
  }

  /* ======================= CONTATTI ======================= */
  var contact = PT.$("[data-contact]");
  if (contact) {
    var cres = PT.$("[data-contact-result]");
    contact.addEventListener("submit", function (e) {
      e.preventDefault();
      var f = contact.elements, ok = true;
      clearErrors(contact);
      if (f.name.value.trim().length < 2) { setError(contact, "name", "Inserisci un nome (anche di fantasia)."); ok = false; }
      if (!EMAIL_RE.test(f.email.value.trim())) { setError(contact, "email", "Inserisci un'email valida, ad esempio nome@esempio.example."); ok = false; }
      if (f.message.value.trim().length < 10) { setError(contact, "message", "Scrivi un messaggio di almeno 10 caratteri."); ok = false; }
      if (!f.demo.checked) { setError(contact, "demo", "Conferma di aver capito che è una demo."); ok = false; }
      if (!ok) { focusFirstError(contact); return; }
      cres.innerHTML = '<div class="result-card"><h2>' + PT.icon("check") + 'Messaggio non inviato (demo)</h2><p>Il modulo funziona, ma in questa versione dimostrativa nessun messaggio viene inoltrato e nulla viene salvato.</p><dl><div><dt>Argomento</dt><dd>' + PT.esc(f.topic.value) + "</dd></div><div><dt>Lunghezza</dt><dd>" + f.message.value.trim().length + ' caratteri</dd></div></dl><button type="button" class="btn btn--primary" data-new-msg>Scrivi un altro messaggio</button></div>';
      contact.reset(); contact.hidden = true; cres.hidden = false; cres.focus();
    });
    cres.addEventListener("click", function (e) { if (e.target.closest("[data-new-msg]")) { cres.hidden = true; contact.hidden = false; contact.elements.name.focus(); } });
  }
})();
