# MagicBento pour Matrix

Le composant React Bits fourni est conservé dans `src/MagicBento.jsx` et `src/MagicBento.css`. Les cartes Matrix utilisent des contenus et illustrations propres à la prospection.

Le script de construction remplace les imports d’icônes Hugeicons par les SVG locaux de `src/icons.jsx` pour les illustrations intégrées facultatives. Les illustrations Matrix sont définies dans `src/entry.jsx`.

Depuis ce dossier, lancer `npm install` puis `npm run build`. Les fichiers produits sont enregistrés dans `assets/matrix-bento.js` et `assets/matrix-bento.css` à la racine du site. Ils sont versionnés pour conserver le déploiement statique. La page affiche sa liste de secours si JavaScript ou les fonctions nécessaires sont indisponibles.
