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

## Nappe de points lumineuse du hero (Spectral Drape)

- **Rendu** : `assets/js/spectral-drape.js` dessine dans un canvas WebGL une nappe de points en 3D (brins qui ondulent, plis, perspective), derrière le contenu du hero (`.spectral-drape`, `z-index: -1`). Le canvas est décoratif (`aria-hidden`) et ne capte aucun événement.
- **Tokens** : corps des points `var(--accent)`, crêtes `--sd-highlight` (`#ece4ff`). Les réglages `--sd-*` sont définis dans `assets/css/spectral-drape.css` : opacité `.76` sur ordinateur, `.64` sous 980 px, `.52` sous 760 px, `.46` sous 480 px ; densité `.95` sur ordinateur et `.72` sur mobile.
- **Lisibilité** : masque radial centré sur le portrait ; la copie reste sur un fond presque libre, la nappe prend de la profondeur autour de la photo et sur les bords.
- **Sans interaction** : aucun écouteur de pointeur ; pas de survol, de clic, de parallaxe ni de ripple. Le fond ne réagit jamais au curseur.
- **Mouvement** : 60 i/s uniquement quand le hero est visible et l'onglet actif ; `prefers-reduced-motion` fige une image fixe ; sans WebGL, repli en semis de points CSS.
- **Originalité** : réécriture WebGL inspirée de Spectral Drape (React Bits Pro), sans reprise du code source. Le composant officiel `@reactbits-starter/spectral-drape-tw` reste installable une fois `REACTBITS_LICENSE_KEY` définie dans `.env.local` (voir `docs/react-bits-matrix.md`).

## Fil des résultats (Résultats clients)

- **Principe** : une seule nappe sombre, aucun encadré, aucune pastille. Le fil vertical `.fil-rail` relie les trois clients ; chaque `.fil-item` porte un nœud `.fil-node` à hauteur du logo.
- **Sur le fil** : le logo seul (`.fil-mark img`, blanc par filtre, sans badge), la signature calligraphiée `.fil-signature` (`Mrs Saint Delafield`, repli `Snell Roundhand` / `Savoye LET`), le secteur `.fil-sector`, le bénéfice `.fil-benefit` et trois puces `.fil-points` (mission, ce qui a aidé, résultat complémentaire).
- **Métamorphose** : le clic sur la ligne (bouton `.fil-toggle` étiré sur tout le bloc) bascule `.is-open`. Le panneau `.fil-panel` passe de `grid-template-rows: 0fr` à `1fr`, le trait `.fil-run` se déploie, l'anneau du nœud pulse et les blocs du dossier (`.fil-kpis`, `.fil-dl`, `.fil-shot`, `.fil-cta`) montent en cascade (`opacity` / `transform`). Un seul fil est ouvert à la fois ; `assets/js/matrix-fil.js` maintient la ligne cliquée en place pendant le repli du fil précédent.
- **Dossier ouvert** : chiffres clés sur filets, contexte, cible, prestation, résultats documentés, capture Riseup (`.fil-dossier--wide` sur deux colonnes au-dessus de 1180 px, empilée en dessous) et CTA de réservation.
- **Accessibilité** : `aria-expanded` / `aria-controls`, panneaux fermés `inert`, flèches haut et bas entre les fils, focus visible, `prefers-reduced-motion` sans transition, `<noscript>` déplie tous les panneaux.
- **Sans boîte modale** : l'ancien dialogue `#case-dialog` et ses gabarits sont retirés ; les liens « Voir le dossier Riseup » utilisent `data-open-fil` pour ouvrir le fil et y défiler.
- **Fichiers** : principe et variables dans `assets/css/matrix-fil.css`, comportement dans `assets/js/matrix-fil.js`.
