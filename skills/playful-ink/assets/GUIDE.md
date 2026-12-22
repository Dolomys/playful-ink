# Playful Ink · Guide de direction artistique

**Une interface mobile inspirée du jeu de poche et du dessin animé rétro.** Le fond crème évoque le papier, les contours encre découpent les formes et les ombres courtes donnent envie d’appuyer. Les personnages portent l’humour. Le texte garde les pieds sur terre.

![Les 24 portraits de la bande](images/bande.webp)

## Les cinq repères à conserver

1. **Papier chaud et encre presque noire.** Une seule couleur de trait unifie le texte, les boutons et les illustrations. Les contours de 2 px et les ombres sans flou donnent le relief.
2. **Une couleur par rôle.** Le violet invite à agir. Les pastels distinguent les contenus. Le vert confirme un changement, toujours avec une coche ou un mot.
3. **Des titres d’affiche, une lecture simple.** Titres compacts et charnus, consignes courtes, corps de texte aéré. Donner le premier rôle au contenu créé par les gens.
4. **Une bande de personnages.** Même trait, mêmes yeux, silhouettes et humeurs différentes. La mascotte fait vivre les moments importants.
5. **Un mouvement proportionné à l’événement.** Un bouton s’enfonce, une validation rebondit, une réussite rare mérite une petite scène.

## Palette

| Usage | Couleurs |
|---|---|
| Fond et texte | Papier `#FFFAF0` · Encre `#211E26` |
| Action et progression | Violet `#B19AFE` · Violet soutenu `#8965EC` |
| Surfaces froides | Lilas `#E2D6FF` · Ciel `#C9E6FF` |
| Surfaces chaudes | Miel `#FFDF91` · Pêche `#FFCEAB` · Citron `#FFF0A7` · Rose `#FFCADD` |
| Réussite | Menthe `#BAF1CD` · Coche `#29BE76` · Surbrillance `#47CD88` |

Écrire en encre sur les aplats clairs. Garder le blanc pour les boutons encre. Dans une vue dense, choisir deux ou trois pastels et laisser respirer le fond. La grille de bingo accepte davantage de couleurs parce que ses neuf éléments sont équivalents.

## Typographie et composants

| Élément | Recette |
|---|---|
| Titre principal | Bricolage Grotesque 800, 34 à 54 px, interligne 1,08, approche −0,055 em |
| Titre de carte | Bricolage Grotesque 780, 18 à 22 px, approche −0,032 em. Dans une grille mobile serrée, 13 à 19 px |
| Texte et boutons | DM Sans 500 à 16 px pour lire, 750 à 15 px pour agir |
| Bouton | Rayon 14 px, fond violet, ombre encre décalée de 3 px sur chaque axe |
| Carte | Rayon 21 px, ombre 3 × 4 px. Sur mobile, rayon 15 px et ombre 2 × 3 px |
| Fenêtre de dialogue | Fond papier, rayon 24 px, ombre 5 × 6 px, largeur maximale 430 px |
| Page | Marges de 14 px sur mobile, intervalle de 10 px entre cartes. À partir de 761 px, contenu centré de 840 px et intervalle de 16 px |

Une action principale visible par étape. Réserver les ombres les plus fortes aux éléments manipulables. Pour une liste, préférer des lignes séparées par un filet. Icônes de commande simples au trait arrondi, autour de 20 px. Illustrations plus expressives pour les objets de contenu.

## Illustration et casting

Le dessin reprend les codes du cartoon américain des années 1930, souvent appelé *rubber hose*. Silhouettes rondes, grands yeux ivoire avec pupilles découpées, sourires asymétriques, accessoires surdimensionnés et aplats mats. Le trait noir est franc et légèrement irrégulier. Éviter la fourrure réaliste, le modelé 3D, les reflets brillants et les contours blancs autour des personnages.

Bibi se reconnaît à sa silhouette de chat noir, son étoile jaune, son foulard magenta et ses baskets orange. Pour une autre application, inventer une silhouette, un accessoire et un geste liés à son usage. Pour les avatars, isoler la tête, lui donner une expression lisible à 32 px et vérifier que le masque circulaire laisse les oreilles et les moustaches visibles.

## Mouvement et voix

- **Appui** · Enfoncer de 2 px en 160 ms. Au survol, soulever légèrement la surface et allonger son ombre.
- **Apparition** · Décaler les cartes de 27 ms, avec une entrée de 320 ms. Garder le contenu stable lors des rafraîchissements.
- **Validation** · Dessiner la coche en 240 ms et faire rebondir le tampon en 320 ms.
- **Victoire** · Le saut dure 1,15 s. Pour le carton plein, la coupe monte à 1,9 s et la dernière pose arrive à 2,66 s. Permettre de fermer ou de rejouer la scène. Avec la réduction des animations, afficher directement la pose finale.
- **Voix** · Tutoyer le joueur, parler au pluriel pour célébrer le groupe. Une phrase par bulle. Un peu de malice dans les encouragements, des instructions explicites pour les erreurs. « À une case du bingo ! J’y crois. » « Ce prénom est déjà pris. »

## Transposer le style

| Future app | Élément central | Geste signature | Moment de célébration |
|---|---|---|---|
| Carnet de voyage | Page d’étape illustrée | Tampon de passeport | La mascotte déplie la carte du voyage |
| Recettes entre amis | Fiche de recette crème | Cocher les ingrédients | Le chef soulève la cloche |
| Habitudes | Semaine sur une feuille | Colorier une journée | Une pousse devient fleur |

La grille, le numéro 7 et les confettis appartiennent au jeu. Dans une app utilitaire, garder le papier, le trait, les polices et un accent violet. Concentrer le dessin sur l’accueil, les états vides et les réussites.

## Brief à copier dans un futur projet

> Conçois [application] pour [public]. Sur mobile, mets [action principale] au premier plan. Reprends la DA de Playful Ink avec un fond papier #FFFAF0, une encre #211E26, des contours de 2 px, des ombres dures de 2 à 4 px, des coins arrondis et un accent violet #B19AFE. Titres Bricolage Grotesque 800 serrés, texte DM Sans 500. Choisis deux pastels pour les contenus et garde la menthe pour les validations. Dessine [mascotte] en cartoon rétro 2D, grands yeux ivoire, silhouette expressive, aplats mats et trait noir. Donne-lui [accessoire] et [geste]. Anime les appuis en 160 ms et réserve une scène courte à [réussite rare]. Prévois une version sans mouvement. Écris en français, avec des verbes directs et une pointe de complicité. Vérifie les petits écrans, le clavier et la lisibilité des états sans couleur.

## Prompt pour une planche d’avatars

> Utilise la planche jointe comme référence de dessin. Crée [nombre] têtes originales de [thème] en grille régulière [colonnes × rangées]. Une tête entière centrée par case, fond transparent, marge libre de 10 %, sans texte, corps, grille visible ni médaillon. Style cartoon rétro 2D, contour épais à l’encre, aplats francs, yeux ivoire et sourire expressif. Varie la silhouette, l’orientation du regard et l’humeur. Chaque tête doit être distincte à 32 px.

## Ressources du kit

Ouvrir **index.html** pour voir les couleurs, la typographie et les interactions. Importer **style.css** et conserver **fonts/** à côté pour reprendre les variables et classes. Les polices latines et leurs licences sont incluses. Dans **images/**, les 24 avatars sont rangés en 6 colonnes × 4 lignes. Les deux planches de mouvement contiennent 16 poses chacune, à lire de gauche à droite puis de haut en bas.
