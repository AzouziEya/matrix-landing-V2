# Refonte V9 — direction « Chrome & Preuve »

Note de direction artistique, d'arbitrages et de vérifications. Elle accompagne `index.html`, `assets/css/v9.css`, `assets/js/v9.js` et `assets/js/v9-hero.js` (branche `codex/matrix-refonte-v9-metal`, PR dédiée, pas de fusion dans `main`).

## 1. Intention

Transformer la landing en une pièce de métal : chrome sombre, graphite, argent brossé et papier blanc cassé, avec le violet Matrix uniquement comme accent (le point du M, la ponctuation des titres, les pastilles et le bouton principal). La référence de composition est le template ZEN (21st.dev), sans aucun de ses visuels ni de son code.

Le parcours reste celui de la V8 : promesse, preuve, solutions, résultats, méthode, Eya, FAQ, réservation. Le visiteur comprend en un écran ce que Matrix vend, pour qui, avec quelles preuves, et peut réserver en un clic.

## 2. Ce qui a été analysé

### ZEN (https://zen-customizable-webgl-shader-agency-template-v2.21st.app/)

Analyse réelle dans Chromium (desktop 1440 et DOM mobile 390, captures dans `shots/zen/`).

- **En-tête** : pilule sombre fixe, logo à gauche, navigation centrée, CTA à droite.
- **Hero** : toile WebGL plein écran avec deux grandes formes chromées sur les bords ; le centre reste noir pour la lisibilité ; lettres découpées dans trois cartes photos superposées ; titre et CTA pilule.
- **Rythme** : sections sombres puis feuilles papier (coins arrondis, marges latérales), très grands titres serrés.
- **Galerie** : carrousel horizontal « Our work » avec pagination, flèches et lightbox clavier.
- **Typographie** : Outfit ; boutons pilule ; accent unique.
- **Ce qui a été repris** : le principe (formes chromées aux bords, cartes photos, alternance noir / papier, galerie horizontale, pilule de navigation), pas les textes, polices, couleurs, formes ni le code.

### Bibliothèques de composants

Recherche menée par sous-agent `researcher-web` (licences et dépendances) et complétée par le chef de projet :

| Source | Composants regardés | Licence / dépendance | Décision |
|--------|--------------------|----------------------|----------|
| 21st.dev (Magic UI) | Animated Beam, Bento Grid, Marquee, Liquid Metal, Folder Card | MIT pour la plupart ; Folder Card « unknown » | Réécrits en HTML/CSS/JS natif. Le shader Liquid Metal n'est pas importé : rendu WebGL2 propre à Matrix. |
| magicui.design | Marquee, Bento Grid, Shimmer Button | MIT | Le défilement de logos, la grille bento et le reflet des boutons sont écrits en CSS (marquee, étapes, `.btn-primary::after`). |
| ui.aceternity.com | Card Spotlight, Lamp, Background Beams | Composants React / framer-motion | Non embarqués : le site est statique sans build. Effets équivalents obtenus en CSS (dégradés, masques) et en WebGL2. |
| `rit3zh/liquid-glass-web` | Verre liquide | Pas de licence, React + shaders | Écarté : aucune licence, dépendances React. L'effet chrome de la V9 est un shader original. |

**Arbitrage** : rester en HTML/CSS/JS natif, avec `<details>` pour la FAQ, `<dialog>` pour les dossiers clients, `IntersectionObserver` pour les révélations et le CTA flottant, WebGL2 isolé dans un fichier dédié. Zéro dépendance, zéro build, CSP de `vercel.json` inchangée.

### Sous-agents

Deux sous-agents `researcher-web` ont été lancés, seuls disponibles dans cet environnement :

1. Comparatif des composants 21st.dev / magicui / aceternity / `rit3zh/liquid-glass-web` (licences, dépendances, recommandation).
2. Techniques de métal liquide en WebGL (SDF, environnement procédural, Fresnel, cadence adaptative).

Le reste (analyse ZEN dans le navigateur, mesure du logo Matrix, audit du dépôt, vérifications) a été fait directement.

## 3. Direction « Chrome & Preuve »

### Tokens

- **Fond** : noir profond `#050506` ; feuilles papier `#edebe5` ; encre papier `#0c0c0e`.
- **Métal** : dégradés graphite → argent (`#17181b`, `#4b4f57`, `#d9dbde`, `#f7f7f5`), balayage lent sur le monogramme.
- **Violet Matrix** : `#7030ca` (logo), `#8b5cff` (accents, point du titre), `#7a4bff` (CTA), `#5a24ba` (ombre de la pastille). Jamais en fond de section.
- **Typographie** : Sora 500/600/700 (titres, chiffres, boutons), Inter 400/500/600 (texte). Titre hero `clamp(2,05rem, 4,3vw, 3,9rem)`, interlettrage −0,038 em.
- **Formes** : pilules pour les boutons et la navigation, feuilles à coins 34 px, fenêtres à 19 px.

### Hero

- **Fond** : `v9-hero.js` dessine en WebGL2 deux arches de métal liquide sur les bords (SDF de cercles et d'anneaux, environnement procédural, Fresnel, grain fin). Zone centrale assombrie en CSS (`.hero-shade`) pour que le texte reste lisible.
- **Composition centrale** : le vrai logo Matrix reconstruit (monogramme M chromé par masque SVG, tracé mesuré `M281 646 L343 375 L481 572 L625 375 L681 646`, épaisseur 100, `viewBox 200 250 640 470`) + le point violet radio 56 (centre 754, 311), posé devant trois fenêtres photos réelles : Eya Azouzi, le terrain, la capture Riseup « 64 RDV ». Les légendes sont placées au-dessus des fenêtres.
- **Message** : « Des rendez-vous B2B qualifiés pour votre équipe commerciale. » Sous-titre : « Je prends en charge votre prospection sur LinkedIn et par téléphone, de l'identification des décideurs jusqu'aux rendez-vous qualifiés dans votre agenda. » CTA « Réserver un échange de 20 min », lien secondaire « Voir les résultats clients », réassurance « Sans engagement · Avec Eya Azouzi ».
- **Repli** : poster WebGL réel (`metal-poster.webp` 1600 × 1000, `metal-poster-m.webp` 780 × 1688) capturé depuis le shader ; mouvement réduit ou absence de WebGL2 → poster fixe ; perte de contexte → poster.

### Sections

1. **Confiance** : bandeau de logos (défilement, pause au survol, statique en mouvement réduit) + phrase preuve « Riseup Consulting · 64 RDV en 30 jours · 13 000 € signés le premier mois. » avec le logo Riseup.
2. **Solutions** (feuille papier) : « Je prends en charge votre prospection. » Quatre lignes alternées, chacune avec une illustration animée CSS spécifique (ciblage : réseau de décideurs ; séquences : messages qui partent ; relances : anneaux de rappel ; rendez-vous : agenda qui se remplit). Mention « Illustration conceptuelle animée ».
3. **Résultats** (noir) : galerie horizontale de trois dossiers (Riseup clair, France IA clair, Wattlift sombre), KPI visibles sans clic, flèches, points, compteur, navigation clavier (flèches, Origine, Fin), « Ouvrir le dossier » ouvre un `<dialog>` avec contexte, cible, prestation, résultats documentés, KPI et capture. Les chiffres sont ceux du README, sans ajout.
4. **Méthode** (papier) : « Une prospection pilotée de bout en bout. » Quatre étapes, mois de test et garantie au cadre exact (objectif fixé ensemble ; si l'objectif n'est pas atteint, poursuite sans frais ; base conservée).
5. **Eya** (noir) : portrait réel, titre « Votre interlocutrice, Eya Azouzi. », texte à la première personne, KPI autorisés, bande de photos terrain.
6. **FAQ** (noir) : cinq questions, volet unique.
7. **Réservation** (noir) : carte graphite, CTA « Choisir mon créneau ».
8. **Pied de page** : identité légale, liens légaux inchangés.

### Modale de réservation

- Tous les CTA `.js-book` (en-tête, hero, solutions, résultats, méthode, Eya, réservation, CTA flottant, menu mobile) ouvrent `#book-modal` ; sans JavaScript, ce sont des liens directs vers iClosed.
- **Bureau** : carte compacte 965 × 650 max, graphite à gauche (logo, titre « Réservez votre session stratégique. », portrait Eya, trois informations, lien de secours), iframe iClosed à droite, chargée à la première ouverture.
- **Mobile** : plein écran, croix fixe en haut à droite, champs lisibles, défilement interne.
- **Accessibilité** : `role="dialog"`, `aria-modal`, focus sur la fermeture, piège de focus (Tab / Maj+Tab), Échap ferme, retour du focus au déclencheur, défilement de la page verrouillé.
- **Limite connue** : quand le focus est à l'intérieur de l'iframe iClosed (autre origine), Échap est capté par le formulaire ; la croix reste visible et cliquable.

## 4. Vérifications réelles (Chromium headless, 26 décembre 2026)

Environnement : Chromium 141 (headless shell, Playwright), WebGL logiciel SwiftShader, polices Sora/Inter servies localement, `FONTCONFIG_FILE` pointant sur les polices système (sans lui, le rendu des polices web échoue dans cette VM).

| Contrôle | Résultat |
|----------|----------|
| 1440 × 900 | Aucun débordement horizontal (`scrollWidth` = `clientWidth` = 1440), hero 954 px, toile WebGL 1440 × 954 active (`.is-live`), aucune erreur JavaScript. |
| 768 × 1024 | Mise en page tablette : en-tête pilule + menu, hero centré, solutions en colonne, galerie en carte unique, CTA flottant conservé. |
| 390 × 844 | Aucun débordement, hero lisible, menu mobile (378 px de haut) s'ouvre et se referme, CTA flottant en barre basse. |
| Galerie | Flèches, points, compteur 01 → 03 ; clavier sur la piste : Flèche droite, Fin, Flèche gauche, Origine ; défilement fluide. |
| Dossiers clients | Ouverture par clic et par Entrée clavier, focus sur la fermeture, Échap ferme, focus rendu au bouton, défilement verrouillé puis rendu. |
| Modale iClosed | Ouverture depuis l'en-tête, le hero, le CTA flottant ; iframe chargée à l'ouverture ; Tab / Maj+Tab piégés ; Échap ferme et rend le focus ; bureau 965 × 650, mobile 384 × 831, croix visible. Iframe non affichée en local (iClosed interdit l'intégration depuis `127.0.0.1`). |
| FAQ | Un seul volet ouvert à la fois. |
| Mouvement réduit | Canvas non démarré (`is-live` absent), révélations visibles, défilements instantanés, animations neutralisées. |
| Sans WebGL | Poster affiché, aucune erreur JavaScript. |
| Cookies | Bandeau affiché, « Refuser tout » le masque et enregistre `cookie-choice`. |
| Liens | 9 CTA `.js-book` vers `https://app.iclosed.io/e/matrix/matrix-session-strat-gique`, lien de secours identique, 10 liens légaux inchangés. |
| Aperçu autonome | `preview/matrix-refonte-v9.html` (1,26 Mo) : 6 fontes chargées, toile active, liens légaux absolus, aucune erreur. |

Captures : `shots/v9/` (bureau, tablette, mobile, galerie, dossier, modale, menu, aperçu).

**Non vérifié** : rendu réel du formulaire iClosed dans la modale (iframe bloquée en local et aperçu Vercel protégé), fluidité du shader sur GPU mobile réel (rendu logiciel ici), Safari et Firefox.

## 5. Fichiers

- `index.html` — page V9 complète.
- `assets/css/v9.css` — design system V9 autonome.
- `assets/js/v9.js` — interactions (révélations, en-tête, menu, FAQ, galerie, dossiers, modale, CTA flottant, cookies).
- `assets/js/v9-hero.js` — shader WebGL2 du hero.
- `assets/img/metal-poster.webp`, `assets/img/metal-poster-m.webp` — posters réels du shader.
- `scripts/build-preview.mjs` — génère l'aperçu autonome.
- `preview/matrix-refonte-v9.html` — aperçu complet à ouvrir sans serveur.
- `CHANGELOG.md`, `docs/design-system.md`, ce document.

`main.css`, `liquid-glass.js`, `main.js` et `legal/*` ne sont pas modifiés : la production V8 et la PR #15 restent intactes.
