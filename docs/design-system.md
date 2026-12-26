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
