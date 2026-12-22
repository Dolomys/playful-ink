![Playful Ink — Du papier, de l’encre et un peu de malice. Bibi bondit devant la palette du kit.](previews/playful-ink.png)

**Playful Ink** est un skill de design pour donner à une application le charme d’un jeu de poche illustré. Il guide ton agent dans le choix des couleurs, des caractères, des illustrations et des animations, en s’adaptant aux composants de ton projet.

[Installer](#installation) · [Voir les 115 icônes](#115-icônes-svg) · [Feuilleter le guide](skills/playful-ink/assets/GUIDE.md) · [Explorer les portraits](skills/playful-ink/assets/images/bande.webp)

## Installation

Pour retrouver le skill dans tous tes projets, lance cette commande avec Node.js et Git installés.

```sh
npx skills add Dolomys/playful-ink -g
```

Pour limiter l’installation au projet courant, retire `-g`. Pour cibler uniquement Codex, ajoute `-a codex`.

### Premier essai dans Codex

> $playful-ink Transforme l’accueil de mon carnet de voyage. Mets la prochaine étape en avant, propose une icône pour chaque activité et anime un tampon de passeport quand je termine une étape. Garde la navigation existante.

Tu peux aussi cibler un seul détail.

> $playful-ink Reprends uniquement l’état vide de ma liste de recettes. Choisis une illustration dans la bibliothèque et donne envie d’ajouter le premier plat.

## Une interface à toucher

![Trois cartes illustrées sur fond pastel, un bouton violet avec ombre pleine et une carte de victoire couleur menthe.](previews/interface.png)

Une ombre franche indique où appuyer. Le bouton s’enfonce de deux pixels au toucher. Quand une action réussit, une coche accompagne le passage au vert menthe. Pour une grande victoire, la mascotte prend le relais.

| Élément | Signature |
| --- | --- |
| Papier et encre | Crème `#FFFAF0`, trait `#211E26` de 2 px |
| Actions | Violet `#B19AFE`, ombre pleine de 3 px |
| Titres et texte | Bricolage Grotesque 800 et DM Sans 500 |
| Mouvement | Appui de 160 ms, validation de 240 à 320 ms, alternative sans mouvement |

[Variables et composants CSS](skills/playful-ink/assets/style.css) · [Palette complète et règles de composition](skills/playful-ink/assets/GUIDE.md#palette)

## 115 icônes SVG

[![Planche des 115 icônes Playful Ink sur fond pastel, de la maison aux étincelles.](previews/icons.png)](previews/icons.png)

Onze familles couvrent les voyages, les repas, les soirées, le travail, le sport, les animaux et les petits drames du quotidien. Le [catalogue français](skills/playful-ink/assets/icons/catalog.json) associe chaque dessin à des mots-clés. Essaie « raclette » pour trouver le fromage ou « karaoké » pour retrouver le micro.

**Pour une seule icône**, copie le fichier depuis le [dossier SVG](skills/playful-ink/assets/icons/svg) dans les ressources de ton projet.

```html
<img src="/icons/pizza.svg" width="56" height="56" alt="Pizza" />
```

**Pour un sélecteur complet**, place [ink.svg](skills/playful-ink/assets/icons/ink.svg) à la racine publique de ton application et référence chaque dessin par son identifiant sur le même domaine.

```html
<button type="button" aria-label="Choisir le micro">
  <svg width="48" height="48" viewBox="0 0 80 80" aria-hidden="true">
    <use href="/ink.svg#mic"></use>
  </svg>
</button>
```

## Une bande de personnages

| 24 portraits | 16 expressions de Bibi |
| :---: | :---: |
| ![Les 24 avatars illustrés](skills/playful-ink/assets/images/bande.webp) | ![Bibi exprime la surprise, la joie et bien d’autres émotions](skills/playful-ink/assets/images/emotes.webp) |

Bibi est le chat de Pifou, le bingo entre amis qui a inspiré cette direction artistique. Pour créer ta propre mascotte, pars d’un geste lié à ton app. Un chef soulève une cloche, une pousse devient fleur, un explorateur déplie sa carte. La [planche du saut de Bibi](skills/playful-ink/assets/images/jump.webp) montre comment rythmer ce geste en 16 poses.

## Explorer le kit hors ligne

[Télécharge le dépôt en ZIP](https://github.com/Dolomys/playful-ink/archive/refs/heads/main.zip), décompresse-le puis ouvre les fichiers suivants dans ton navigateur.

- **`skills/playful-ink/assets/index.html`** présente les couleurs, la typographie et le saut animé de Bibi.
- **`skills/playful-ink/assets/icons/index.html`** permet de filtrer les dessins et de télécharger chaque SVG.

Les deux pages fonctionnent hors ligne. Les polices latines sont fournies avec leurs licences SIL Open Font License 1.1 pour [Bricolage Grotesque](skills/playful-ink/assets/fonts/bricolage-grotesque-LICENSE.txt) et [DM Sans](skills/playful-ink/assets/fonts/dm-sans-LICENSE.txt).
