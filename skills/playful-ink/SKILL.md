---
name: playful-ink
description: Appliquer le style Playful Ink à une interface web ou mobile. Utiliser pour les demandes de direction artistique Playful Ink, de composants sur papier crème, d’icônes illustrées ou d’avatars cartoon rétro 2D.
---

# Playful Ink

Retrouver l’allure d’un jeu de poche imprimé sur papier crème. L’interface reste lisible et directe. Les illustrations, les expressions et les réactions donnent la touche de complicité.

## Adapter au produit

- Partir de la demande et du projet ouvert. Si l’utilisateur invoque uniquement le skill, reprendre la tâche de design en cours. Si aucune cible n’est identifiable, demander quel écran ou quelle app traiter.
- Pour une implémentation, examiner les composants, les conventions et les thèmes en place. Appliquer le style dans le périmètre demandé en préservant les parcours, les données et le vocabulaire du produit. Pour une proposition graphique, fournir la conception au niveau de détail demandé.
- Lire [le guide de direction artistique](assets/GUIDE.md) pour les valeurs exactes, la voix, les animations et les prompts. La [planche interactive](assets/index.html) montre le résultat hors ligne.
- Identifier le contenu qui mérite l’attention, l’action la plus fréquente et la réussite qui mérite une célébration. Adapter la densité à l’usage. Dans un outil professionnel, privilégier les listes aérées et réserver les illustrations aux moments clés. Dans une app sociale, donner davantage de place aux portraits et aux réactions.

## Signature visuelle

- Fond papier #FFFAF0, texte et trait encre #211E26. Contours de 2 px, ombres pleines sans flou décalées de 2 à 4 px, rayons de 14 à 21 px. Réserver le relief aux éléments qui se manipulent.
- Violet #B19AFE pour agir, menthe #BAF1CD pour confirmer avec une coche ou un mot. Choisir quelques aplats pastel par écran. Éviter les effets vitre, les reflets 3D et les dégradés décoratifs omniprésents.
- Bricolage Grotesque 800 pour les titres compacts, DM Sans 500 pour le texte et 750 pour les actions. Sur le web, adapter [les variables et composants CSS](assets/style.css) au système existant. Copier uniquement les fichiers utiles dans le projet cible, garder les licences de [fonts](assets/fonts/) et ajuster les URL. Les fichiers fournis couvrent le latin. Sur mobile natif, traduire les valeurs dans le thème de la plateforme et employer un format de police compatible.
- Garder les libellés courts et explicites. L’humour accompagne les encouragements. Pour les erreurs, indiquer comment reprendre. Respecter la langue du produit.

## Illustration et mouvement

Partir du contenu du produit. Garder des silhouettes simples, des contours arrondis et des aplats mats. Employer les illustrations là où elles facilitent la compréhension. Pour les actions courantes, préférer des pictogrammes sobres avec un libellé clair.

Selon la demande, proposer les [icônes SVG](https://dolomys.github.io/playful-ink/#icones) ou les [avatars WebP](https://dolomys.github.io/playful-ink/#avatars). Ces deux bibliothèques sont facultatives et indépendantes. Préserver les ressources existantes du projet et importer uniquement ce qui est utile.

Appui de 160 ms, validation de 240 à 320 ms. Faire porter le mouvement par l’objet manipulé. Avec réduction des mouvements, présenter directement le résultat.

Vérifier le rendu aux tailles cibles, les libellés longs, le focus, les états sans couleur et la lisibilité des avatars à 32 px. Ne laisser aucune dépendance au chemin local du skill dans l’application livrée.
