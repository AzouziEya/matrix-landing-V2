# Changelog

Toutes les évolutions notables de la landing Matrix™.

## [Non publié]

### Vérification visuelle mobile et desktop
- Contrôle visuel des sections Solutions, Méthode, Eya, FAQ et Réservation en 1440 px et 390 px : `scrollWidth = 390` sur mobile, aucun débordement ni chevauchement.
- Carte de réservation sur mobile : suppression du filet horizontal entre le contenu et l’action, rembourrage symétrique de 24 px.
- Cache : `assets/css/matrix-editorial.css?v=3`.

### Corrections audit design slop
- Mobile 390 px : plus de débordement horizontal (`scrollWidth = 390`) grâce à `overflow: hidden` sur `.reserve-sec`, `.founder-sec` et `.matrix-hero` ; `.reserve-orb` limité à 100 %.
- En-tête : plus de pastilles, `.header-nav` sans capsule et `.header-cta` en rayon 12 px, sans ombre.
- Surtitres : casse naturelle sur `.logos-label`, `.microlabel`, `.matrix-eyebrow`, `.matrix-test-label`, `.fil-sector`, `.fil-cue`, `.fil-dl dt` et `.footer-title` (1 seule capitale restante).
- Puces : les `.checks li` utilisent un point violet de 5 px au lieu de la coche.
- Espacements : échelle 4/8/12/16/24/32/48/64/96 px appliquée aux sections, cartes, listes et FAQ.
- Coins, dégradés, ombres : surfaces à 16 px, tuiles à 12 px, fonds unis `#20162e` pour la réservation et le mois de test, ombres limitées au portrait, aux cadres et à la carte de réservation.
- Cache : `assets/css/matrix-editorial.css?v=2`.

### Langage éditorial unifié et nappe figée
- Nouveau `assets/css/matrix-editorial.css` (chargé en dernier) : toutes les sections partagent la surface `#100d18` et le rythme des sections « Eya », « Une présence à vos côtés » et « Parlons de votre développement commercial ».
- Plus aucune ligne horizontale entre les sections : bordures retirées sur `.sheet`, `.faq`, `.faq details`, `.site-footer`, `.footer-bottom`, `.fil-dl` et le schéma de méthode.
- Badges en pastille supprimés : « TOP 20 Favikon Belgium » et « Session stratégique · 20 min » deviennent des lignes libres avec point violet. Points clés de Solutions au format Eya (icône + titre + texte).
- Méthode : schéma sans cadre (numéros et textes éditoriaux), mois de test aligné sur la carte de réservation. FAQ sans séparateurs, respiration par l'espace. Bande de confiance sans encadré.
- Spectral Drape : nappe figée sur une seule image (plus de boucle `requestAnimationFrame`), rendue même onglet masqué, masque resserré derrière le portrait pour laisser la copie lisible.
- Cache : `assets/css/matrix-editorial.css?v=1`, `assets/css/spectral-drape.css?v=2`, `assets/js/spectral-drape.js?v=2`.

### Fil des résultats clients (métamorphose dans le fil)
- Résultats : les trois cartes-dossiers (art verre, badge logo, lignes `dt/dd`, vignette, bouton « Ouvrir le dossier ») et le dialogue séparé `#case-dialog` sont remplacés par un fil vertical continu, sans encadré.
- Chaque client est accroché au fil par son logo seul (sans pastille), sa signature calligraphiée (`Mrs Saint Delafield`, chargée via Google Fonts avec Sora et Inter), son secteur, le bénéfice en titre et trois puces de précisions. Aucun chiffre, client ou témoignage ajouté.
- Un clic sur la ligne d'un fil ouvre le dossier dans le fil lui-même : le nœud s'illumine, le trait se dessine depuis le fil, la hauteur se déplie et les chiffres clés, le détail et la capture se posent en cascade. Un seul fil reste ouvert ; la ligne cliquée est maintenue sous le curseur pendant le repli du fil précédent.
- Accessibilité : boutons `aria-expanded` / `aria-controls`, panneaux fermés `inert`, flèches haut et bas pour passer d'un fil à l'autre, `prefers-reduced-motion` sans transition, contenu déplié sans JavaScript via `<noscript>`.
- Les liens « Voir le dossier Riseup » de la preuve ouvrent le fil Riseup et y amènent (`data-open-fil`) au lieu du dialogue. `/assets/matrix-folders.js`, `/assets/matrix-bento.js` et `/assets/matrix-bento.css` ne sont plus chargés par la page.
- Cache : `assets/css/matrix-fil.css?v=1`, `assets/js/matrix-fil.js?v=1`.

### Nappe de points lumineuse dans le hero (Spectral Drape)
- Hero : fond « Spectral Drape » (`assets/js/spectral-drape.js`, `assets/css/spectral-drape.css`) : nappe de points violets et lavande qui ondule en 3D derrière le texte et le portrait. Aucune interaction au pointeur : ni survol, ni clic, ni parallaxe, ni ripple.
- Adaptation Matrix : couleurs issues des tokens (`--accent`, `--sd-highlight`), masque radial qui garde la copie lisible et concentre la nappe derrière le portrait, densité et opacité réduites sur mobile.
- Cadence : animation en pause hors écran et onglet masqué, image fixe en `prefers-reduced-motion`, repli en semis de points CSS sans WebGL, aucune écoute de pointeur.
- Réécriture WebGL originale inspirée de Spectral Drape (React Bits Pro). Le composant officiel n'est pas installé : `REACTBITS_LICENSE_KEY` est absente de l'environnement. `components.json` conserve les registres `@react-bits`, `@reactbits-starter` et `@reactbits-pro` avec l'en-tête `Authorization`.
- Cache : `assets/css/spectral-drape.css?v=1`, `assets/js/spectral-drape.js?v=1`.

### V8 : verre liquide (réfraction WebGL, reflets du pointeur)
- Hero : la carte « Le système Matrix » passe en verre liquide WebGL2 (`assets/js/liquid-glass.js`) : réfraction des lumières d'ambiance sur le bord arrondi, dispersion chromatique, biseau clair/sombre, liseré spéculaire et reflet qui suit le pointeur. Rendu mis en pause hors écran et onglet masqué, image fixe en mouvement réduit, repli automatique sur le verre CSS sans WebGL2.
- Surfaces en verre (cartes bento, dossiers clients, étapes de la méthode, garantie, FAQ, carte de réservation, CTA flottant, pastille de canaux, bandeau cookies, header, bouton secondaire) : flou et saturation renforcés, biseau lumineux (haut clair, bas violet), reflet spéculaire qui suit le pointeur.
- `prefers-reduced-transparency` : flou retiré.
- Effet réécrit en shader et CSS natifs (le dépôt rit3zh/liquid-glass-web n'a pas de licence et s'appuie sur React ; aucun code n'est copié).
- Cache : CSS `?v=18`, nouveau `assets/js/liquid-glass.js?v=1`.

### V7 : précision premium (bento, dossiers clients, accordéon)
- Hero : micro-réassurance « Échange offert · Sans engagement · Suivi chaque semaine ». CTA du header raccourci en « Réserver un échange ». Entrée de navigation « À propos » (desktop, mobile, pied de page).
- Solutions : passage en bento 12 colonnes (7/5 puis 5/7), 4 cartes raccourcies à un texte concret et un bénéfice, halo discret sur chaque carte, accent vert sur la carte rendez-vous.
- Résultats : titre « Des résultats concrets, sur des cibles réelles. ». Trois dossiers clients dépliables au clavier (`details/summary`) : KPI en tête, ouverture par défaut du dossier Riseup, contexte, cible, prestation et résultats documentés, capture Riseup conservée dans un volet imbriqué.
- Méthode : titre « Une prospection pilotée de bout en bout. ». Réservation : titre « Parlons de votre développement commercial. ».
- FAQ : 5 questions, dont « Comment sont qualifiés les rendez-vous ? » et « Comment se passe la session stratégique ? ». Accordéon à volet unique.
- CTA : reflet discret (shimmer) sur les boutons principaux, coupé en mouvement réduit. Icônes SVG dans la section Eya (fin des symboles texte).
- Accessibilité : piège de focus dans la modale, Échap ferme la modale et le menu mobile, retour du focus au bouton d'origine.
- Cache : CSS `?v=17`, JS `?v=14`. Composants 21st réécrits en HTML/CSS/JS natif ; Animated Beam (React, framer-motion) reste remplacé par le schéma SVG/CSS existant.

### V6 : direction visuelle verre liquide (Apple / Telegram dark)
- Nouveau fond bleu-noir unique (#05060e), un seul halo violet doux et un grain fin sur la page et les cartes. Suppression de la grille, des dégradés empilés et des bulles animées.
- Cartes, en-tête, FAQ, réservation, CTA flottant et bandeau cookies en verre translucide : flou, bordure blanche fine, reflet haut.
- Typographie resserrée et équilibrée, titre du hero sur 3 lignes, chiffres clés en ligne de métriques, logos gris qui prennent couleur au survol, FAQ en un seul groupe.
- Thème `#05060e`, feuille de style `?v=15`.

### Finalisation V5 : parcours compact, CTA omniprésents et preuve humaine
- Page resserrée autour de 7 sections : Hero, Solutions, Résultats, Méthode, Eya, FAQ, Réservation finale. Suppression des sections longues (Pourquoi Matrix, Cibles, Pour qui, preuves secondaires).
- Hero : titre « Je remplis votre agenda de rendez-vous B2B. Vous, vous signez. », CTA « Réserver un échange de 20 min », CTA secondaire « Découvrir la méthode », schéma animé du système Matrix et preuve Riseup contextualisée.
- Solutions : 4 cartes (ciblage, LinkedIn et téléphone, rappels et relances, qualification et prise de RDV) avec problème, mise en place, concret et bénéfice.
- Résultats : 3 études de cas (Riseup, France IA, Wattlift) avec cible, prestation, résultat et capture Riseup dépliable.
- Méthode : 4 étapes reliées, mois de test, garantie résultat et montée en volume.
- Eya : portrait, suivi hebdomadaire, relation directe, compréhension de l'activité, bande de photos terrain.
- FAQ : 4 questions essentielles. Réservation finale : ce que le prospect obtient pendant les 20 minutes, CTA « Choisir mon créneau ».
- CTA : bouton dans la navigation fixe, hero, après solutions, résultats, méthode, Eya, réservation finale, et CTA flottant après le hero sur mobile (barre basse) et sur bureau (pastille en bas à droite). Libellés variés : Réserver un échange de 20 min, Parler de ma prospection, Évaluer mon projet, Échanger avec Eya, Choisir mon créneau. Lien direct iClosed conservé sans JavaScript.
- Correctifs : scrollspy inactif sur la section réservation, `white-space: nowrap` sur « rendez-vous » pour éviter la coupure du titre, versions CSS `?v=14` et JS `?v=13`.
- Synchronisation de la feuille de style, du script et des conditions générales sur `main`, et mise à jour de `docs/design-system.md` et `docs/parcours-et-textes-v5.md`.

### Refonte V5 : nouvelle direction artistique et parcours de conversion
- Nouveau hero en deux colonnes : promesse, CTA « Réserver une session stratégique », CTA secondaire « Découvrir la méthode » et schéma animé du système Matrix (canaux → Matrix → RDV qualifiés).
- Lien de réservation unique partout (href, modale, iframe, sticky CTA) : `https://app.iclosed.io/e/matrix/matrix-session-strat-gique`.
- Preuves : bloc « En direct » restructuré (barres, entonnoir, jauges), 4 études de cas dépliables (contexte, problème, mise en place, résultats documentés), 3 preuves complémentaires, témoignages et captures.
- Expertises : 6 cartes avec problème, mise en place, fonctionnement concret et bénéfice.
- Méthode : chaîne animée actions → conversations → qualification → RDV, puis 4 étapes, mois de test et garantie résultat.
- Nouvelles sections « Pourquoi Matrix » (3 douleurs + 4 différences, schéma animé) et « À propos » enrichie (parcours, badges, KPI, bande de photos).
- Cibles, « Pour qui », FAQ (7 questions dont la session stratégique) et conversion finale retravaillées.
- Technique : tokens CSS conservés et complétés, scrollspy sur la navigation, sticky CTA mobile uniquement, animations en transform/opacity, `prefers-reduced-motion` respecté, images locales compatibles CSP.
- CGV : la mention « 45 jours » est remplacée par le mois de test.
- `docs/design-system.md` mis à jour.

### Refonte alignée sur le deck « Matrix Presentation References » (nov. 2026)
- Vouvoiement, cible PME B2B établies (1 à 2 M€ de CA et plus), fin de l'offre 45 jours / 2 400 €.
- Chiffres du deck : +412 000 € générés, +293 RDV qualifiés, 27 entreprises, 67 % de réponse, TOP 20 Favikon.
- Bande de logos clients défilante (logos extraits du deck), section « Cibles » par client.
- Riseup : 64 RDV reliés aux 13 000 € signés ; France IA : entonnoir 15+ RDV/jour → 162 RDV → 19 ventes → 32 350 € ; Wattlift : 50 appels/jour, 10 RDV le 1er mois, mission renouvelée.
- Section « Derrière la machine, il y a une humaine » juste après le hero : photo, relation client (rencontres, café, Bruxelles ↔ Paris, sans promesse de déplacement), bande de photos terrain qui défile.
- Canaux, services A à Z, stack, méthode en 4 étapes, mois de test + garantie résultat, section fondatrice avec photos terrain, CTA en 3 étapes.

### Refonte « chiffres + schémas » (oct. 2026)
- **Positionnement** : machine à RDV multicanale (LinkedIn, cold call, warm call, SDR et BDR externalisés), cible PME, TPE et agences B2B.
- **Hero** centré avec chiffre géant, chips des canaux et 4 stats sans cadre (dont +71 RDV posés en octobre 2026).
- **Schémas** : courbe « sans système / avec Matrix™ », tableau réflexe → phase, schéma canaux → machine → agenda, flux des 3 phases, frise 45 jours proportionnelle.
- **Nouvelle section Offres** (6 cartes, un KPI par offre).
- **Bloc « En direct · octobre 2026 »** : RDV par jour (barres), entonnoir RDV → ventes → CA, taux de réponse LinkedIn, cold call. Aucun nom de client.
- **Cas clients** : chiffre surligné géant par carte, mini-entonnoirs.
- Textes secondaires réduits visuellement (plus petits, plus discrets), contenus conservés.

### Modifié
- **CTA** : suppression des CTA redondants (bande mi-page + bouton final dupliqué). Libellés unifiés autour de « éligibilité ».
- **Navbar** : responsive avec menu hamburger sous 900px, hiérarchie renforcée (marque et espacements), CTA masqué en mobile au profit du menu et du sticky.
- **Réservation** : l'iframe iClosed brute (bloc blanc générique) est remplacée par un widget white-label intégré (panneau sombre « au programme de l'appel » + calendrier encadré).
- **Mise en forme** : en-têtes de section centrés pour une composition équilibrée.
- **Typographie** : titres allégés (Sora 600, sans dégradé), boutons/KPI/eyebrow moins gras, ombres adoucies.
- **Copy** : suppression des phrases de transition et leads redondants, déduplication, FAQ resserrée.
- **Footer** : suppression du bloc CTA dupliqué, padding réduit.
- **Hero** : accroche avec le chiffre `+64 RDV qualifiés` dans le titre, lead et sous-promesse resserrés.
- **CTA header** : libellé court (« Éligibilité ») en mobile, complet (« Vérifier mon éligibilité ») à partir de 560px.
- **Copy** : leads des sections raccourcis (clair, concis, précis) pour ne pas perdre le visiteur.
- **Navbar** : ajout d'un chip produit (« 45 jours · 2 400 € »), navigation recentrée sur le parcours (Le système / Résultats / Déroulé / FAQ) et barre de progression de lecture.
- **Typographie** : passage de Montserrat à **Sora** pour les titres (Inter conservé en texte).
- **Copywriting** : réécriture complète, plus court et plus percutant. Compréhension immédiate en haut de page (cible, bénéfice, solution, produit).
- **Espacements** : rythme vertical resserré (sections, section-head, hero).
- **DA uniformisée** : eyebrow numéroté unique sur toutes les sections, chips cohérents.

### Ajouté
- Structure repo : `.gitignore`, `.editorconfig`, `CHANGELOG.md`, template de PR, `docs/design-system.md`.

## [Refonte CRO initiale]

### Ajouté
- Nouveau parcours en 8 sections orienté prise de RDV (douleur → ce qui ne marche plus → système → preuves → ICP → timeline → FAQ → CTA).
- CTA unique orienté bénéfice répété 6×, micro-réassurance et rareté honnête.
- Sticky CTA (mobile permanent, desktop après scroll), scroll-hint, bande CTA mi-page.
