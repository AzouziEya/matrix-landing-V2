# Design system Matrix™ (V11)

Principe unique : **un trait est une prise de contact, un point violet est un rendez-vous.** Le point vient du logo. Tout élément visuel nouveau doit servir cette lecture ou montrer une preuve.

Fichiers : `assets/css/site.css` (accueil), `assets/css/legal.css` (pages légales et 404), `assets/js/site.js`.

## Couleurs

| Rôle | Variable | Valeur |
|---|---|---|
| Fond sombre | `--noir` | `#0A0B0C` |
| Fond sombre, section « suivie de près » | `--graphite` | `#16181A` |
| Filets et reliefs sur sombre | `--relief` | `#25282C` |
| Fond clair, texte sur sombre | `--blanc` | `#F1F2F3` |
| Fond des trois étapes | `--metal` | `#DDE0E3` |
| Documents (fiches, capture) | `--papier` | `#FFFFFF` |
| Texte secondaire | `--t2` | `#4E545B` sur clair, `#A7ADB4` sur sombre |
| Rendez-vous, focus | `--pt` | `#7030CA` sur clair, `#9560E6` sur sombre |

Le violet ne sert ni aux fonds, ni aux titres, ni aux dégradés. Il signale un rendez-vous, un bouton de réservation ou le focus clavier.

Rythme des fonds : hero et confiance (noir), Eya (blanc cassé), solutions (métal), raisons (graphite), résultats (blanc cassé), réservation et pied (noir).

Photos en couleur, réelles, jamais générées. Une seule correction : la dominante bleue du portrait. Les originaux du dépôt sont petits (372 à 400 px de large) : les remplacer dès que des fichiers en haute définition sont disponibles.

## Typographie

Archivo variable, seule famille, hébergée sur le site (`assets/fonts/`, licence OFL jointe). Graisses 400 à 650, largeurs 88 à 110 %. Le fichier est réduit aux caractères français : ni flèche, ni espace fine insécable (utiliser U+00A0 et des flèches SVG). « Archivo repli » cale Arial sur ses mesures pour éviter tout saut au chargement.

| Niveau | Taille | Réglage |
|---|---|---|
| h1 | 31 à 68 px | 620, largeur 106 % |
| h2 | 32 à 66 px | 600, largeur 104 % |
| h3 | 22 à 26 px | 600 |
| Chiffre d'un cas | 72 à 164 px | 600, largeur 88 % |
| Texte | 16 à 17 px | 400, 62 caractères au plus |
| Légende | 14 px | largeur 94 % |

## Espacements et formes

Conteneur de 1248 px, 12 colonnes, gouttière de 24 px. Marges latérales `--marge`, espace entre blocs `--bloc`. Rayons : 2 px pour les photos et documents, 10 px pour les boutons, 50 % pour les points. Une seule ombre, réservée aux documents posés sur la page (`.fiche`).

## Composants

| Composant | Classe | Règle |
|---|---|---|
| Bouton de réservation | `.btn.js-book` | Lien iClosed réel. Point violet qui s'étire en trait au survol. `data-cta-main` : le bouton de la navigation passe alors en contour |
| Action secondaire | `.lien` | Texte souligné |
| Preuve du hero | `.fiche.preuve` | Client, résultat, source datée ; mène au cas |
| Résultats clés | `.cles` | Un gain par client, avec sa période. Pas de cumul |
| Étapes | `.etapes` + `.piece` | Un trait relie trois pièces différentes et finit sur le point violet. Chaque pièce porte « Exemple » |
| Raisons | `.suivi-tete` + `.raisons` | Une raison en grand, trois en lignes. Ni carte, ni icône |
| Cas client | `.cas` + `dialog.cas-fenetre` | Dans la page : logo, résultat, cible, mission, période. Dans la fenêtre : preuve, source, « À savoir » |
| Relevé à l'échelle | `.releve` | Un signe par rendez-vous ou par appel, jamais un graphique décoratif |
| Réservation | `dialog#resa` | iframe créée au clic, états `charge`, `lent`, `echec`, `accord`, `pret` |
| Bouton fixe mobile | `#barre-cta` | Visible seulement si aucun autre bouton plein n'est à l'écran |

Les 21 composants de 21st.dev étudiés ont servi de référence de structure (Facts Hero, Logo Cloud, How It Works, sections de Mercury, Render et Retool). Le code est écrit pour ce site : aucune dépendance.

## Règles

- Animations jouées une seule fois : point du logo, fiche du hero, trait des étapes, lignes barrées, annotation, ouverture des fenêtres. Rendu final identique sans JavaScript et avec `prefers-reduced-motion`.
- Vouvoiement, phrases courtes, pas de tiret cadratin, pas d'emoji, pas de slogan sans information.
- Toute illustration de travail porte « Exemple » ou « Schéma à l'échelle ».
- Aucun style ni script dans le HTML : la CSP les bloque. Pas d'image `data:`.
- Une image remplacée change de nom de fichier (cache d'une journée).
