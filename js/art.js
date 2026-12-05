/* =========================================================================
   Primo Tempo Café — illustrazioni generate (SVG)
   Disegna panini, piadine, hamburger, pizze, patatine, caffetteria e drink
   a partire dagli ingredienti in SITE_DATA: l'immagine è sempre coerente
   con la ricetta. Sostituibili con foto reali tramite SITE_DATA.photos.
   ========================================================================= */
(function () {
  "use strict";
  var D = window.SITE_DATA;
  var uidCounter = 0;

  function rng(seed) {
    var h = 2166136261 >>> 0;
    for (var i = 0; i < seed.length; i++) { h = Math.imul(h ^ seed.charCodeAt(i), 16777619); }
    return function () {
      h += 0x6D2B79F5; var t = h;
      t = Math.imul(t ^ (t >>> 15), t | 1);
      t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }
  function f(n) { return Math.round(n * 10) / 10; }
  function shade(hex, amt) {
    var c = hex.replace("#", ""); var n = parseInt(c, 16);
    var r = (n >> 16) & 255, g = (n >> 8) & 255, b = n & 255;
    function m(v) { return Math.max(0, Math.min(255, Math.round(amt < 0 ? v * (1 + amt) : v + (255 - v) * amt))); }
    return "#" + ((1 << 24) + (m(r) << 16) + (m(g) << 8) + m(b)).toString(16).slice(1);
  }

  var BG = {
    panini: ["#EFE2CB", "#E4D2B4"], piadine: ["#EEE1C8", "#E2CFAE"], hamburger: ["#ECDDC6", "#DFC9A9"],
    pizze: ["#EEE3D0", "#E0CFB4"], patatine: ["#F0E4C4", "#E3D1A6"], caffetteria: ["#EAE0D2", "#DCCDB9"],
    bibite: ["#E3E9E0", "#D2DDD2"], drink: ["#EBDDD0", "#DDCAB8"], custom: ["#EFE2CB", "#E4D2B4"]
  };

  /* Sfondo con motivo "campo da gioco" (linea di metà campo e cerchio) */
  function frame(cat, uid, inner, label) {
    var c = BG[cat] || BG.custom;
    return '<svg viewBox="0 0 400 300" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="' + label + '" preserveAspectRatio="xMidYMid slice" focusable="false">' +
      '<defs><radialGradient id="bg' + uid + '" cx="50%" cy="35%" r="75%"><stop offset="0" stop-color="' + c[0] + '"/><stop offset="1" stop-color="' + c[1] + '"/></radialGradient></defs>' +
      '<rect width="400" height="300" fill="url(#bg' + uid + ')"/>' +
      '<g fill="none" stroke="#FFFFFF" stroke-opacity=".38" stroke-width="2"><line x1="200" y1="-10" x2="200" y2="310"/><circle cx="200" cy="150" r="78"/><circle cx="200" cy="150" r="3" fill="#FFFFFF"/><rect x="-40" y="70" width="90" height="160"/><rect x="350" y="70" width="90" height="160"/></g>' +
      inner + '</svg>';
  }
  function shadow(cx, cy, rx, ry, o) {
    return '<ellipse cx="' + cx + '" cy="' + cy + '" rx="' + rx + '" ry="' + ry + '" fill="#4A3A28" opacity="' + (o || 0.18) + '"/>';
  }

  /* ---------- Strati per panini e burger (vista laterale) ---------- */
  var LAYER_H = { cheese: 9, slice: 11, salami: 11, grill: 13, flakes: 11, spread: 9, leaf: 12, rounds: 13, rings: 9, sauce: 6, patty: 24 };
  var GROUP_ORDER = { altro: 0, farcitura: 1, formaggio: 2, verdura: 3, salsa: 4 };

  function wave(x1, x2, y, amp, period, r, jag) {
    var d = "", x = x1, up = true;
    while (x < x2) {
      var nx = Math.min(x + period, x2);
      var a = amp * (0.6 + r() * 0.6);
      if (jag) { d += " L" + f((x + nx) / 2) + "," + f(y + (up ? -a : a * 0.3)) + " L" + f(nx) + "," + f(y); }
      else { d += " Q" + f((x + nx) / 2) + "," + f(y + (up ? -a : a)) + " " + f(nx) + "," + f(y); }
      up = !up; x = nx;
    }
    return d;
  }

  function layer(ing, yb, r, L, R) {
    var a = ing.art || {}, s = a.shape, col = a.color || "#999", h = LAYER_H[s] || 10, yt = yb - h, out = "";
    var dark = shade(col, -0.22), light = shade(col, 0.35);
    if (s === "leaf") {
      out += '<path d="M' + (L - 14) + ',' + yb + wave(L - 14, R + 14, yt, 6, a.jagged ? 9 : 16, r, a.jagged) + ' L' + (R + 14) + ',' + yb + ' Z" fill="' + col + '"/>';
      out += '<path d="M' + (L - 8) + ',' + (yb - 2) + wave(L - 8, R + 8, yt + 4, 3, 22, r) + '" fill="none" stroke="' + light + '" stroke-width="1.6" opacity=".7"/>';
    } else if (s === "slice" || s === "salami") {
      out += '<path d="M' + (L - 8) + ',' + (yb + 1) + wave(L - 8, R + 8, yt, 3, 28, r) + ' L' + (R + 8) + ',' + (yb + 1) + wave(R + 8, L - 8, yb + 2, -2, -28, r).replace(/^/, "") + ' Z" fill="' + col + '"/>';
      out += '<path d="M' + (L - 4) + ',' + (yt + 3) + wave(L - 4, R + 4, yt + 3, 2, 30, r) + '" fill="none" stroke="' + light + '" stroke-width="2" opacity=".55"/>';
      if (s === "salami") { for (var i = 0; i < 9; i++) { out += '<circle cx="' + f(L + 10 + r() * (R - L - 20)) + '" cy="' + f(yt + 3 + r() * (h - 5)) + '" r="' + f(1.2 + r() * 1.3) + '" fill="#F3C9BB"/>'; } }
    } else if (s === "cheese") {
      var d = "M" + (L - 6) + "," + yt + " L" + (R + 6) + "," + yt + " L" + (R + 6) + "," + yb;
      var x = R + 6;
      while (x > L) { var w = 14 + r() * 16, drip = r() < 0.45 ? 6 + r() * 9 : 0; d += " L" + f(x - w * 0.3) + "," + f(yb + drip) + " L" + f(x - w) + "," + yb; x -= w; }
      d += " L" + (L - 6) + "," + yb + " Z";
      out += '<path d="' + d + '" fill="' + col + '" stroke="' + dark + '" stroke-opacity=".25"/>';
    } else if (s === "rounds") {
      var n = 6, step = (R - L + 20) / n;
      for (var j = 0; j < n; j++) {
        var cx = L - 10 + step * j + step / 2 + (r() - 0.5) * 6;
        out += '<ellipse cx="' + f(cx) + '" cy="' + f(yb - h / 2) + '" rx="' + f(step / 2 + 3) + '" ry="' + f(h / 2) + '" fill="' + col + '"/>';
        out += '<ellipse cx="' + f(cx) + '" cy="' + f(yb - h / 2 - 1) + '" rx="' + f(step / 2 - 3) + '" ry="' + f(h / 2 - 3) + '" fill="' + (a.inner || light) + '" opacity=".85"/>';
      }
    } else if (s === "rings") {
      for (var k = 0; k < 7; k++) {
        out += '<ellipse cx="' + f(L + 4 + k * (R - L - 8) / 6) + '" cy="' + f(yb - h / 2) + '" rx="18" ry="' + f(h / 2) + '" fill="none" stroke="' + col + '" stroke-width="3"/>';
      }
    } else if (s === "sauce") {
      out += '<path d="M' + (L - 2) + ',' + yb + wave(L - 2, R + 2, yt, 2, 20, r) + ' L' + (R + 2) + ',' + yb + ' Z" fill="' + col + '"/>';
      for (var q = 0; q < 4; q++) { var dx = L + 20 + r() * (R - L - 40); out += '<path d="M' + f(dx - 4) + ',' + yb + ' q4,' + f(8 + r() * 8) + ' 8,0 Z" fill="' + col + '"/>'; }
    } else if (s === "spread") {
      out += '<path d="M' + (L - 2) + ',' + yb + wave(L - 2, R + 2, yt, 2.5, 12, r) + ' L' + (R + 2) + ',' + yb + ' Z" fill="' + col + '" stroke="' + dark + '" stroke-opacity=".2"/>';
    } else if (s === "grill") {
      out += '<rect x="' + (L - 6) + '" y="' + yt + '" width="' + (R - L + 12) + '" height="' + h + '" rx="6" fill="' + col + '"/>';
      for (var g = 0; g < 9; g++) { var gx = L + g * (R - L) / 8; out += '<line x1="' + f(gx) + '" y1="' + (yt + 2) + '" x2="' + f(gx + 8) + '" y2="' + (yb - 2) + '" stroke="' + shade(col, -0.45) + '" stroke-width="2.4" stroke-linecap="round" opacity=".7"/>'; }
    } else if (s === "flakes") {
      for (var fl = 0; fl < 16; fl++) { out += '<ellipse cx="' + f(L - 4 + fl * (R - L + 8) / 15) + '" cy="' + f(yb - h / 2 + (r() - 0.5) * 3) + '" rx="' + f(9 + r() * 4) + '" ry="' + f(h / 2) + '" fill="' + (fl % 2 ? col : shade(col, 0.15)) + '"/>'; }
    } else if (s === "patty") {
      out += '<rect x="' + (L - 8) + '" y="' + yt + '" width="' + (R - L + 16) + '" height="' + h + '" rx="11" fill="' + col + '"/>';
      out += '<rect x="' + (L - 8) + '" y="' + (yb - 8) + '" width="' + (R - L + 16) + '" height="8" rx="4" fill="' + shade(col, -0.3) + '"/>';
      for (var p = 0; p < 22; p++) { out += '<circle cx="' + f(L + r() * (R - L)) + '" cy="' + f(yt + 3 + r() * (h - 8)) + '" r="' + f(1 + r() * 1.6) + '" fill="' + shade(col, 0.2) + '" opacity=".7"/>'; }
    }
    return { svg: out, h: h };
  }

  function breadColors(kind) {
    if (kind === "bun-integrale") return ["#B07A45", "#7C4E2A", "#9A6A3C"];
    if (kind === "burger") return ["#E09A45", "#B86E2C", "#C98742"];
    return ["#E8B566", "#C98A3E", "#D9A055"];
  }

  function stack(base, ings, uid, r) {
    var kind = (base && base.art && base.art.bread) || "bun";
    var cols = breadColors(kind);
    var L = 92, R = 308;
    var layers = ings.slice().sort(function (a, b) {
      var ga = GROUP_ORDER[a.group] || 0, gb = GROUP_ORDER[b.group] || 0;
      if (a.art && a.art.shape === "patty") ga = -1; if (b.art && b.art.shape === "patty") gb = -1;
      return ga - gb;
    }).filter(function (i) { return i.art && i.art.shape; });
    var total = 30 + 66;
    layers.forEach(function (i) { total += (LAYER_H[i.art.shape] || 10) - 1; });
    var yBottom = Math.min(270, 162 + total / 2);
    var out = shadow(200, yBottom + 6, 150, 14, 0.2);
    out += '<defs><linearGradient id="bt' + uid + '" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="' + cols[0] + '"/><stop offset="1" stop-color="' + cols[1] + '"/></linearGradient></defs>';
    /* fondo del pane */
    out += '<path d="M' + L + ',' + (yBottom - 30) + ' H' + R + ' V' + (yBottom - 14) + ' Q' + R + ',' + yBottom + ' ' + (R - 16) + ',' + yBottom + ' H' + (L + 16) + ' Q' + L + ',' + yBottom + ' ' + L + ',' + (yBottom - 14) + ' Z" fill="url(#bt' + uid + ')"/>';
    out += '<rect x="' + L + '" y="' + (yBottom - 30) + '" width="' + (R - L) + '" height="6" fill="#F3DDB2" opacity=".85"/>';
    var y = yBottom - 28;
    layers.forEach(function (i) { var l = layer(i, y, r, L, R); out += l.svg; y -= l.h - 1; });
    /* cupola del pane */
    var top = y - 66;
    out += '<path d="M' + (L - 4) + ',' + (y + 2) + ' C' + (L - 6) + ',' + top + ' ' + (R + 6) + ',' + top + ' ' + (R + 4) + ',' + (y + 2) + ' Z" fill="url(#bt' + uid + ')"/>';
    out += '<path d="M' + (L - 4) + ',' + (y + 2) + ' H' + (R + 4) + '" stroke="#F3DDB2" stroke-width="4" opacity=".7"/>';
    out += '<ellipse cx="160" cy="' + f(y - 40) + '" rx="46" ry="11" fill="#FFFFFF" opacity=".22" transform="rotate(-8 160 ' + f(y - 40) + ')"/>';
    if (kind === "burger" || kind === "bun-integrale") {
      for (var s = 0; s < 16; s++) {
        var sx = L + 25 + r() * (R - L - 50), sy = y - 14 - r() * 34;
        out += '<ellipse cx="' + f(sx) + '" cy="' + f(sy) + '" rx="3.2" ry="1.6" fill="' + (kind === "burger" ? "#FBEFD2" : "#5E3A1E") + '" transform="rotate(' + f(r() * 60 - 30) + ' ' + f(sx) + ' ' + f(sy) + ')"/>';
      }
    } else {
      out += '<path d="M150,' + f(y - 36) + ' q50,-14 100,0" stroke="' + cols[2] + '" stroke-width="3" fill="none" opacity=".8"/>';
    }
    return out;
  }

  /* Piadina piegata a mezzaluna: la piega è in basso (appoggiata al piatto),
     il ripieno spunta lungo il bordo curvo, tra i due strati. */
  function piadina(base, ings, uid, r) {
    var CX = 200, BY = 232, RX = 126, RY = 104;
    var list = ings.filter(function (i) { return i.art && i.art.shape; });
    var out = shadow(200, BY + 4, 162, 14, 0.22);
    function dome(ext, amp, jag, steps) {
      var d = "M" + f(CX - RX - ext) + "," + BY, n = steps || 40;
      for (var k = 1; k < n; k++) {
        var t = Math.PI - (Math.PI * k) / n;
        var a = amp ? (jag ? (k % 2 ? amp : -amp * 0.2) : (k % 2 ? amp : -amp * 0.5) * (0.7 + r() * 0.5)) : 0;
        d += " L" + f(CX + Math.cos(t) * (RX + ext + a)) + "," + f(BY - Math.sin(t) * (RY + ext * 0.92 + a));
      }
      return d + " L" + f(CX + RX + ext) + "," + BY + " Z";
    }
    /* strato inferiore della piadina, appena visibile */
    out += '<path d="' + dome(3, 0) + '" fill="#E3C084"/>';
    /* ripieno: dall'esterno (ultimo ingrediente) all'interno */
    for (var k = list.length - 1; k >= 0; k--) {
      var i = list[k], col = i.art.color, sh = i.art.shape;
      var ext = 6 + (k + 1) * 6.5;
      var amp = sh === "leaf" ? 6 : sh === "sauce" ? 2 : 3;
      out += '<path d="' + dome(ext, amp, i.art.jagged, sh === "leaf" ? 46 : 30) + '" fill="' + col + '" stroke="' + shade(col, -0.25) + '" stroke-opacity=".35"/>';
    }
    out += '<defs><linearGradient id="pd' + uid + '" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#F6E2B8"/><stop offset="1" stop-color="#E4C287"/></linearGradient></defs>';
    out += '<path d="' + dome(0, 0) + '" fill="url(#pd' + uid + ')" stroke="#C99A5A" stroke-opacity=".55"/>';
    /* bruciature della piastra, solo dentro la mezzaluna */
    for (var c = 0, tries = 0; c < 24 && tries < 200; tries++) {
      var x = CX + (r() * 2 - 1) * (RX - 18), y = BY - r() * (RY - 14);
      var nx = (x - CX) / (RX - 14), ny = (BY - y) / (RY - 10);
      if (nx * nx + ny * ny > 1 || y > BY - 10) continue;
      out += '<ellipse cx="' + f(x) + '" cy="' + f(y) + '" rx="' + f(3 + r() * 7) + '" ry="' + f(2 + r() * 3) + '" fill="#A8703A" opacity="' + f(0.16 + r() * 0.28) + '"/>';
      c++;
    }
    /* luce sul bordo curvo e linea della piega */
    out += '<path d="M' + (CX - RX + 22) + ',' + (BY - 34) + ' Q' + CX + ',' + (BY - RY - 10) + ' ' + (CX + RX - 22) + ',' + (BY - 34) + '" stroke="#FFF3D8" stroke-width="3" fill="none" opacity=".75"/>';
    out += '<path d="M' + (CX - RX) + ',' + (BY - 1) + ' H' + (CX + RX) + '" stroke="#C99A5A" stroke-width="2" opacity=".5"/>';
    return out;
  }

  /* Pizza vista dall'alto: condimenti disposti in modo regolare, a spicchi */
  function pizza(ings, uid, r) {
    var cx = 200, cy = 152, out = "";
    out += '<ellipse cx="200" cy="160" rx="160" ry="128" fill="#B98552"/><ellipse cx="200" cy="156" rx="160" ry="128" fill="#D3A26B"/>';
    out += '<rect x="336" y="140" width="56" height="24" rx="10" fill="#B98552"/>';
    out += '<defs><radialGradient id="cr' + uid + '"><stop offset=".82" stop-color="#E7B463"/><stop offset="1" stop-color="#C47F38"/></radialGradient></defs>';
    out += '<circle cx="' + cx + '" cy="' + cy + '" r="118" fill="url(#cr' + uid + ')"/>';
    out += '<circle cx="' + cx + '" cy="' + cy + '" r="102" fill="#C9352A"/>';
    out += '<circle cx="' + cx + '" cy="' + cy + '" r="102" fill="none" stroke="#A92A22" stroke-width="3" opacity=".35"/>';
    var DEG = Math.PI / 180;
    function at(rad, deg) { return [cx + Math.cos(deg * DEG) * rad, cy + Math.sin(deg * DEG) * rad]; }
    var has = function (id) { return ings.some(function (i) { return i.id === id; }); };
    /* mozzarella: un disco al centro e uno a metà di ogni linea di taglio */
    if (has("mozzarella")) {
      var mz = [[0, 0]].concat([0, 60, 120, 180, 240, 300].map(function (a) { return [62, a]; }));
      mz.forEach(function (m) { var p = at(m[0], m[1]); out += '<circle cx="' + f(p[0]) + '" cy="' + f(p[1]) + '" r="17" fill="#FBF5E6"/><circle cx="' + f(p[0] - 4) + '" cy="' + f(p[1] - 4) + '" r="6" fill="#FFFFFF" opacity=".7"/>'; });
    }
    /* posizioni per ogni spicchio (6 spicchi): una interna e due esterne */
    var slots = [];
    for (var s = 0; s < 6; s++) {
      var mid = s * 60 + 30;
      slots.push([40, mid], [82, mid - 15], [82, mid + 15]);
    }
    var tops = ings.filter(function (i) { return i.art && i.art.pizza && i.art.pizza !== "mozzarella"; });
    var herbs = tops.filter(function (i) { return i.art.pizza === "basil"; });
    var main = tops.filter(function (i) { return i.art.pizza !== "basil"; });
    function draw(i, p, deg, k) {
      var t = i.art.pizza, col = i.art.color, x = f(p[0]), y = f(p[1]), rot = f(deg + 90), tr = ' transform="rotate(' + rot + ' ' + x + ' ' + y + ')"';
      if (t === "slice") return '<path d="M' + f(p[0] - 13) + ',' + f(p[1] - 3) + ' q13,-11 26,0 q-3,12 -13,13 q-12,-1 -13,-13 Z" fill="' + col + '" stroke="' + shade(col, -0.2) + '"' + tr + '/>';
      if (t === "salami") return '<circle cx="' + x + '" cy="' + y + '" r="13" fill="' + col + '"/><circle cx="' + x + '" cy="' + y + '" r="13" fill="none" stroke="#7E2420" stroke-width="2"/><circle cx="' + f(p[0] - 4) + '" cy="' + f(p[1] - 3) + '" r="2" fill="#F2C2B3"/><circle cx="' + f(p[0] + 5) + '" cy="' + f(p[1] + 3) + '" r="1.6" fill="#F2C2B3"/><circle cx="' + f(p[0] + 2) + '" cy="' + f(p[1] - 6) + '" r="1.4" fill="#F2C2B3"/>';
      if (t === "mushroom") return '<g' + tr + '><path d="M' + f(p[0] - 11) + ',' + f(p[1] + 1) + ' a11,9 0 0 1 22,0 Z" fill="#B48B62"/><rect x="' + f(p[0] - 3) + '" y="' + f(p[1] + 1) + '" width="6" height="7" rx="2" fill="#E4CFAE"/></g>';
      if (t === "round") return '<circle cx="' + x + '" cy="' + y + '" r="11" fill="' + col + '"/><circle cx="' + x + '" cy="' + y + '" r="8" fill="' + (i.art.inner || shade(col, 0.4)) + '"/>';
      if (t === "strip") return '<rect x="' + f(p[0] - 14) + '" y="' + f(p[1] - 3.5) + '" width="28" height="7" rx="3.5" fill="' + (k % 2 ? col : (i.art.inner || "#D9483B")) + '"' + tr + '/>';
      if (t === "ring") return '<ellipse cx="' + x + '" cy="' + y + '" rx="12" ry="8" fill="none" stroke="' + col + '" stroke-width="3"' + tr + '/>';
      if (t === "flakes") return '<g' + tr + '><ellipse cx="' + f(p[0] - 6) + '" cy="' + y + '" rx="6" ry="4.5" fill="' + col + '"/><ellipse cx="' + f(p[0] + 5) + '" cy="' + f(p[1] - 2) + '" rx="6" ry="4.5" fill="' + shade(col, 0.15) + '"/><ellipse cx="' + x + '" cy="' + f(p[1] + 5) + '" rx="5" ry="4" fill="' + shade(col, -0.08) + '"/></g>';
      if (t === "leaf") return '<path d="M' + f(p[0] - 10) + ',' + y + ' q10,-12 20,0 q-10,10 -20,0 Z" fill="' + col + '"' + tr + '/>';
      if (t === "cheese") return '<path d="M' + f(p[0] - 9) + ',' + f(p[1] + 6) + ' l18,0 l-9,-14 Z" fill="' + col + '" stroke="#D9C59A"' + tr + '/>';
      return "";
    }
    /* un solo condimento: tutte le posizioni; due o più: alternati in modo regolare */
    slots.forEach(function (sl, k) {
      if (!main.length) return;
      var i = main[main.length === 1 ? 0 : (k % 3 === 0 ? Math.floor(k / 3) : k) % main.length];
      out += draw(i, at(sl[0], sl[1]), sl[1], k);
    });
    /* basilico: una foglia al centro di ogni spicchio, sopra la mozzarella */
    herbs.forEach(function (i) {
      [0, 60, 120, 180, 240, 300].forEach(function (a) {
        var p = at(62, a + 4), x = f(p[0]), y = f(p[1]);
        out += '<path d="M' + f(p[0] - 9) + ',' + y + ' q9,-11 18,0 q-9,9 -18,0 Z" fill="' + i.art.color + '" transform="rotate(' + f(a + 135) + ' ' + x + ' ' + y + ')"/>';
      });
      var c0 = at(0, 0); out += '<path d="M' + f(c0[0] - 9) + ',' + f(c0[1]) + ' q9,-11 18,0 q-9,9 -18,0 Z" fill="' + i.art.color + '" transform="rotate(-30 ' + f(c0[0]) + ' ' + f(c0[1]) + ')"/>';
    });
    /* linee di taglio sui bordi degli spicchi */
    for (var c = 0; c < 6; c++) { var e = at(118, c * 60); out += '<line x1="' + cx + '" y1="' + cy + '" x2="' + f(e[0]) + '" y2="' + f(e[1]) + '" stroke="#8E5A2C" stroke-width="1.2" opacity=".3"/>'; }
    return out;
  }

  /* ---------- Patatine, caffetteria, bevande ---------- */
  function fries(big, r) {
    var s = big ? 1.12 : 1, out = shadow(200, 262, 110 * s, 12);
    out += '<g transform="translate(200 262) scale(' + s + ') translate(-200 -262)">';
    for (var i = 0; i < 17; i++) {
      var x = 138 + i * 7.6 + (r() - 0.5) * 6, h = 92 + r() * 55, rot = (r() - 0.5) * 26;
      out += '<rect x="' + f(x) + '" y="' + f(168 - h) + '" width="13" height="' + f(h + 30) + '" rx="4" fill="' + (i % 3 ? "#F2C14E" : "#E7AE38") + '" transform="rotate(' + f(rot) + ' ' + f(x + 6) + ' 200)"/>';
    }
    out += '<path d="M128,150 L272,150 L256,262 L144,262 Z" fill="#274C40"/><path d="M128,150 L272,150 L268,176 L132,176 Z" fill="#1D392F"/>';
    out += '<path d="M138,206 L262,206 L259,224 L141,224 Z" fill="#BA8B4A"/>';
    out += '<circle cx="200" cy="243" r="7" fill="none" stroke="#F7F3EC" stroke-width="2" opacity=".75"/><line x1="200" y1="232" x2="200" y2="254" stroke="#F7F3EC" stroke-width="2" opacity=".75"/>';
    out += '</g>';
    return out;
  }
  function cupSet(w, h, top, extra) {
    var x = 200 - w / 2, yb = 232, yt = yb - h;
    var out = shadow(200, 250, w * 0.95, 13, 0.2);
    out += '<ellipse cx="200" cy="244" rx="' + f(w * 0.9) + '" ry="14" fill="#F4EFE6" stroke="#D8CDBD"/>';
    out += '<path d="M' + f(x + w) + ',' + f(yt + h * 0.25) + ' c' + f(w * 0.36) + ',0 ' + f(w * 0.36) + ',' + f(h * 0.55) + ' 0,' + f(h * 0.55) + '" fill="none" stroke="#F4EFE6" stroke-width="9"/>';
    out += '<path d="M' + x + ',' + yt + ' H' + f(x + w) + ' C' + f(x + w) + ',' + f(yb) + ' ' + f(x + w * 0.85) + ',' + yb + ' 200,' + yb + ' C' + f(x + w * 0.15) + ',' + yb + ' ' + x + ',' + yb + ' ' + x + ',' + yt + ' Z" fill="#FBF8F2" stroke="#D8CDBD"/>';
    out += '<ellipse cx="200" cy="' + yt + '" rx="' + f(w / 2) + '" ry="' + f(w * 0.13) + '" fill="' + top + '"/>';
    out += '<path d="M' + f(x + 12) + ',' + f(yt + 14) + ' q4,' + f(h * 0.5) + ' 20,' + f(h * 0.72) + '" stroke="#FFFFFF" stroke-width="5" fill="none" opacity=".8"/>';
    return out + (extra || "");
  }
  function steam() { return '<g fill="none" stroke="#FFFFFF" stroke-width="4" stroke-linecap="round" opacity=".7"><path d="M182,92 q-10,-14 0,-28 q10,-14 0,-28"/><path d="M212,96 q-10,-14 0,-28 q10,-14 0,-28"/></g>'; }
  function glass(path, liquid, liquidPath, uid) {
    return '<defs><clipPath id="gl' + uid + '"><path d="' + path + '"/></clipPath></defs>' +
      '<g clip-path="url(#gl' + uid + ')"><path d="' + liquidPath + '" fill="' + liquid + '"/></g>' +
      '<path d="' + path + '" fill="#FFFFFF" fill-opacity=".18" stroke="#FFFFFF" stroke-width="3" stroke-opacity=".9"/>';
  }
  function bubbles(x1, x2, y1, y2, r, n) {
    var o = ""; for (var i = 0; i < n; i++) o += '<circle cx="' + f(x1 + r() * (x2 - x1)) + '" cy="' + f(y1 + r() * (y2 - y1)) + '" r="' + f(1.2 + r() * 2) + '" fill="#FFFFFF" opacity=".55"/>'; return o;
  }
  function orange(x, y, s, lime) {
    var c = lime ? "#7DB53B" : "#F08A24", c2 = lime ? "#C9E58C" : "#FBC36A";
    return '<g transform="translate(' + x + ' ' + y + ') scale(' + s + ')"><circle r="22" fill="' + c + '"/><circle r="18" fill="' + c2 + '"/>' +
      '<g stroke="' + c + '" stroke-width="1.6">' + [0, 45, 90, 135].map(function (a) { return '<line x1="-18" y1="0" x2="18" y2="0" transform="rotate(' + a + ')"/>'; }).join("") + '</g></g>';
  }

  function drink(p, variant, uid, r) {
    var a = p.art || {}, k = a.kind, col = (variant && variant.artColor) || a.color || "#999", out = "";
    if (k === "espresso" || k === "macchiato") {
      out = cupSet(72, 52, "#6B3A1F", '<ellipse cx="200" cy="180" rx="30" ry="7" fill="#C98E52" opacity=".9"/>' + (k === "macchiato" ? '<ellipse cx="200" cy="180" rx="15" ry="4.5" fill="#FBF8F2"/>' : "")) + steam();
    } else if (k === "cappuccino") {
      var foam = a.foam || "#F6EBD9";
      out = cupSet(116, 64, foam, '<ellipse cx="200" cy="168" rx="40" ry="11" fill="#B9844E" opacity=".9"/><path d="M200,176 c-14,-8 -20,-14 -14,-19 c5,-4 11,-1 14,4 c3,-5 9,-8 14,-4 c6,5 0,11 -14,19 Z" fill="' + foam + '"/>') + steam();
    } else if (k === "mug") {
      out = shadow(200, 252, 80, 12) + '<path d="M258,136 c40,0 40,70 0,70" fill="none" stroke="#F4EFE6" stroke-width="12"/>' +
        '<rect x="142" y="118" width="120" height="132" rx="16" fill="#FBF8F2" stroke="#D8CDBD"/><ellipse cx="202" cy="124" rx="56" ry="10" fill="' + (a.top || col) + '"/>' +
        '<rect x="150" y="150" width="10" height="80" rx="5" fill="#FFFFFF" opacity=".8"/>' + steam();
    } else if (k === "tea") {
      out = cupSet(112, 62, "#B4672E", '<path d="M232,172 v34" stroke="#D8CDBD" stroke-width="1.5"/><rect x="225" y="204" width="16" height="20" rx="2" fill="#BA8B4A"/>') + steam();
    } else if (k === "cornetto") {
      out = shadow(200, 240, 140, 14) + '<defs><linearGradient id="co' + uid + '" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#E9A84E"/><stop offset="1" stop-color="#B8702C"/></linearGradient></defs>';
      var segs = [[110, 200, 34, 24, 35], [148, 176, 46, 34, 18], [200, 166, 58, 44, 0], [252, 176, 46, 34, -18], [290, 200, 34, 24, -35]];
      segs.forEach(function (s) { out += '<ellipse cx="' + s[0] + '" cy="' + s[1] + '" rx="' + s[2] + '" ry="' + s[3] + '" fill="url(#co' + uid + ')" stroke="#9E5E26" stroke-opacity=".35" transform="rotate(' + s[4] + ' ' + s[0] + ' ' + s[1] + ')"/>'; });
      out += '<path d="M168,150 q32,-12 64,0" stroke="#F7D49A" stroke-width="5" fill="none" stroke-linecap="round" opacity=".8"/>';
      if (a.filling) out += '<path d="M318,206 q20,4 26,16 q-14,6 -30,-4 Z" fill="' + (variant && variant.id === "albicocca" ? "#E9902F" : variant && variant.id === "cacao-nocciole" ? "#5A3420" : variant && variant.id === "miele" ? "#E0A93A" : "#F2D27A") + '"/>';
      out += bubbles(120, 280, 150, 190, r, 14).replace(/opacity=".55"/g, 'opacity=".9"');
    } else if (k === "bottle") {
      var bp = "M184,70 h32 v26 c0,10 22,18 22,40 v108 c0,10 -8,16 -18,16 h-40 c-10,0 -18,-6 -18,-16 v-108 c0,-22 22,-30 22,-40 Z";
      out = shadow(200, 266, 60, 10) + glass(bp, col, "M140,120 H260 V280 H140 Z", uid) + '<rect x="182" y="58" width="36" height="16" rx="4" fill="#274C40"/><rect x="166" y="168" width="68" height="40" rx="6" fill="#F7F3EC" opacity=".9"/><path d="M178,188 h44" stroke="#BA8B4A" stroke-width="3"/>';
    } else if (k === "can") {
      out = shadow(200, 266, 62, 10) + '<defs><linearGradient id="cn' + uid + '" x1="0" x2="1"><stop offset="0" stop-color="' + shade(col, -0.2) + '"/><stop offset=".35" stop-color="' + shade(col, 0.15) + '"/><stop offset="1" stop-color="' + shade(col, -0.3) + '"/></linearGradient></defs>' +
        '<rect x="150" y="74" width="100" height="186" rx="14" fill="url(#cn' + uid + ')"/><rect x="156" y="66" width="88" height="14" rx="6" fill="#C9CFCB"/>' +
        '<path d="M150,170 q50,-26 100,0 v26 q-50,-26 -100,0 Z" fill="#F7F3EC" opacity=".85"/><rect x="164" y="96" width="8" height="140" rx="4" fill="#FFFFFF" opacity=".25"/>';
    } else if (k === "juice") {
      var jp = "M178,84 h44 v20 c0,8 14,14 14,30 v116 c0,8 -6,12 -14,12 h-44 c-8,0 -14,-4 -14,-12 v-116 c0,-16 14,-22 14,-30 Z";
      out = shadow(200, 266, 50, 9) + glass(jp, col, "M150,128 H250 V270 H150 Z", uid) + '<rect x="176" y="70" width="48" height="16" rx="4" fill="#BA8B4A"/>';
    } else if (k === "pint") {
      var pp = "M146,70 L254,70 L240,262 Q200,270 160,262 Z";
      out = shadow(200, 266, 66, 10) + glass(pp, col, "M130,96 H270 V280 H130 Z", uid) + '<path d="M144,70 Q150,46 176,54 Q196,36 216,52 Q246,42 256,70 L252,100 L148,100 Z" fill="#FFF8E7"/>' + bubbles(160, 240, 120, 250, r, 22);
    } else if (k === "wine") {
      var wp = "M152,58 H248 C252,130 230,168 200,168 C170,168 148,130 152,58 Z";
      out = shadow(200, 262, 60, 9) + glass(wp, col, "M130,96 H270 V180 H130 Z", uid) + '<rect x="196" y="166" width="8" height="82" fill="#FFFFFF" opacity=".85"/><ellipse cx="200" cy="252" rx="46" ry="9" fill="#FFFFFF" opacity=".85"/>';
      if (a.ice) out += '<rect x="176" y="104" width="22" height="22" rx="4" fill="#FFFFFF" opacity=".55" transform="rotate(14 187 115)"/><rect x="204" y="118" width="20" height="20" rx="4" fill="#FFFFFF" opacity=".5" transform="rotate(-10 214 128)"/>';
      if (a.garnish) out += orange(238, 66, 0.9);
    } else if (k === "highball") {
      var hp = "M156,62 H244 V256 Q200,264 156,256 Z";
      out = shadow(200, 266, 56, 9) + glass(hp, col, "M140,88 H260 V280 H140 Z", uid) + bubbles(164, 236, 100, 246, r, 26) +
        '<rect x="172" y="104" width="26" height="26" rx="4" fill="#FFFFFF" opacity=".45" transform="rotate(10 185 117)"/><rect x="200" y="140" width="24" height="24" rx="4" fill="#FFFFFF" opacity=".4" transform="rotate(-12 212 152)"/>' +
        '<rect x="214" y="30" width="6" height="120" rx="3" fill="#BA8B4A" transform="rotate(12 217 90)"/>' + orange(244, 70, 0.8, a.garnish === "lime");
    } else if (k === "tumbler" || k === "rocks") {
      var tp = k === "rocks" ? "M142,118 H258 L250,252 Q200,260 150,252 Z" : "M150,84 H250 L242,256 Q200,264 158,256 Z";
      out = shadow(200, 266, 64, 10) + glass(tp, col, k === "rocks" ? "M130,142 H270 V280 H130 Z" : "M130,108 H270 V280 H130 Z", uid) +
        '<rect x="170" y="' + (k === "rocks" ? 152 : 124) + '" width="56" height="52" rx="8" fill="#FFFFFF" opacity=".4" transform="rotate(8 198 180)"/>' + orange(k === "rocks" ? 250 : 246, k === "rocks" ? 122 : 88, 0.85);
    } else {
      out = '<circle cx="200" cy="150" r="60" fill="' + col + '"/>';
    }
    return out;
  }

  function zoom(svg, k, cy) { return '<g transform="translate(200 ' + cy + ') scale(' + k + ') translate(-200 -' + cy + ')">' + svg + '</g>'; }
  function ingList(ids) { return (ids || []).map(function (id) { var i = D.ingredients[id]; return i ? Object.assign({ id: id }, i) : null; }).filter(Boolean); }

  /* API pubblica */
  window.PTArt = {
    product: function (p, variantId) {
      var uid = "a" + (++uidCounter), r = rng(p.id + (variantId || ""));
      var variant = (p.variants || []).filter(function (v) { return v.id === variantId; })[0];
      var label = "Illustrazione: " + p.name, inner;
      if (p.cat === "panini" || p.cat === "hamburger") inner = zoom(stack(D.ingredients[p.base], ingList(p.ingredients), uid, r), 1.22, 165);
      else if (p.cat === "piadine") inner = piadina(D.ingredients[p.base], ingList(p.ingredients), uid, r);
      else if (p.cat === "pizze") inner = pizza(ingList(p.ingredients), uid, r);
      else if (p.cat === "patatine") inner = fries(variantId === "grande", r);
      else inner = zoom(drink(p, variant, uid, r), p.cat === "caffetteria" ? 1.18 : 1.05, 200);
      return frame(p.cat, uid, inner, label);
    },
    custom: function (baseId, ingIds, label) {
      var uid = "c" + (++uidCounter), r = rng("custom" + baseId + ingIds.join(""));
      var base = D.ingredients[baseId], ings = ingList(ingIds), inner;
      if (base && base.art && base.art.bread === "piadina") inner = piadina(base, ings, uid, r);
      else inner = zoom(stack(base, ings, uid, r), 1.18, 165);
      return frame("custom", uid, inner, label || "Anteprima illustrata della tua composizione");
    }
  };
})();
