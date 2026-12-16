# Moreira Labs

Version de travail **parallèle** au dépôt [`fontesmoreira-star/svt`](https://github.com/fontesmoreira-star/svt) : les dernières activités de chaque niveau, retravaillées après relecture pédagogique et esthétique. Le dépôt `svt` et son site n'ont pas été modifiés. Les activités de 4e ne sont pas reprises.

Site : https://fontesmoreira-star.github.io/moreira-labs/

## Les activités

| Niveau | Activité | Page |
|---|---|---|
| 5e EIST | Le cycle de vie de la mouche (Mission 7) | [cycle-mouche.html](5e/mission-7/reproduction/cycle-mouche.html) |
| 3e SVT | Symbioses et co-évolution (activité 8) | [symbioses-coevolution.html](3e/vivant-evolution/ch3-diversite-evolution/symbioses-coevolution.html) |
| 3e SVT | L'histoire de la vie sur Terre (activité 7) | [histoire-de-la-vie.html](3e/vivant-evolution/ch3-diversite-evolution/histoire-de-la-vie.html) |
| 2nde SVT (DNL) | The levels of biodiversity | [biodiversity-levels-dnl.html](2nde/theme-1/echelles-biodiversite/biodiversity-levels-dnl.html) |
| 2nde SVT | La biodiversité au cours du temps (chap. 3, activité 2, foraminifères) | [evolution-biodiversite-temps.html](2nde/theme-1/biodiversite-temps/evolution-biodiversite-temps.html) |
| 2nde SVT | Drépanocytose et paludisme (activité 5.1) | [drepanocytose-paludisme.html](2nde/theme-1/forces-evolutives/drepanocytose-paludisme.html) |
| Terminale ES | Des traces de l'évolution dans notre anatomie | [traces-evolution-anatomie.html](terminale/theme-3/3-2-evolution-grille-lecture/traces-evolution-anatomie.html) |
| Terminale ES | L'œil, un témoin de l'évolution | [oeil-temoin-evolution.html](terminale/theme-3/3-2-evolution-grille-lecture/oeil-temoin-evolution.html) |

Les chemins sont les mêmes que dans `svt` : une page validée peut y être recopiée telle quelle.

## Ce qui a changé

### Moteur commun (`atelier/lune.js`, `atelier/bio.js`, nouveaux `atelier/labs.js` et `atelier/labs.css`)
- **QCM mélangés à l'affichage** : avant, la bonne réponse des versions guidées était toujours en A (69 QCM sur 69). L'ordre est maintenant tiré pour chaque élève (graine gardée avec sa progression : même ordre s'il recharge, ordre différent pour son voisin). La correction suit l'indice d'origine. Les lignes `rows` à propositions propres (ex. synthèse de l'œil) sont mélangées de la même façon.
- **Nouveau type `chain`** : raisonnement à construire en plaçant des étiquettes dans des cases « Je vois / Je sais / J'en déduis », avec étiquettes pièges et retour ciblé. Score au premier essai, comme les autres types.
- **Nouveau type `place`** : cartes à placer sur une frise graduée (curseur + « Placer ici »), tolérance réglable, retour « trop ancien / trop récent » après vérification.
- **Accueil** : bouton « ▶ Commencer » / « ▶ Reprendre : partie n » visible dès le premier écran, et accès direct au choix de version (aussi dans la DNL, traduit).
- **Onglets** : sur tablette et ordinateur, ils passent sur deux lignes au lieu d'être cachés par la pastille de version ; sur téléphone, un fondu signale qu'ils défilent.
- **Lisibilité** : aucun texte sous 20 px à la taille par défaut. `build.py` relève automatiquement les tailles plus petites des feuilles de style (`font_floor`) ; `labs.js` relève les textes des schémas SVG à l'affichage, quelle que soit l'échelle du dessin.
- **Stockage** : clés `localStorage` suffixées `-labs`, car le site partage l'origine `fontesmoreira-star.github.io` avec `svt` (les progressions ne se mélangent pas).

### Par activité
- **5e · Mouche** : distracteurs des QCM rééquilibrés (longueurs comparables, conceptions erronées : génération spontanée, fécondation dans l'air…) ; consignes et intro raccourcies (une idée par phrase) ; fiche mémo en 5 phrases de 17 mots au plus ; « version experte » → « version exigeante » (l'ancien lien `?version=experte` marche toujours) ; « photographies » → « dessins » (ce sont des dessins vectoriels) ; le critère « jour de récolte » exige maintenant le mot « jour » (ou « j5 », « 5e jour »…) : un chiffre isolé comme « 5 mm » ne suffit plus.
- **3e · Symbioses** : deux raisonnements guidés « je vois / je sais / j'en déduis » à assembler (nodosités, orchidée), avec étiquettes pièges ; distracteurs rééquilibrés ; intro, objectif et fiche mémo raccourcis (5 phrases) ; schéma fonctionnel du lichen lisible (textes à 20 px).
- **3e · Histoire de la vie** : nouveau défi « Reconstruis la frise » : l'élève place lui-même 6 événements (tolérance ±15 Ma) ; les dates ont été retirées des propositions du QCM « qui a colonisé la terre ferme en premier ? » ; fiche mémo en 5 phrases ; distracteurs rééquilibrés.
- **2nde · Biodiversité au cours du temps (foraminifères)** : nouvelle introduction animée avant l'activité (`atelier/fossil_intro.js`, `atelier/fossil_intro.css`), recréée en SVG d'après l'animation Flash « La fossilisation » (récit du trilobite : mort, disparition des parties molles, enfouissement, transformation en roche, minéralisation ou moulage, plissement, érosion, découverte). Ajouts : une ammonite d'une époque plus récente, fossilisée dans une couche supérieure, le principe de superposition (couches numérotées, flèche du temps) et la lecture de la chronologie relative. Commandes lecture / pause / précédent / suivant / recommencer, bouton « Passer à l'activité », puis bandeau « Revoir l'animation ». Activité elle-même inchangée (clé de progression `svt2-biodiversite-temps-labs-v1`).
- **2nde · Drépanocytose** : « Le savais-tu ? » précisé : la protection contre les formes graves du paludisme concerne les hétérozygotes HbA // HbS, les homozygotes HbS // HbS étant malades ; distracteurs rééquilibrés.
- **2nde · DNL** : contenu inchangé (QCM déjà répartis dans les données) ; bénéficie de l'accueil, des onglets et de la lisibilité.
- **Terminale · Œil** : le QCM final « Réponds au problème » de la version guidée est remplacé par un raisonnement en 4 cases à assembler, avec 3 étiquettes pièges ; schéma de l'œil : repère 1 placé sur la cornée, « Lumière → » à côté des rayons et à 20 px ; distracteurs rééquilibrés.
- **Terminale · Anatomie** : distracteurs rééquilibrés (finalisme, lamarckisme, confusion sélection / dérive).

Aucun fait scientifique n'a été modifié en dehors de la précision sur la drépanocytose ; les valeurs simulées restent signalées « ⚠ ».

## Construire
```
cd atelier
python3 build.py            # reconstruit les 7 pages à leur place
python3 build.py mouche     # une seule
```
`build.py` ne contient que les 7 activités ci-dessus ; il appelle `outils/adapter.py` comme dans `svt`.

## Vérifications faites (Chrome sans interface, Playwright)
- 7 pages × 2 formats (1180 × 820 et 820 × 1180) × 2 versions, toutes les vues et toutes les étapes : aucune erreur JavaScript, aucun appel réseau, aucun débordement horizontal, aucun onglet caché, bouton Commencer visible sans défiler.
- QCM : bonne réponse cliquée comptée juste au premier essai, mauvaise comptée fausse ; nouveaux types `chain` et `place` testés (premier essai faux conservé, correction ensuite acceptée).
- Réponses modèles rédigées : toutes valident encore leurs critères.
- Reste à faire : un essai sur un vrai iPad du lycée.
