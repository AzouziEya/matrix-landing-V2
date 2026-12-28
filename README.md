# Matrix™ : page d'accueil

Page de Matrix™, prospection commerciale B2B externalisée pour PME et agences.
Site statique, sans framework, sans dépendance, sans étape de construction.

**Production :** https://matrix-incubateur.be (déploiement automatique à chaque push sur `main`)

## Structure

```
.
├── index.html            # Page d'accueil
├── 404.html
├── legal/                # Pages légales (texte à faire valider avant toute modification)
├── assets/
│   ├── css/site.css      # Styles de l'accueil
│   ├── css/legal.css     # Styles des pages légales et de la 404
│   ├── js/site.js        # Réservation, menu, cookies, détail des cas, bouton fixe
│   ├── fonts/            # Archivo variable (licence OFL)
│   └── img/              # Images WebP ; v10/ pour la page actuelle, logos/ pour les clients
├── tools/                # Outils locaux, jamais déployés
├── docs/                 # Documentation, jamais déployée
├── vercel.json           # En-têtes de sécurité, redirections, cache
└── .vercelignore         # Fichiers exclus de la mise en ligne
```

## Modifier le site

| Je veux… | Fichier |
|---|---|
| Changer un texte | `index.html` |
| Changer une couleur ou un espacement | variables `:root` de `assets/css/site.css` |
| Changer le comportement de la réservation | `assets/js/site.js` |
| Ajouter une image | WebP dans `assets/img/`, avec `width`, `height`, `alt` et `loading="lazy"` |
| Ajouter une redirection ou un en-tête | `vercel.json` |

Après une modification de `site.css`, `legal.css` ou `site.js`, augmenter `?v=` dans les pages qui les chargent. Une image remplacée change de nom.

Les règles visuelles et rédactionnelles sont dans [`docs/design-system.md`](docs/design-system.md), les décisions dans [`docs/refonte-v11-synthese.md`](docs/refonte-v11-synthese.md).

## Vérifier en local

```bash
node tools/serveur.js 8080
```

```bash
node tools/verifier.js
```

Le serveur applique les en-têtes de `vercel.json`. Les contrôles demandent Playwright et simulent iClosed. `node tools/autonome.js` produit une version de la page en un seul fichier.

## KPI autorisés dans la copy

Source de référence : le deck « Matrix Presentation References » + le suivi « Mes clients ». Ne rien inventer. La page n'affiche que les chiffres rattachés à un client et à une période ; les cumuls ci-dessous ne sont donc pas affichés.

- Global : 412 000 € de CA généré · 293 rendez-vous obtenus · 27 entreprises et dirigeants accompagnés (cumuls au 23/11/2026) · 67 % meilleur taux de réponse · TOP 20 Favikon Belgium (Sales).
- Riseup Consulting : 64 rendez-vous réservés en 30 jours · 13 000 € générés le 1er mois · 67 % (record, jamais une moyenne).
- LandQuire : 280 000 $ signés · +7 RDV en 2 semaines · 45 %.
- France IA (au 23/11/2026) : 162 RDV posés · 19 ventes · 32 350 € de CA client · record 17 RDV/jour.
- Wattlift : 50 appels/jour · ~670 appels · 10 RDV le 1er mois · mission renouvelée.
- Grind Agency : +1 client sur 4 sites. Inskip : panier 2 à 5 k€, C-level.

Toute preuve chiffrée doit renvoyer vers `/legal/avertissement-resultats`.

## Déploiement

1. Travailler sur une branche, ouvrir une PR vers `main`.
2. Vercel construit une préversion automatiquement sur chaque PR.
3. Merge sur `main` = mise en production immédiate.

Vérifications après mise en prod : page d'accueil, une page légale, l'iframe iClosed, et `curl -I https://matrix-incubateur.be` (headers CSP/HSTS présents).
