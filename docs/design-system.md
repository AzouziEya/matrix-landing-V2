# Design system Matrix™

Référence de la direction artistique (refonte V5). Toute nouvelle section doit réutiliser ces tokens et composants, jamais des valeurs en dur.

## Tokens (`assets/css/main.css` → `:root`)

| Rôle | Variable | Valeur |
|------|----------|--------|
| Fond | `--bg` | `#07051a` |
| Fond surélevé | `--bg-elev` | `#110b26` |
| Accent primaire | `--accent` | `#6c47ff` |
| Accent clair | `--accent-2` | `#9b7bff` |
| Texte | `--fg` | `#f5f3ff` |
| Texte secondaire | `--muted` | `#b3aacb` |
| Texte tertiaire | `--faint` | `#867e9f` |
| Succès / résultat | `--green` | `#4ade80` |
| Alerte / « pas pour vous » | `--red` | `#f87171` |
| Dégradé chiffres | `--num-grad` | blanc → `#c9b8ff` → `#8f6bff` |
| Glass / bordure | `--glass` / `--border` | violet 5,5 % / 16 % |

Espacements : échelle 8pt (`--s1` = 8px … `--s12` = 96px). Rayons : `--r-sm` / `--r-md` / `--r-lg`. Largeur max : `--maxw` 1160 px.

## Typographie

- **Display (titres, chiffres, boutons, eyebrows)** : `Sora` — 500 / 600 / 700.
- **Body** : `Inter` — 400 / 500 / 600.
- Hiérarchie : `h1` `clamp(35–58px)`, `h2` `clamp(27–42px)`, `h3` 18 px, texte 14–16 px, interligne 1,6.

## Composants réutilisables

| Composant | Classe | Usage |
|-----------|--------|-------|
| Repère de section | `.sec-index` | Numéro + intitulé au-dessus de chaque `h2` |
| Card glass | `.card` | Base des cartes, hover qui monte de 3 px |
| CTA primaire | `.btn.btn-primary` (`.btn-lg` / `.btn-sm`) | Ouvre la modale iClosed (`.js-book`) |
| CTA secondaire | `.btn.btn-ghost` | « Découvrir la méthode » dans le hero |
| Visuel système | `.sys-card` | Schéma animé canaux → Matrix → RDV du hero |
| Stats | `.stats > .stat` | 4 KPI globaux, chiffres en dégradé |
| Bande de logos | `.logos > .logos-track` | Défilement infini, pause au survol |
| Bloc « En direct » | `.live`, `.live-card` | Barres, entonnoir, jauges de taux de réponse |
| Études de cas | `.case`, `details.case-more` | Contexte / problème / mise en place / résultats |
| Cartes expertise | `.offer` | Problème / mise en place / concret / bénéfice |
| Chaîne de valeur | `.chain` | Actions → conversations → qualification → RDV |
| Flux en étapes | `.flow` | 4 étapes reliées (desktop) |
| Cartes cibles | `.icp-card` | Logo + canal + cible + KPI |
| FAQ | `.faq details` | Objections traitées |
| CTA flottant | `.sticky-cta` | Après le hero : barre en bas sur mobile, pastille en bas à droite sur bureau. Masqué sur `#reserver` |
| Grille solutions | `.offer-grid.offer-grid-4` | 4 cartes en 2 colonnes |
| Grille résultats | `.case-grid.case-grid-3` | 3 cartes études de cas (cible, prestation, résultat via `.case-dl`) |
| Ligne CTA | `.section-cta` | Bouton + phrase de réassurance après une section |
| Bento solutions | `.offer-grid-4.bento` | 4 cartes en 12 colonnes (7/5 puis 5/7) dès 1000 px, texte `.offer-text` et bénéfice |
| Dossiers clients | `.case.folder`, `.folder-sum`, `.folder-body` | `details/summary` : KPI en tête, contexte, cible, prestation, résultats ; premier dossier ouvert par défaut |
| Reflet CTA | `.btn-primary::after` | Shimmer discret, désactivé en `prefers-reduced-motion` |
| FAQ accordéon | `.faq details` | Volet unique géré par `main.js` (un seul `details[open]`) |

## Règles

- **Un seul CTA primaire** par écran. Libellés de réservation : « Réserver un échange », « Réserver un échange de 20 min », « Parler de ma prospection », « Évaluer mon projet », « Échanger avec Eya », « Choisir mon créneau ».
- **Page compacte** : Hero, Solutions (`#solutions`), Résultats (`#resultats`), Méthode (`#methode`), Eya (`#eya`), FAQ (`#faq`), Réservation (`#reserver`).
- **Zéro emoji** dans la copy, zéro tiret cadratin, vouvoiement.
- **Lien iClosed unique** : `https://app.iclosed.io/e/matrix/matrix-session-strat-gique`.
- **Animations** : `transform` / `opacity` uniquement, coupées par `prefers-reduced-motion`.
- **CSP stricte** : images locales uniquement dans `assets/img/`.
- **Icônes** : SVG inline uniquement (aucun symbole texte en guise d'icône).
- **Modale** : piège de focus, Échap ferme, focus rendu au bouton d'origine.

## Verre liquide (V8)

- **Carte système du hero** : `assets/js/liquid-glass.js` dessine un verre liquide en WebGL2 derrière `.sys-card` (classe `lg-on`). Décor : orbes violets, indigo, cyan et vert, nappe lente, anneau lumineux, dans les teintes du site. Le verre ajoute réfraction sur le bord arrondi (épaisseur ≈ 1,15 × rayon), dispersion chromatique, flou doux, biseau et liseré spéculaire, reflet qui suit le pointeur. La carte garde son fond transparent et n'a plus de `backdrop-filter` : la toile WebGL fournit le verre. Sans WebGL2 ou en cas de perte de contexte, la carte reprend son style CSS d'origine.
- **Cadence** : 60 i/s seulement quand le hero est visible et l'onglet actif ; une seule image en `prefers-reduced-motion` ; `preserveDrawingBuffer` garde la dernière image en pause.
- **Autres surfaces** : `--lg-sheen` (reflet radial suivant le pointeur), `--lg-rim` (biseau : filet clair en haut, filet violet en bas) et `backdrop-filter: blur(26px) saturate(185%) brightness(1.07)`. Le pointeur met à jour `--lgx` / `--lgy` (une mise à jour par frame, au plus).
- **Sélecteurs** : `.card`, `.flow-step`, `.test-guarantee`, `.test-scale`, `.faq`, `.book-card`, `.sticky-cta`, `.channels`, `.cookie-banner`, `.site-header`, `.btn-ghost`.
- **Originalité** : effet inspiré par la démonstration *Liquid Glass* (rit3zh), réécrit sans dépendance ni copie de code ; ce dépôt n'a pas de licence.
- **Réglages** : versions `assets/css/main.css?v=18` et `assets/js/liquid-glass.js?v=1`.

## V9 — Chrome & Preuve

La V9 vit dans ses propres fichiers (`assets/css/v9.css`, `assets/js/v9.js`, `assets/js/v9-hero.js`) ; `main.css` et `liquid-glass.js` (V8) restent en place et ne sont plus chargés par `index.html`. Voir `docs/refonte-v9-direction.md` pour les arbitrages.

### Tokens (`v9.css` → `:root`)

| Rôle | Variable | Valeur |
|------|----------|--------|
| Fond noir profond | `--ink` | `#050506` |
| Papier | `--paper` | `#edebe5` |
| Encre sur papier | `--ink-text` | `#0c0c0e` |
| Texte | `--text` / `--text-muted` | `#f4f3f0` / `#adaca8` |
| Violet Matrix | `--violet` / `--violet-hi` | `#7030ca` / `#8b5cff` |
| Filets | `--hair-d` / `--hair-l` | blanc 8 % / noir 10 % |
| Display / texte | `--font-display` / `--font-body` | Sora / Inter |

### Composants

| Composant | Classe | Usage |
|-----------|--------|-------|
| Feuille papier | `.sheet` | Sections claires à coins arrondis (solutions, méthode) |
| En-tête pilule | `.site-header`, `.header-inner`, `.mobile-nav` | Fixe, verre fumé, navigation centrée, CTA, menu mobile |
| Hero métal | `.hero`, `.hero-metal`, `.hero-poster`, `.hero-shade` | Toile WebGL2 + poster + voile de lisibilité |
| Composition logo | `.hero-stage`, `.hw`, `.emblem`, `.emblem-m`, `.emblem-dot` | Fenêtres photos + monogramme chromé + point violet |
| Bandeau logos | `.logos-band`, `.logos-track` | Défilement, pause au survol, statique en mouvement réduit |
| Preuve forte | `.proof-big`, `.proof-lead` | Phrase Riseup + logo |
| Ligne solution | `.sol-row`, `.sol-media`, `.sol-copy` | Illustration animée CSS + texte alternés |
| Galerie | `.gallery`, `.gallery-track`, `.case-card`, `.gallery-ui`, `.g-dot` | Carrousel horizontal clavier, KPI visibles |
| Dialogue dossier | `dialog.case-dialog`, `.cd-*`, `template#tpl-case-*` | Dossier client détaillé |
| Méthode | `.steps`, `.step`, `.deal-main`, `.deal-card` | 4 étapes + cadre mois de test / garantie |
| Eya | `.founder-sec`, `.founder-portrait`, `.fp-dot`, `.photo-band` | Portrait + bande terrain |
| FAQ | `.faq details` | Volet unique |
| Réservation | `.book-card`, `.book-card-action` | Dernière section |
| Modale iClosed | `.book-modal`, `.book-modal-card`, `.book-aside`, `.book-frame`, `.book-fallback` | Bureau compact / mobile plein écran |
| CTA flottant | `.sticky-cta` | Mobile et tablette seulement (≤ 920 px), masqué sur `#reserver` |
| Bandeau cookies | `.cookie-banner` | Refuser / accepter, mémorisé dans `localStorage` |
| Pastille | `.vdot`, `.vd`, `.sep` | Point violet et ponctuation d'accent |

### Règles V9

- Violet en accent seulement, jamais en fond de section.
- Un seul CTA primaire par écran ; libellés : « Réserver un échange », « Réserver un échange de 20 min », « Parler de ma prospection », « Évaluer mon projet », « Échanger avec Eya », « Choisir mon créneau ».
- CTA : tous ouvrent `#book-modal` (`.js-book`), lien iClosed conservé dans `href` et dans `.book-fallback`.
- Animations en `transform` / `opacity`, coupées par `prefers-reduced-motion` (shader non démarré, poster affiché).
- Ne pas réintroduire `text-wrap: balance` dans `v9.css` (fait planter le Chromium de test de cette VM).
- Cache : `v9.css?v=1`, `v9.js?v=1`, `v9-hero.js?v=1`.
