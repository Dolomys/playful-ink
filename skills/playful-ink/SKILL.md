---
name: playful-ink
description: Appliquer le style Playful Ink à une interface web ou mobile. Utiliser pour les demandes de direction artistique Playful Ink, de composants sur papier crème, d’icônes illustrées, de mascottes ou d’avatars cartoon rétro 2D.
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

## Icônes Playful Ink

Consulter la [galerie hors ligne](assets/icons/index.html) ou chercher par nom et mots-clés dans le [catalogue](assets/icons/catalog.json). Pour illustrer un contenu, copier les SVG utiles depuis [svg/](assets/icons/svg/) dans le projet. Pour un sélecteur web complet, servir [ink.svg](assets/icons/ink.svg) depuis la même origine et utiliser `<svg viewBox="0 0 80 80" aria-hidden="true"><use href="/ink.svg#pizza"/></svg>` avec un libellé accessible sur le bouton. Garder les couleurs et les proportions du dessin.

## Dessin et mouvement

Pour les visuels, inspecter [la bande](assets/images/bande.webp) et [les expressions](assets/images/emotes.webp). Reprendre le cartoon rétro 2D, le trait épais, les yeux ivoire, les silhouettes rondes et les sourires asymétriques. Pour une nouvelle identité, inventer un personnage, un accessoire et un geste associés à l’usage. Bibi, la grille et la boule 7 restent spécifiques à Pifou sauf demande contraire.

Appui de 160 ms, validation de 240 à 320 ms, scène plus longue pour une réussite rare. Pour une animation dessinée, consulter [les phases du saut](assets/images/jump.webp). Utiliser des poses distinctes et un point d’appui stable. Avec réduction des mouvements, présenter directement le résultat.

Vérifier le rendu aux tailles cibles, les libellés longs, le focus, les états sans couleur et la lisibilité des avatars à 32 px. Ne laisser aucune dépendance au chemin local du skill dans l’application livrée.
