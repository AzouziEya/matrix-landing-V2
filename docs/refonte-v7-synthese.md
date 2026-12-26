# Matrix™ · Synthèse de la refonte V7

Date : 26 décembre 2026. Base : `main` (V6 « verre liquide » et hero à icônes SVG). Travail isolé sur la branche `codex/matrix-parcours-conversion-v5`, sans fusion dans `main`.

## Moyens de délégation réellement disponibles

Freebuff n'expose dans cette session qu'un seul type de sous-agent : `researcher-web` (recherche web). Deux sous-agents de recherche ont été lancés en parallèle :

- **Références DA** : lecture de scaleyourofferr.com et agcenturion.com (hiérarchie du hero, preuves, rythme, parcours, CTA).
- **Composants 21st** : fiches Animated Beam, Marquee Logo Scroller, Bento Grid, Folder Card, Shimmer Button (rôle, dépendances, licence, React/Tailwind).

Les autres analyses (stratège B2B, CRO, copywriting, DA, UX, architecture frontend, motion, preuves, QA) ont été menées séparément par le chef de projet, puis confrontées avant arbitrage. Aucun sous-agent n'a modifié de fichier.

## Confrontation et arbitrage

| Sujet | Propositions | Décision retenue | Raison |
|---|---|---|---|
| Titre du hero | « Des rendez-vous B2B qualifiés pour votre équipe commerciale » (brief) / titre actuel | Titre actuel conservé : « Je remplis votre agenda de rendez-vous B2B. Vous, vous signez. » | Eya parle à la première personne, le bénéfice est immédiat, le titre est validé par le canvas 21st (board A). Le titre du brief reste utilisable en variante A/B. |
| Visuel du hero | Animated Beam (React + framer-motion) / schéma actuel | Schéma SVG/CSS existant conservé | Le concept (canaux → Matrix → RDV) est déjà rendu, sans dépendance ni surcoût. Animated Beam est écarté : React et framer-motion sont incompatibles avec le site statique. |
| Bandeau logos | Marquee 21st / marquee CSS actuelle | Marquee CSS actuelle conservée | Défilement lent, pause au survol, mouvement réduit déjà gérés. Licence du composant 21st « unknown ». |
| Solutions | 4 cartes longues (problème / mise en place / concret) / Bento Grid | Bento 12 colonnes (7/5 puis 5/7), 4 cartes courtes : un texte concret, un bénéfice | Plus lisible, rythme visuel premium, page plus courte. Le détail « problème » était redondant avec le hero et la FAQ. |
| Résultats | 3 cartes toujours ouvertes / Folder Cards | Dossiers clients `details/summary` : KPI en tête de dossier, dossier Riseup ouvert par défaut, contexte / cible / prestation / résultats + capture | Preuve visible sans clic, détail à la demande, clavier natif, aucune dépendance. Folder Card 21st repose sur React, framer-motion et une licence « unknown » : écarté. |
| CTA | Shimmer Button 21st (React) / CSS | Reflet CSS discret sur `.btn-primary`, coupé en `prefers-reduced-motion` | Même principe visuel, zéro dépendance. Écarté pour les autres boutons afin d'éviter la surcharge. |
| FAQ | Accordéon 21st / `details` natifs | `details` natifs + volet unique en JS | Accessible sans JS, une seule réponse ouverte à la fois. |
| Preuves | Tous les chiffres du dépôt | Chiffres conservés à l'identique, contextualisés, avec lien vers l'avertissement résultats | Aucun chiffre inventé ni promesse future. |

## Composants retenus et fichiers modifiés

- `index.html` : hero (micro-réassurance « Échange offert »), header (`Réserver un échange`, entrée « À propos »), bento solutions raccourci, résultats en dossiers, titres Méthode et Réservation, FAQ à 5 questions, icônes SVG dans la section Eya, versions CSS `?v=17` et JS `?v=14`.
- `assets/css/main.css` : bloc V7 en fin de fichier (shimmer, bento, dossiers, icônes, mouvement réduit).
- `assets/js/main.js` : accordéon FAQ, piège de focus dans la modale, Échap sur la modale et le menu mobile.
- `docs/design-system.md`, `docs/parcours-et-textes-v5.md`, `CHANGELOG.md` : documentation alignée.
- Aucun texte juridique modifié. Aucun nouvel asset. Aucun framework.

## Contrôle des preuves

| Affirmation | Statut |
|---|---|
| +412 000 € de CA généré, +293 RDV qualifiés, 27 entreprises, 67 % meilleur taux de réponse | Conservés, source README / deck « Matrix Presentation References ». |
| Riseup Consulting : +64 RDV en 30 jours, 13 000 € signés le 1er mois, 67 % | Conservés avec capture existante. |
| France IA : 162 RDV, 19 ventes, 32 350 € de CA client au 23/11/2026, record 17 RDV/jour | Conservés, date de référence maintenue. |
| Wattlift : 50 appels/jour, ~670 appels, 10 RDV le 1er mois, mission renouvelée | Conservés. |
| « Échange offert » | Repris du brief. À confirmer par Eya (cohérence avec la session stratégique gratuite). |
| Aucun témoignage, logo ou chiffre ajouté | Vérifié. |

Points à faire valider par Eya avant diffusion : CGV article 2 (mois de test), formulation de la garantie résultat, autorisations des logos clients, mention « Échange offert ».

## Tests effectués

Navigateur headless local (Chromium), serveur statique local :

- 1440, 1024, 768, 390 et 360 px : aucun débordement horizontal (`scrollWidth == clientWidth`). Bento : 7/5 puis 5/7 dès 1000 px, 2 colonnes en dessous, 1 colonne en mobile. Dossiers : 3 colonnes ≥ 960 px, 2 de 860 à 959 px, 1 en dessous.
- Dossiers clients : ouverture au clic et au clavier (Entrée), capture Riseup imbriquée ouverte.
- FAQ : un seul volet ouvert (ouverture du 3e ferme les autres).
- Modale : ouverture par `.js-book`, iframe pointée sur le lien iClosed unique, focus sur le bouton de fermeture, Tab et Maj+Tab piégés (fermeture ↔ iframe), Échap ferme, focus rendu au bouton d'origine.
- Menu mobile : ouverture, `aria-expanded`, fermeture par Échap, modale depuis le menu.
- CTA flottant : visible après le hero, masqué sur `#reserver`.
- Mouvement réduit : reflet CTA désactivé, animations coupées, contenus `.reveal` visibles.
- Lien de réservation unique : 1 seule valeur pour tous les `.js-book`.
- Console : aucune erreur JavaScript sur le site local. Le message `frame-ancestors` sur l'iframe iClosed vient du serveur iClosed en local (domaine non autorisé) ; à contrôler sur l'aperçu Vercel.
- HTML : balises équilibrées (parseur Python), JSON-LD présent, 5 questions FAQ.
- Images : aucune image ajoutée ; les images existantes gardent `width`/`height` et `loading="lazy"`.

## Limites non levées

- Le rendu du texte n'a pas pu être contrôlé visuellement en local : le Chromium de la VM ne charge pas les polices Google Fonts, le texte est donc invisible sur les captures. La mise en page (cartes, grille, dossiers) a été contrôlée ; la typographie est à valider sur l'aperçu Vercel et en production.
- L'iframe iClosed n'a pas pu être chargée en local (restriction de domaine côté iClosed) : à vérifier sur l'aperçu Vercel.
- Les pages légales et le bandeau cookies n'ont pas été modifiés ; les liens vers `/legal/*` sont inchangés et déjà en ligne.
- Les documents sources `~/Downloads/Matrix_Guide_Reprise_Site_V4.pdf` et `matrix-site-v4.zip` ne sont pas accessibles depuis la VM : l'analyse s'appuie sur le dépôt, le README, le CHANGELOG et `docs/`.

## PR #12

La PR #12 avait été fermée le 26/12/2026 et remplacée par la PR #14, fusionnée dans `main`. Elle est rouverte et réutilisée pour cette refonte, avec la branche `codex/matrix-parcours-conversion-v5` repositionnée sur `main` + les commits V7. Aucune fusion dans `main` n'est faite.

## Ajout V8 : verre liquide

Sur demande, l'effet *Liquid Glass* du dépôt `rit3zh/liquid-glass-web` est ajouté après V7 :
- `assets/js/liquid-glass.js` (nouveau) : verre WebGL2 du hero et reflet pointeur sur les surfaces en verre.
- `assets/css/main.css` : bloc « V8 : LIQUID GLASS » en fin de fichier, version `?v=18`.
- `index.html` : chargement du nouveau script (`defer`) avant `main.js`.
- Le dépôt de référence n'a pas de licence et utilise React : l'effet est réécrit de zéro (shader GLSL et CSS), sans copie de code.
- Vérifications : captures 1440, 1024, 768 et 390 px, pointeur, mouvement réduit, repli sans WebGL2, aucun débordement horizontal ni erreur console.
