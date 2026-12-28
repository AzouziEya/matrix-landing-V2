# Interactions Matrix

Les composants sont adaptés à l’architecture HTML, CSS et JavaScript statique du site.

- [Carousel](https://reactbits.dev/components/carousel) inspire la galerie des dossiers. Elle utilise le défilement natif, les flèches, les indicateurs et le clavier. Elle avance uniquement sur action du visiteur.
- [SpotlightCard](https://reactbits.dev/components/spotlight-card) inspire le reflet violet au pointeur sur les dossiers et les exemples. Il reste désactivé sur les écrans tactiles et en mouvement réduit.
- [FadeContent](https://github.com/DavidHDev/react-bits/tree/main/src/content/Animations/FadeContent) et [CountUp](https://github.com/DavidHDev/react-bits/tree/main/src/content/TextAnimations/CountUp) fournissent les références pour les apparitions et les chiffres animés déjà présents.
- [Spectral Drape](https://pro.reactbits.dev/docs/components/spectral-drape) inspire la nappe de points lumineuse du fond du hero (`assets/js/spectral-drape.js`), réécrite en WebGL et volontairement privée de toute interaction au pointeur : pas de survol, pas de clic, pas de parallaxe. Le composant Pro officiel n'est pas installé : `REACTBITS_LICENSE_KEY` n'est pas disponible dans l'environnement.

Le fil des résultats clients (`assets/css/matrix-fil.css`, `assets/js/matrix-fil.js`) est une réalisation Matrix sans dépendance : ni Animated List ni dossier en verre ne sont chargés sur la page (`/assets/matrix-bento.js`, `/assets/matrix-bento.css` et `/assets/matrix-folders.js` restent dans le dépôt mais ne sont plus appelés).

Sources et conditions d’utilisation dans [la licence React Bits](../assets/licenses/react-bits.txt).
Les adaptations utilisent les couleurs, espacements et règles de lisibilité Matrix.
