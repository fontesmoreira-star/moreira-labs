/* ===== Moreira Labs · Introduction animée : sédimentation, fossilisation et principe de superposition =====
   Recréée d'après l'animation Flash « La fossilisation » (fossilisation.exe / la_fossilisation.swf : récit du trilobite),
   complétée par une ammonite (deuxième époque) et la lecture de la chronologie relative. Insérée avant <main>. */
(function () {
  "use strict";
  var main = document.getElementById("main"); if (!main || document.getElementById("fossIntro")) return;
  var KEY = "svt2-fossilisation-intro-labs-v1";
  function sget() { try { return localStorage.getItem(KEY); } catch (e) { return null; } }
  function sset(v) { try { localStorage.setItem(KEY, v); } catch (e) {} }
  var RM = false; try { RM = window.matchMedia("(prefers-reduced-motion: reduce)").matches; } catch (e) {}

  var TX = 430, AX = 800, BASE = 480, TH = 46, AF = 210, SIG = 170, CAP = 272;
  var COL = [["#ead190", "#c6ab70"], ["#b3a184", "#958870"], ["#ddc57f", "#b8a25e"], ["#a8b59b", "#8a967c"], ["#e7d7a4", "#c2b07e"], ["#ba9f77", "#9a835e"], ["#d9cca8", "#b6a884"]];
  function lerp(a, b, t) { return a + (b - a) * t; }
  function cl(t) { return t < 0 ? 0 : t > 1 ? 1 : t; }
  function ease(t) { return t < .5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2; }
  function g(x) { var d = x - TX; return Math.exp(-d * d / (2 * SIG * SIG)); }
  function hx(h) { return [parseInt(h.substr(1, 2), 16), parseInt(h.substr(3, 2), 16), parseInt(h.substr(5, 2), 16)]; }
  function mix(a, b, t) { var A = hx(a), B = hx(b); return "rgb(" + [0, 1, 2].map(function (i) { return Math.round(lerp(A[i], B[i], t)); }).join(",") + ")"; }
  function f1(n) { return Math.round(n * 10) / 10; }
  function esc(s) { return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;"); }

  var FULL = [500, 300, 1000], PALEO = [470, 250, 620];
  var SC = [
    { cam: PALEO, t: "Cet homme est un paléontologue : il recherche des traces d'anciens organismes vivants par l'étude des fossiles." },
    { cam: [440, 258, 300], t: "Il vient de découvrir le fossile d'un très vieil animal marin à carapace, appelé trilobite." },
    { cam: [380, 400, 460], cut: 1, t: "Cet animal vivait dans les fonds marins il y a environ 470 millions d'années.", f: function (s, p) { s.tri.x = lerp(220, TX, p); s.tri.y = 392 + 10 * p + 4 * Math.sin(p * 12); s.tri.walk = p; } },
    { cam: [430, 420, 360], t: "À sa mort, son corps repose sur le fond.", f: function (s, p) { s.tri.x = TX; s.tri.y = 402; s.tri.bed = p; } },
    { cam: [430, 430, 280], t: "Progressivement, les parties « molles » de l'animal disparaissent pour ne laisser que la carapace.", f: function (s, p) { s.tri.soft = 1 - p; } },
    { cam: [430, 410, 560], t: "Avec le temps, les sédiments (vase, sable) viennent remplir et recouvrir sa dépouille, la mettant ainsi à l'abri de l'oxygène.", f: function (s, p) { s.grow[1] = p; s.algae = 1 - p; s.snow = p < 1 ? 1 : 0; s.snowT = p; } },
    { cam: FULL, t: "Les couches de sédiments s'accumulent, la pression et la température augmentent…", f: function (s, p) { s.grow[2] = cl(p * 2); s.grow[3] = cl(p * 2 - 1); s.snow = p < 1 ? 1 : 0; s.snowT = p; s.press = p < 1 ? p : 0; } },
    { cam: FULL, t: "Les matériaux se transforment progressivement en roche : le processus de fossilisation commence.", f: function (s, p) { for (var k = 0; k < 4; k++) s.lith[k] = p; } },
    { cam: [430, 425, 300], lab: "🔍 Zoom", t: "Première possibilité, la fossilisation par minéralisation : sous l'effet de réactions chimiques, la carapace se transforme elle-même en roche. Le fossile est une copie conforme du trilobite original.", f: function (s, p) { s.tri.min = p; s.tag = "Possibilité 1 : minéralisation"; } },
    { cam: [430, 425, 300], lab: "🔍 Zoom", t: "Deuxième possibilité, la fossilisation par moulage : les sédiments à l'extérieur et à l'intérieur de la carapace se transforment en roche, la carapace disparaît. On obtient ainsi un moulage des parties internes et externes de l'animal.", f: function (s, p) { s.tri.mould = p; s.tag = "Possibilité 2 : moulage"; } },
    { cam: [690, 300, 640], t: "Des millions d'années plus tard, la mer recouvre toujours la région. Une autre espèce marine y vit : une ammonite (il y a environ 180 millions d'années).", f: function (s, p) { s.tri.mould = 0; s.amm.show = 1; s.amm.x = lerp(1010, AX, p); s.amm.y = lerp(236, 268, p) + 5 * Math.sin(p * 10); } },
    { cam: [760, 300, 520], t: "À sa mort, elle tombe à son tour sur le fond, sur les couches qui recouvrent déjà le trilobite.", f: function (s, p) { s.amm.bed = p; s.amm.soft = 1 - p; } },
    { cam: FULL, t: "De nouveaux sédiments la recouvrent puis se transforment en roche : l'ammonite devient fossile à son tour.", f: function (s, p) { s.grow[4] = cl(p * 3); s.grow[5] = cl(p * 3 - 1); s.grow[6] = cl(p * 3 - 2); for (var k = 4; k < 7; k++) s.lith[k] = cl(p * 1.5 - .5); s.amm.min = cl(p * 1.5 - .5); s.snow = p < 1 ? 1 : 0; s.snowT = p; } },
    { cam: FULL, key: 1, lab: "✅ Règle clé · Principe de superposition", t: "Chaque couche s'est déposée sur la précédente : la plus ancienne est en bas, la plus récente en haut (sauf si les couches ont été déformées ou retournées après leur dépôt).", f: function (s, p) { s.labels = p; } },
    { cam: FULL, key: 1, lab: "✅ Règle clé · Chronologie relative", t: "Le fossile du trilobite est dans une couche plus basse que celui de l'ammonite : le trilobite est donc mort avant l'ammonite. La position des fossiles donne l'ordre des événements, pas leur âge en années.", f: function (s, p) { s.labels = 1; s.chrono = p; } },
    { cam: FULL, t: "Par la suite, les mouvements géologiques déplacent les couches rocheuses : la mer se retire, les couches se soulèvent et se plissent, sans changer d'ordre…", f: function (s, p) { s.labels = 0; s.chrono = 0; s.sea = 1 - p; s.fold = .4 * p; s.clouds = p; } },
    { cam: FULL, t: "…et font resurgir à la surface les strates profondes de la croûte terrestre.", f: function (s, p) { s.fold = .4 + .6 * p; } },
    { cam: FULL, t: "Enfin, l'érosion du vent et de la pluie met à nu notre trilobite fossilisé…", f: function (s, p) { s.ero = p; s.rain = p < 1 ? 1 : 0; s.rainT = p; } },
    { cam: PALEO, t: "Et c'est ainsi que notre paléontologue a pu faire une belle découverte !", f: function (s, p) { s.rain = 0; s.paleo = p; } }
  ];
  var N = SC.length;

  function init() {
    return { grow: [1, 0, 0, 0, 0, 0, 0], lith: [0, 0, 0, 0, 0, 0, 0], fold: 0, sea: 1, ero: 0, rain: 0, rainT: 0, clouds: 0, algae: 1, snow: 0, snowT: 0, press: 0,
      tri: { x: 220, y: 392, bed: 0, soft: 1, min: 0, mould: 0, walk: 0 }, amm: { show: 0, x: 1010, y: 236, bed: 0, soft: 1, min: 0 },
      labels: 0, chrono: 0, paleo: 0, tag: "" };
  }
  function stateAt(i, p) {
    var s = init(), k;
    if (i <= 1) { for (k = 2; k < N; k++) SC[k].f(s, 1); s.paleo = 1; s.tag = ""; return s; }
    for (k = 2; k < i; k++) { SC[k].f(s, 1); s.tag = ""; }
    SC[i].f(s, p); return s;
  }
  function top(s, k, x) { var t = 0; for (var j = 1; j <= k; j++) t += s.grow[j]; return BASE - TH * t - s.fold * AF * g(x); }
  function capY(s) { return s.ero > 0 ? lerp(-150, CAP, s.ero) : -1000; }
  function lowestTop(s) { var k = 6; while (k > 0 && s.grow[k] <= 0) k--; return top(s, k, 500); }

  function trilo(s) {
    var T = s.tri; if (!T) return "";
    var y = lerp(T.y, top(s, 0, T.x) - 7, T.bed), w = T.walk ? Math.sin(T.walk * 40) * 2 : 0;
    var c = mix("#a9572f", "#6f8193", T.min), d = mix("#7a3a1d", "#4b5866", T.min), o = "";
    o += '<g transform="translate(' + f1(T.x) + ',' + f1(y) + ')">';
    if (T.soft > 0) {
      o += '<g opacity="' + f1(T.soft) + '" stroke="#6b3118" stroke-width="2" fill="none" stroke-linecap="round">';
      o += '<path d="M-34,-5 Q-50,-12 -60,-24"/><path d="M-34,5 Q-50,12 -60,24"/>';
      for (var i = 0; i < 7; i++) { var lx = -8 + i * 5; o += '<path d="M' + lx + ',-13 L' + f1(lx - 3 + w) + ',-21"/><path d="M' + lx + ',13 L' + f1(lx - 3 - w) + ',21"/>'; }
      o += '</g>';
    }
    var shell = '<path d="M-10,-17 Q-37,-16 -37,0 Q-37,16 -10,17 Z"/><rect x="-11" y="-14" width="29" height="28" rx="4"/><path d="M17,-13 Q35,-10 35,0 Q35,10 17,13 Z"/>';
    var lines = '<path d="M-28,0 L30,0 M-4,-14 L-4,14 M1,-14 L1,14 M6,-14 L6,14 M11,-14 L11,14 M16,-14 L16,14 M-10,-6 L30,-5 M-10,6 L30,5"/>';
    o += '<g opacity="' + f1(1 - T.mould) + '"><g fill="' + c + '" stroke="' + d + '" stroke-width="2">' + shell + '</g><g stroke="' + d + '" stroke-width="1.6" fill="none">' + lines + '</g><circle cx="-22" cy="-8" r="3" fill="' + d + '"/><circle cx="-22" cy="8" r="3" fill="' + d + '"/></g>';
    if (T.mould > 0) o += '<g opacity="' + f1(T.mould) + '"><g fill="#a3946f" stroke="#3d3122" stroke-width="2" stroke-dasharray="4 3">' + shell + '</g><g stroke="#5e4f37" stroke-width="1.4" fill="none">' + lines + '</g></g>';
    return o + '</g>';
  }
  function ammo(s) {
    var A = s.amm; if (!A.show) return "";
    var y = lerp(A.y, top(s, 3, A.x) - 16, A.bed), c = mix("#c98c49", "#7b8995", A.min), d = mix("#7b4f1f", "#4b5866", A.min), o = "";
    o += '<g transform="translate(' + f1(A.x) + ',' + f1(y) + ')">';
    if (A.soft > 0) o += '<g opacity="' + f1(A.soft) + '" stroke="#b5643a" stroke-width="3" stroke-linecap="round" fill="none"><path d="M-18,4 Q-32,8 -40,2"/><path d="M-18,8 Q-30,16 -38,16"/><path d="M-18,0 Q-30,-4 -40,-8"/></g>';
    o += '<circle r="20" fill="' + c + '" stroke="' + d + '" stroke-width="2"/><circle r="12" fill="none" stroke="' + d + '" stroke-width="2"/><circle r="5" fill="none" stroke="' + d + '" stroke-width="2"/>';
    for (var i = 0; i < 14; i++) { var a = i / 14 * 6.283; o += '<line x1="' + f1(12 * Math.cos(a)) + '" y1="' + f1(12 * Math.sin(a)) + '" x2="' + f1(19 * Math.cos(a)) + '" y2="' + f1(19 * Math.sin(a)) + '" stroke="' + d + '" stroke-width="1.4"/>'; }
    return o + '</g>';
  }
  function txt(x, y, t, fs, anchor, fill) {
    return '<text x="' + f1(x) + '" y="' + f1(y) + '" font-size="' + f1(fs) + '" font-weight="700" text-anchor="' + (anchor || "middle") + '" fill="' + (fill || "#10242a") + '" stroke="#fff" stroke-width="' + f1(fs * .22) + '" paint-order="stroke" stroke-linejoin="round" font-family="-apple-system,BlinkMacSystemFont,Segoe UI,Roboto,Arial,sans-serif">' + esc(t) + '</text>';
  }

  function draw(s, cam, fs) {
    var o = "", k, x, cap = capY(s), wy = 40;
    o += '<defs><linearGradient id="fossSky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#9fd3ea"/><stop offset="1" stop-color="#eef8fb"/></linearGradient></defs>';
    o += '<rect x="-200" y="-400" width="1400" height="1200" fill="url(#fossSky)"/><circle cx="930" cy="60" r="34" fill="#ffd968"/>';
    if (s.clouds > 0) o += '<g fill="#fff" opacity="' + f1(s.clouds * .95) + '"><ellipse cx="200" cy="70" rx="80" ry="24"/><ellipse cx="250" cy="55" rx="50" ry="22"/><ellipse cx="700" cy="95" rx="90" ry="22"/></g>';
    if (s.sea > 0) o += '<g opacity="' + f1(s.sea) + '"><rect x="-200" y="' + wy + '" width="1400" height="800" fill="#4aa9c6"/><path d="M-200,' + wy + ' q25,-8 50,0 t50,0 t50,0 t50,0 t50,0 t50,0 t50,0 t50,0 t50,0 t50,0 t50,0 t50,0 t50,0 t50,0 t50,0 t50,0 t50,0 t50,0 t50,0 t50,0 t50,0 t50,0 t50,0 t50,0 t50,0 t50,0 t50,0 t50,0" fill="none" stroke="#e6f6fb" stroke-width="3"/></g>';
    if (s.algae > 0) { var ay = top(s, 0, 340); o += '<g opacity="' + f1(s.algae) + '" fill="none" stroke="#1f7a4c" stroke-width="5" stroke-linecap="round"><path d="M330,' + ay + ' q-12,-20 2,-38 q10,-14 -2,-30"/><path d="M345,' + ay + ' q10,-18 -2,-34"/><path d="M528,' + top(s, 0, 528) + ' q-10,-22 4,-40 q12,-14 0,-28"/><path d="M542,' + top(s, 0, 542) + ' q12,-16 2,-30"/></g>'; }
    if (s.snow) { var lt = lowestTop(s); for (k = 0; k < 40; k++) { x = (k * 137) % 1000; var yy = 60 + ((k * 71 + s.snowT * 520) % Math.max(40, lt - 70)); o += '<circle cx="' + x + '" cy="' + f1(yy) + '" r="2.6" fill="#f6ebc8" opacity=".9"/>'; } }
    // couches : chaque bande entre sa limite supérieure et celle de la couche du dessous, rabotées par l'érosion
    for (k = 0; k < 7; k++) {
      if (k > 0 && s.grow[k] <= 0.001) continue;
      var up = [], dn = [];
      for (x = -220; x <= 1220; x += 20) { up.push(f1(x) + "," + f1(Math.max(top(s, k, x), cap))); dn.push(f1(x) + "," + f1(k ? Math.max(top(s, k - 1, x), cap) : 800)); }
      o += '<path d="M' + up.join(" L") + " L" + dn.reverse().join(" L") + ' Z" fill="' + mix(COL[k][0], COL[k][1], s.lith[k]) + '" stroke="' + mix("#8a7350", "#4d3e2a", s.lith[k]) + '" stroke-width="2"/>';
    }
    if (s.press > 0) for (k = 0; k < 5; k++) { x = 120 + k * 190; var py = lowestTop(s) - 60; o += '<path d="M' + x + ',' + f1(py) + ' l0,36 m-10,-12 l10,12 l10,-12" stroke="#7b2d1a" stroke-width="4" fill="none" opacity="' + f1(Math.sin(s.press * 3.14)) + '"/>'; }
    o += trilo(s) + ammo(s);
    if (s.rain) for (k = 0; k < 70; k++) { x = (k * 89) % 1100 - 50; var ry = ((k * 53 + s.rainT * 2400) % 330) - 40; o += '<line x1="' + x + '" y1="' + f1(ry) + '" x2="' + (x - 8) + '" y2="' + f1(ry + 22) + '" stroke="#5c7f9f" stroke-width="2.5" opacity=".7"/>'; }
    if (s.paleo > 0) {
      o += '<g opacity="' + f1(s.paleo) + '" transform="translate(505,' + CAP + ')">';
      o += '<path d="M-2,-24 L-22,-6 L-4,-1" stroke="#4a3b2a" stroke-width="8" fill="none" stroke-linejoin="round"/><path d="M8,-24 L12,-1" stroke="#4a3b2a" stroke-width="8"/>';
      o += '<rect x="-9" y="-56" width="22" height="34" rx="7" fill="#5f7d3a"/><path d="M-4,-48 L-48,-12" stroke="#e5b48a" stroke-width="6" stroke-linecap="round"/>';
      o += '<path d="M-48,-12 l-6,-12 m-3,0 l10,0" stroke="#3a3a3a" stroke-width="4" stroke-linecap="round"/>';
      o += '<circle cx="3" cy="-66" r="10" fill="#e8b98f"/><ellipse cx="3" cy="-73" rx="18" ry="4" fill="#8a6b3c"/><rect x="-6" y="-84" width="18" height="11" rx="4" fill="#8a6b3c"/><rect x="12" y="-52" width="16" height="22" rx="4" fill="#6b5a3a"/></g>';
    }
    if (s.labels > 0) {
      o += '<g opacity="' + f1(s.labels) + '">';
      for (k = 0; k < 7; k++) { var a = top(s, k, 60), b = k ? top(s, k - 1, 60) : a + 60; o += txt(56, (a + b) / 2 + fs * .35, String(k + 1), fs); }
      var t6 = top(s, 6, 950);
      o += '<path d="M955,560 L955,' + f1(t6 + 22) + '" stroke="#10242a" stroke-width="6"/><path d="M941,' + f1(t6 + 40) + ' L955,' + f1(t6 + 14) + ' L969,' + f1(t6 + 40) + ' Z" fill="#10242a"/>';
      o += txt(938, t6 + 30 + fs * .3, "plus récente", fs, "end") + txt(938, 556, "plus ancienne", fs, "end") + txt(938, 400 + fs * .3, "temps ↑", fs, "end");
      o += '</g>';
    }
    if (s.chrono > 0) {
      var ty = top(s, 0, TX) - 7, ay2 = top(s, 3, AX) - 16;
      o += '<g opacity="' + f1(s.chrono) + '"><circle cx="' + TX + '" cy="' + f1(ty) + '" r="46" fill="none" stroke="#b3261e" stroke-width="5" stroke-dasharray="10 6"/><circle cx="' + AX + '" cy="' + f1(ay2) + '" r="36" fill="none" stroke="#b3261e" stroke-width="5" stroke-dasharray="10 6"/>';
      o += txt(TX, ty + 46 + fs * 1.1, "① Trilobite : mort en premier", fs, "middle", "#7d1a14") + txt(985, top(s, 6, AX) - 14, "② Ammonite : morte après", fs, "end", "#7d1a14") + '</g>';
    }
    if (s.tag) o += txt(cam[0] - cam[2] / 2 + fs * .5, cam[1] - cam[2] * .3 + fs * 1.75, s.tag, fs, "start");
    return o;
  }

  // ---------- interface ----------
  var sec = document.createElement("section");
  sec.id = "fossIntro"; sec.className = "wrap foss"; sec.setAttribute("aria-labelledby", "fossTitle");
  sec.innerHTML = '<div class="foss-card" id="fossCard"><p class="kicker">Introduction · contexte</p><h2 id="fossTitle">Comment un animal marin devient-il un fossile ?</h2>' +
    '<p class="foss-lead">Regarde l\'animation avant de commencer : elle explique la sédimentation, la fossilisation et la façon de lire l\'ordre des couches.</p>' +
    '<div class="foss-stage"><svg id="fossSvg" viewBox="0 0 1000 600" role="img" aria-label="Animation : la fossilisation" xmlns="http://www.w3.org/2000/svg"></svg></div>' +
    '<div class="foss-bar" aria-hidden="true"><i id="fossBar"></i></div>' +
    '<div class="foss-cap" id="fossCap"><span class="lab" id="fossLab"></span><p id="fossTxt" aria-live="polite"></p></div>' +
    '<div class="foss-ctrl" role="group" aria-label="Commandes de l\'animation"><button type="button" class="main" id="fossPlay">▶ Lecture</button><button type="button" id="fossPrev" aria-label="Étape précédente">◀ Précédent</button><button type="button" id="fossNext" aria-label="Étape suivante">Suivant ▶</button><button type="button" id="fossRe">↺ Recommencer</button><span class="num" id="fossNum"></span></div>' +
    '<div class="foss-go"><button type="button" id="fossGo">Passer à l\'activité ↓</button></div>' +
    '<p class="foss-src">D\'après l\'animation « La fossilisation » (récit du trilobite), recréée pour l\'iPad ; l\'ammonite et la lecture de la superposition ont été ajoutées. Schéma simplifié : tailles, épaisseurs et durées ne sont pas à l\'échelle.</p></div>' +
    '<div class="foss-mini" id="fossMini" hidden><button type="button" id="fossOpen">🎬 Revoir l\'animation d\'introduction : la fossilisation et la superposition des couches</button></div>';
  main.parentNode.insertBefore(sec, main);
  function $(id) { return document.getElementById(id); }
  var svg = $("fossSvg"), cur = 0, p = 1, playing = false, holdLeft = 0, raf = 0, last = 0, DUR = 2600;
  function hold(i) { return Math.max(3800, SC[i].t.length * 62); }
  function camAt(i, q) { var b = SC[i].cam; if (i === 0 || SC[i].cut) return b; var a = SC[i - 1].cam; return [lerp(a[0], b[0], q), lerp(a[1], b[1], q), lerp(a[2], b[2], q)]; }
  function render() {
    var q = ease(p), cam = camAt(cur, q), s = stateAt(cur, q);
    var px = svg.clientWidth || 700, fs = 23 / (px / cam[2]);
    svg.setAttribute("viewBox", f1(cam[0] - cam[2] / 2) + " " + f1(cam[1] - cam[2] * .3) + " " + f1(cam[2]) + " " + f1(cam[2] * .6));
    svg.innerHTML = draw(s, cam, fs);
  }
  function ui() {
    var S = SC[cur];
    $("fossTxt").textContent = S.t; $("fossLab").textContent = S.lab || "📖 Récit";
    $("fossCap").classList.toggle("key", !!S.key);
    $("fossNum").textContent = "Étape " + (cur + 1) + " / " + N;
    $("fossBar").style.width = ((cur + 1) / N * 100) + "%";
    $("fossPrev").disabled = cur === 0; $("fossNext").disabled = cur === N - 1;
    $("fossPlay").textContent = playing ? "⏸ Pause" : (cur === N - 1 && p >= 1 ? "▶ Revoir" : "▶ Lecture");
    svg.setAttribute("aria-label", "Animation, étape " + (cur + 1) + " sur " + N + " : " + S.t);
  }
  function kick() { if (!raf) raf = requestAnimationFrame(frame); }
  function frame(ts) {
    raf = 0; var dt = last ? Math.min(100, ts - last) : 16; last = ts;
    if (p < 1) { p = RM ? 1 : Math.min(1, p + dt / DUR); if (p >= 1) holdLeft = hold(cur); }
    else if (playing) { holdLeft -= dt; if (holdLeft <= 0) { if (cur < N - 1) { cur++; p = RM ? 1 : 0; holdLeft = hold(cur); ui(); } else { playing = false; ui(); } } }
    render();
    if (p < 1 || playing) kick(); else last = 0;
  }
  function go(i, anim) { cur = Math.max(0, Math.min(N - 1, i)); p = anim && !RM ? 0 : 1; holdLeft = hold(cur); ui(); render(); if (p < 1 || playing) kick(); }
  function setPlay(v) { playing = v; if (v && cur === N - 1 && p >= 1) { go(0, true); return; } ui(); if (v) kick(); }
  $("fossPlay").addEventListener("click", function () { setPlay(!playing); });
  $("fossPrev").addEventListener("click", function () { playing = false; go(cur - 1, false); });
  $("fossNext").addEventListener("click", function () { playing = false; go(cur + 1, true); });
  $("fossRe").addEventListener("click", function () { playing = true; go(0, true); });
  function collapse(c) { $("fossCard").hidden = c; $("fossMini").hidden = !c; }
  $("fossGo").addEventListener("click", function () { playing = false; ui(); sset("1"); collapse(true); try { $("fossMini").scrollIntoView({ block: "start" }); } catch (e) {} });
  $("fossOpen").addEventListener("click", function () { collapse(false); go(0, false); try { sec.scrollIntoView({ block: "start" }); } catch (e) {} });
  document.addEventListener("visibilitychange", function () { if (document.hidden && playing) { playing = false; ui(); } });
  window.addEventListener("resize", function () { if (!$("fossCard").hidden) render(); });
  window.FOSS_INTRO = { go: function (i) { playing = false; go(i, false); }, n: N, state: function () { return { step: cur, p: p, playing: playing }; } };
  holdLeft = hold(0); collapse(sget() === "1"); ui(); render();
})();
