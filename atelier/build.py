#!/usr/bin/env python3
"""Construit les 3 apps v2 (source « artifact ») puis les adapte pour GitHub Pages avec outils/adapter.py."""
import pathlib, subprocess, sys
ROOT = pathlib.Path(__file__).parent; SVT = ROOT.parent  # le dépôt svt (atelier/ est à sa racine)
SRC = ROOT / "src"; SRC.mkdir(exist_ok=True)
DEST = SVT / "terminale" / "theme-1"
APPS = {
  "cycle-mouche": dict(title="Le cycle de vie de la mouche · Mission 7", h1="Comment la mouche se reproduit-elle et se développe-t-elle ?",
      sub="Les quatre stades à la loupe, le cycle de la fiche à compléter, deux semaines dans l'élevage de la base, l'expérience de Redi et la fécondation dans l'eau ou dans l'air. Deux versions : guidée ou exigeante.", js=["kit.js", "mch_widgets.js", "mch_data.js", "lune.js", "labs.js"], css=["mouv.css", "lune.css", "chloro.css", "seve.css", "rvg.css", "mch.css", "labs.css"],
      root="5e/mission-7/reproduction", eyebrow="5e EIST · Mission 7 · Nourrir les marsonautes · Activité 4",
      foot="Aucune donnée n'est envoyée : les réponses restent sur cet appareil. Les animations et les TP virtuels sont des modèles simplifiés ; les données simulées sont signalées par ⚠. Lycée Français Vauban · EIST 5e."),
  "evolution-biodiversite-temps": dict(title="La biodiversité au cours du temps", h1="Comment la biodiversité a-t-elle évolué au cours du temps ?",
      sub="Voyage dans le temps de la Guadeloupe au Carbonifère, foraminifères à la loupe binoculaire, carotte de la limite K/T, grandes crises, Amazonie et maïs. Deux versions : guidée ou exigeante.", js=["kit.js", "kt_widgets.js", "kt_data.js", "lune.js", "labs.js", "fossil_intro.js"], css=["svt.css", "mouv.css", "lune.css", "kt.css", "labs.css", "fossil_intro.css"],
      root="2nde/theme-1/biodiversite-temps", eyebrow="2nde SVT · Thème 1 · Chapitre 3 · Biodiversité actuelle et passée · Activité 2",
      foot="Aucune donnée n'est envoyée : les réponses restent sur cet appareil. Les scènes et les documents sont redessinés ; les valeurs simulées ou approchées sont signalées par ⚠. Lycée Français Vauban · SVT 2nde."),
  "drepanocytose-paludisme": dict(title="Drépanocytose et paludisme", h1="La sélection naturelle chez l'être humain : drépanocytose et paludisme",
      sub="Un comparateur de séquences (HbA et HbS), des globules rouges en faucille, une carte de l'Afrique et un simulateur de sélection. Deux versions : guidée ou exigeante.", js=["kit.js", "drepa_widgets.js", "drepa_data.js", "lune.js", "labs.js"], css=["svt.css", "mouv.css", "lune.css", "drepa.css", "labs.css"],
      root="2nde/theme-1/forces-evolutives", eyebrow="2nde SVT · Thème 1 · Chapitre 3 · Biodiversité actuelle et passée · Activité 5.1",
      foot="Aucune donnée n'est envoyée : les réponses restent sur cet appareil. Les séquences sont celles du gène humain de la chaîne β (30 premiers codons) ; la carte et le simulateur sont simplifiés, les valeurs approchées ou simulées sont signalées par ⚠. Lycée Français Vauban · SVT 2nde."),
  "symbioses-coevolution": dict(title="Symbioses et co-évolution", h1="Vivre ensemble pour réussir",
      sub="Lichen au microscope, rochers nus, trèfles à nodosités, schéma fonctionnel et orchidée de Darwin : entraîne-toi sur des associations entre espèces. Deux versions : guidée ou exigeante.", js=["kit.js", "sym8_widgets.js", "sym8_data.js", "lune.js", "labs.js"], css=["svt.css", "mouv.css", "lune.css", "sym8.css", "labs.css"],
      root="3e/vivant-evolution/ch3-diversite-evolution", eyebrow="3e SVT · Diversité et évolution des êtres vivants · Activité 8 · Entraînement",
      foot="Aucune donnée n'est envoyée : les réponses restent sur cet appareil. Les résultats des expériences sont simulés et signalés ⚠. Lycée Français Vauban · SVT 3e."),
  "histoire-de-la-vie": dict(title="L'histoire de la vie sur Terre", h1="Un voyage de 600 millions d'années",
      sub="Voyage sur la frise de l'histoire de la vie, date l'apparition des grands groupes, puis lis l'évolution des ammonites sur un graphique. Deux versions : guidée ou exigeante.", js=["kit.js", "vie7_widgets.js", "vie7_data.js", "lune.js", "labs.js"], css=["svt.css", "mouv.css", "lune.css", "vie7.css", "labs.css"],
      root="3e/vivant-evolution/ch3-diversite-evolution", eyebrow="3e SVT · Diversité et évolution des êtres vivants · Activité 7",
      foot="Aucune donnée n'est envoyée : les réponses restent sur cet appareil. Les valeurs du graphique des ammonites sont approximatives (lues sur le document). Lycée Français Vauban · SVT 3e."),
  "biodiversity-levels-dnl": dict(title="The levels of biodiversity (DNL)", h1="Species, relatives and the levels of biodiversity", lang="en", en=["labs_en.json", "lune_en.json", "pomme_en.json", "bio_en.json"], en_files=["bio_widgets.js", "bio.js"],
      sub="Science in English: cross ducks, turn nested groups into a family tree, then explore a lake, a forest and a field. Two versions: guided or advanced.", js=["kit.js", "dnl.js", "bio_widgets.js", "bio_en_data.js", "bio.js", "labs.js"], css=["svt.css", "mouv.css", "bio.css", "dnl.css", "labs.css"],
      root="2nde/theme-1/echelles-biodiversite", eyebrow="Year 11 (2nde) · DNL Biology · Theme 1 · Chapter 3 · Biodiversity, past and present · Activity 1",
      foot="No data is sent: your answers stay on this device. Simulated data are flagged with ⚠. Lycée Français Vauban · DNL Biology."),
 "oeil-temoin-evolution": dict(title="L'œil, un témoin de l'évolution", h1="L'œil, un témoin de l'évolution",
      sub="Explore l'œil humain, trouve ta tache aveugle, compare les yeux de sept êtres vivants sur un arbre de parenté, puis reconstitue les grandes étapes de l'évolution de l'œil. Deux versions : guidée ou exigeante.", js=["kit.js", "oeil_widgets.js", "oeil_data.js", "lune.js", "labs.js"], css=["mouv.css", "lune.css", "simc.css", "oeil.css", "labs.css"],
      root="terminale/theme-3/3-2-evolution-grille-lecture", eyebrow="Terminale · Enseignement scientifique · Thème 3 · Chapitre 2 · L'évolution comme grille de lecture du monde · Activité 1",
      foot="Aucune donnée n'est envoyée : les réponses restent sur cet appareil. Schémas très simplifiés, d'après la fiche « L'œil : une structure imparfaite, à l'histoire évolutive complexe ». Rétine de pieuvre ajoutée pour comparaison. Durée d'évolution de l'œil : Nilsson et Pelger, Proceedings of the Royal Society B, 1994. Lycée Français Vauban · Enseignement scientifique."),
  "traces-evolution-anatomie": dict(title="Des traces de l'évolution dans notre anatomie", h1="Des traces de l'évolution dans notre anatomie",
      sub="Suis le détour du nerf laryngé du poisson à la girafe, découvre pourquoi les hommes ont des tétons, simule l'avenir des dents de sagesse et cherche le meilleur compromis pour le bassin humain. Deux versions : guidée ou exigeante.", js=["kit.js", "anat_widgets.js", "anat_data.js", "lune.js", "labs.js"], css=["mouv.css", "lune.css", "simc.css", "anat.css", "labs.css"],
      root="terminale/theme-3/3-2-evolution-grille-lecture", eyebrow="Terminale · Enseignement scientifique · Thème 3 · Chapitre 2 · L'évolution comme grille de lecture du monde · Activité 2",
      foot="Aucune donnée n'est envoyée : les réponses restent sur cet appareil. Schémas très simplifiés, d'après la fiche « Des traces de l'évolution dans l'anatomie » et la synthèse du chapitre. Longueurs du nerf laryngé : ordres de grandeur. Dents de sagesse : populations simulées ; fréquence initiale d'après Carter et Worthington, Journal of Dental Research, 2015. Bassin : modèle qualitatif. Lycée Français Vauban · Enseignement scientifique."),
}
HEADER = """<header class="band"><div class="wrap"><div class="titles"><p class="eyebrow">{eyebrow}</p><h1>{h1}</h1><p class="sub">{sub}</p></div>
<div class="tools" role="toolbar" aria-label="Affichage"><button class="tbtn" id="fsMinus" type="button" aria-label="Réduire la taille du texte">A−</button><button class="tbtn" id="fsPlus" type="button" aria-label="Agrandir la taille du texte">A+</button><button class="tbtn" id="themeBtn" type="button">☾ Sombre</button><button class="tbtn" id="projBtn" type="button" aria-pressed="false">⛶ Projection</button>{extra}</div></div></header>
<nav class="tabs" aria-label="Sections"><div class="wrap tabsw"><div id="tabs" class="tabsl"></div><div id="tabx"></div></div></nav>
<main class="wrap" id="main"><p>Chargement…</p></main>
<footer class="wrap foot">{foot}</footer>
<noscript><p class="wrap">Cette application a besoin de JavaScript : ouvre le lien dans Safari (pas dans l'aperçu de Teams ou de Fichiers).</p></noscript>"""
def font_floor(css):
    """Moreira Labs : relève à 20 px minimum (taille par défaut et réduite) toute taille de texte plus petite déclarée dans les feuilles de l'app.
    Chaque règle concernée est redéclarée à l'identique (même sélecteur, même @media) avec font-size:max(20px, taille d'origine)."""
    import re as _re
    out = []; i = 0; n = len(css); stack = []
    css = _re.sub(r"/\*.*?\*/", "", css, flags=_re.S)
    n = len(css)
    def walk(s, media):
        j = 0
        while j < len(s):
            k = s.find("{", j)
            if k < 0: break
            sel = s[j:k].strip()
            # trouve l'accolade fermante correspondante
            d = 1; m = k + 1
            while m < len(s) and d:
                if s[m] == "{": d += 1
                elif s[m] == "}": d -= 1
                m += 1
            body = s[k + 1:m - 1]
            if sel.startswith("@media") or sel.startswith("@supports"):
                walk(body, media + [sel])
            elif sel.startswith("@"):
                pass
            else:
                for fs in _re.findall(r"font-size\s*:\s*([^;}!]+)", body):
                    v = fs.strip(); mm = _re.fullmatch(r"(\d*\.?\d+)(rem|em|px)", v)
                    if not mm or "svg" in sel or _re.search(r"(^|[\s,>])(text|tspan)\b", sel): continue
                    x, u = float(mm.group(1)), mm.group(2)
                    if (u in ("rem", "em") and x < 1) or (u == "px" and x < 20):
                        val = "20px" if u == "px" else f"max(20px,{v})"
                        rule = f"{sel}{{font-size:{val}}}"
                        for md in reversed(media): rule = f"{md}{{{rule}}}"
                        out.append(rule)
            j = m
    walk(css, [])
    return "\n/* Moreira Labs : tailles de texte relevées à 20 px minimum */\n" + "\n".join(dict.fromkeys(out)) + "\n"
def build(slug, cfg):
    css = (ROOT / "core.css").read_text() + "".join("\n" + (ROOT / c).read_text() for c in cfg["css"])
    css += font_floor(css)
    parts = {f: (ROOT / f).read_text() for f in cfg["js"]}
    pre = ""
    if cfg.get("lang") == "en":
        import json
        CORE_EN = {"locale": "en-GB", "dec": ".", "readHint": "Tap the graph to read a value.", "table": "Table of values", "light": "☀ Light", "dark": "☾ Dark", "dlNo": "Download is not available here: use “Copy” or “Show the teacher”.", "dlOk": "File offered for saving.", "dlDeclined": "Saving cancelled.", "dlBusy": "A request is already open: try again in a moment.", "dlFail": "Download not possible here: use “Copy”.", "dlDone": "File downloaded.", "name": "First name or number (optional, stays on this device)", "bDl": "⬇ Download (.txt)", "bCp": "⧉ Copy", "bMail": "✉ Send by email", "bShow": "👁 Show the teacher", "cpSel": "Text selected: copy it with ⌘C / Ctrl+C or the Copy menu.", "cpOk": "Report copied: paste it where your teacher asked.", "mailOk": "Your mail app should open with your report.", "bilanTxt": "Report text", "close": "Close", "student": "student", "subject": "Report ", "animRun": "▶ Start", "animPause": "⏸ Pause", "animResume": "▶ Resume", "animReset": "↺ Restart"}
        pre = "window.TP_LANG=\"en\";window.CORE_T=" + json.dumps(CORE_EN, ensure_ascii=False) + ";\n"
        # en : un fichier ou une liste de fichiers de paires [français, anglais], appliqués dans l'ordre ;
        # en_files : fichiers JS traduits (par défaut, le moteur seul)
        ens = cfg["en"] if isinstance(cfg["en"], list) else [cfg["en"]]
        for f in cfg.get("en_files", [cfg["js"][-1]]):
            for e in ens:
                for a, bb in json.loads((ROOT / e).read_text()): parts[f] = parts[f].replace(a, bb)
    js = pre + (ROOT / "core.js").read_text() + "\n" + "\n".join(parts[f] for f in cfg["js"])
    extra = '<button class="tbtn" id="timerBtn" type="button" aria-pressed="false">⏱ Mode DS</button>' if slug.startswith("entrainement") else ""
    body = HEADER.format(h1=cfg["h1"], sub=cfg["sub"], extra=extra, eyebrow=cfg.get("eyebrow", "Terminale · Enseignement scientifique · Thème 1 « Science, climat et société »"), foot=cfg.get("foot", "Aucune donnée n'est envoyée : les réponses restent sur cet appareil. Les données simulées portent la mention ⚠ Valeurs simulées. Lycée Français Vauban · Enseignement scientifique."))
    if cfg.get("lang") == "en":
        for a, bb in [("Réduire la taille du texte", "Smaller text"), ("Agrandir la taille du texte", "Larger text"), ("☾ Sombre", "☾ Dark"), ("⛶ Projection", "⛶ Projector"), ('aria-label="Affichage"', 'aria-label="Display"'), ("Chargement…", "Loading…"), ("Cette application a besoin de JavaScript : ouvre le lien dans Safari (pas dans l'aperçu de Teams ou de Fichiers).", "This app needs JavaScript: open the link in Safari (not in the Teams or Files preview).")]: body = body.replace(a, bb)
    src = f'<title>{cfg["title"]}</title>\n<meta name="claude:viewport-fit-sides" content="cover">\n<style>\n{css}\n</style>\n{body}\n<script>\n{js}\n</script>\n'
    p = SRC / f"{slug}.html"; p.write_text(src)
    out = subprocess.check_output([sys.executable, str(SVT / "outils" / "adapter.py"), str(p), str((SVT / cfg["root"] if cfg.get("root") else DEST / cfg["dest"] if cfg.get("dest") else DEST) / f"{slug}.html")] + (["--lang", "en"] if cfg.get("lang") == "en" else []), text=True)
    print(out.strip())
only = sys.argv[1:]
for slug, cfg in APPS.items():
    if only and not any(o in slug for o in only): continue
    if all((ROOT / f).exists() for f in cfg["js"]): build(slug, cfg)
