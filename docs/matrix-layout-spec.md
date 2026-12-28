# Mise en page Matrix

## Références

- [Apple HIG](https://developer.apple.com/design/human-interface-guidelines/) constitue la référence principale pour la lisibilité, la hiérarchie et l’accessibilité.
- [Material Design 3](https://m3.material.io/foundations/layout) guide l’adaptation des compositions aux écrans.
- [Fluent 2](https://fluent2.microsoft.design/layout) et [Carbon](https://carbondesignsystem.com/building-blocks/foundations/spacing/overview/) éclairent les espacements et la proximité.
- [Atlassian](https://atlassian.design/foundations/spacing/) aide à maintenir un rythme régulier.
- [Ant Design](https://ant.design/docs/spec/layout/) fournit des exemples de grilles structurées.

## Décisions Matrix

Les valeurs sont définies dans `assets/css/matrix-inspiration.css` sous les variables `--mx-*`.
La base est de 4 px. Les valeurs courantes sont 4, 8, 12, 16, 24, 32, 48, 64 et 96 px.
Les espacements de section sont de 96 px sur ordinateur et de 64 px sur les écrans plus petits.

La grille de référence comporte 12 colonnes au-delà de 1023 px, 8 de 761 à 1023 px et 4 jusqu’à 760 px.
Le hero et les en-têtes de section utilisent cette grille. Les autres composants conservent leurs dispositions propres lorsque leur contenu le demande.
Les marges latérales sont de 48, 32 et 24 px respectivement. La largeur maximale suit `--maxw`.

Sora sert aux titres et Inter aux textes. Limiter les lignes de lecture à environ 62 caractères.
Conserver le fond graphite, les textes clairs et le violet Matrix pour les actions et accents.
Les boutons de réservation ont une hauteur minimale de 44 px, un focus visible et un style commun.
Respecter la préférence de mouvement réduit. Vérifier la lisibilité des contenus et du calendrier iClosed à chaque modification.
