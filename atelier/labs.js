/* ===== Moreira Labs · lisibilité des schémas et barre d'onglets =====
   (corrigé avant l'affichage : l'observateur s'exécute avant que le navigateur ne peigne l'image suivante, même pendant une animation)
   1. Aucun texte de schéma SVG affiché sous 20 px : la taille est relevée à l'affichage, quelle que soit l'échelle du dessin.
   2. Sur téléphone, la barre d'onglets signale par un fondu qu'elle défile, et l'onglet courant reste visible. */
(function () {
  "use strict";
  const MIN = 20;
  function fixText(t) {
    try {
      if (!t.textContent || !t.textContent.trim()) return;
      const m = t.getScreenCTM && t.getScreenCTM(); if (!m) return;
      const sc = Math.hypot(m.a, m.b); if (!sc || !isFinite(sc)) return;
      const fs = parseFloat(getComputedStyle(t).fontSize); if (!fs) return;
      if (fs * sc < MIN - 0.3) t.style.fontSize = (MIN / sc).toFixed(2) + "px";
    } catch (e) {}
  }
  function fixSvg(svg) { if (!svg || !svg.isConnected || !svg.getClientRects().length) return; svg.querySelectorAll("text, tspan").forEach(fixText); }
  const pending = new Set(); let raf = 0;
  function flush() { raf = 0; pending.forEach(fixSvg); pending.clear(); }
  function queue(svg) { pending.add(svg); if (!raf) raf = requestAnimationFrame(flush); }
  function sweep() { document.querySelectorAll("svg").forEach(queue); }
  function tabs() {
    const l = document.getElementById("tabs"); if (!l) return;
    const upd = () => { l.classList.toggle("more-r", l.scrollLeft + l.clientWidth < l.scrollWidth - 4); l.classList.toggle("more-l", l.scrollLeft > 4); };
    l.addEventListener("scroll", upd, { passive: true }); upd();
    new MutationObserver(() => { const c = l.querySelector("[aria-current]"); if (c && l.scrollWidth > l.clientWidth) { try { c.scrollIntoView({ block: "nearest", inline: "nearest" }); } catch (e) {} } upd(); }).observe(l, { childList: true, subtree: true });
    window.addEventListener("resize", upd);
  }
  function start() {
    const mo = new MutationObserver(ms => { const set = new Set(); ms.forEach(m => { const n = m.target.nodeType === 1 ? m.target : m.target.parentElement; if (!n) return; const s = n.closest ? n.closest("svg") : null; if (s) set.add(s); else if (n.querySelectorAll) n.querySelectorAll("svg").forEach(x => set.add(x)); }); set.forEach(fixSvg); });
    mo.observe(document.body, { childList: true, subtree: true, characterData: true });
    window.addEventListener("resize", sweep);
    document.addEventListener("toggle", sweep, true);
    document.addEventListener("click", () => setTimeout(sweep, 60), true);
    sweep(); tabs();
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", start); else start();
})();
