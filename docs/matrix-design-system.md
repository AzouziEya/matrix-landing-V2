# Système de design Matrix

## Principes

La lisibilité et la réservation guident les décisions. Le contenu reste visible immédiatement. Les actions principales gardent un style constant et le calendrier dispose d’un lien direct.

## Références

| Système | Application dans Matrix |
| --- | --- |
| [Apple HIG](https://developer.apple.com/design/human-interface-guidelines/) | Lisibilité, hiérarchie, contrôle par le visiteur et navigation accessible. |
| [Material 3](https://m3.material.io/foundations/layout) | Mise en page adaptable à la largeur disponible. |
| [Fluent 2](https://fluent2.microsoft.design/layout) | Espacement et proximité pour regrouper les contenus. |
| [Carbon](https://carbondesignsystem.com/building-blocks/foundations/spacing/overview/) | Jetons d’espacement réutilisables. |
| [Atlassian](https://atlassian.design/foundations/spacing/) | Rythme régulier et espaces cohérents. |
| [Ant Design](https://ant.design/docs/spec/layout/) | Grille adaptée au contenu et aux écrans. |

## Règles retenues

- Une unité de 4 px et des espacements de 8, 16, 24, 32, 48 et 64 px.
- Une grille souple, avec des marges réduites sur mobile et une colonne pour les blocs longs.
- Sora pour les titres et Inter pour le texte. Les paragraphes restent courts et les lignes limitées à environ 62 caractères.
- Les CTA de réservation sont violets, lisibles et accessibles au clavier. Le calendrier s’ouvre dans un dialogue natif avec un lien direct.
- Les titres peuvent apparaître en décalage léger. Le contenu reste visible sans JavaScript. Les préférences de mouvement réduit désactivent les animations.
- Les dossiers défilent librement au doigt, à la souris ou au clavier. La galerie photo inclinée se parcourt librement au doigt, à la souris ou au clavier, sans défilement automatique.
- Les pages légales partagent les couleurs et la typographie. Leur contenu juridique reste inchangé.

## Inspirations visuelles

Les effets de texte décalé et de lumière sont des réalisations CSS propres à Matrix. Les composants officiels [Staggered Text](https://pro.reactbits.dev/docs/components/staggered-text), [Aurora Beam](https://pro.reactbits.dev/docs/components/aurora-beam) et [Voxel Arc](https://pro.reactbits.dev/docs/components/voxel-arc) ne sont pas installés. Leur installation exige une licence React Bits Pro disponible dans `REACTBITS_LICENSE_KEY`. Aucun secret ne doit être ajouté au dépôt. Le relief reste léger et évite un fond 3D supplémentaire.

## Listes de résultats

Les propositions de valeur et les résultats utilisent des listes courtes, sans encadré imbriqué. Dans « Résultats clients », un fil vertical continu relie les clients : logo seul, signature calligraphiée, secteur, bénéfice et puces de précisions. Un clic sur la ligne ouvre le dossier dans le fil lui-même, par une métamorphose courte (nœud, trait, dépliage, cascade) ; un seul fil reste ouvert. Les flèches haut et bas passent d’un fil à l’autre et le mouvement réduit supprime les transitions. Les faits disponibles restent inchangés, sans témoignage ni chiffre ajouté.
