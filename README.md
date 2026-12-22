[![Playful Ink · Du papier, de l’encre et un peu de malice](previews/playful-ink.png)](https://dolomys.github.io/playful-ink/)

# Playful Ink

Une direction artistique inspirée des jeux de poche imprimés. Le skill guide ton agent dans la conception d’une interface. Les illustrations se téléchargent ou s’installent séparément.

**[Ouvrir la vitrine](https://dolomys.github.io/playful-ink/)** · [Explorer les icônes](https://dolomys.github.io/playful-ink/#icones) · [Choisir un avatar](https://dolomys.github.io/playful-ink/#avatars)

| Module | Contenu | Pour commencer |
| --- | --- | --- |
| [Skill](skills/playful-ink/SKILL.md) | Guide, typographies, composants CSS et interactions | [Lire le guide](skills/playful-ink/assets/GUIDE.md) |
| [Icons](packages/icons/) | 256 dessins vectoriels, 18 familles, catalogue et symboles SVG | [Télécharger le ZIP](https://dolomys.github.io/playful-ink/icons.zip) |
| [Avatars](packages/avatars/) | 23 portraits WebP de 192 × 192 px, catalogue français | [Télécharger le ZIP](https://dolomys.github.io/playful-ink/avatars.zip) |

## Le skill

```sh
npx skills add Dolomys/playful-ink -g
```

Retire `-g` pour limiter l’installation au projet. Essaie par exemple dans Codex.

> $playful-ink Transforme l’accueil de mon carnet de voyage. Mets la prochaine étape en avant et anime un tampon de passeport à la validation. Garde ma navigation.

![Un carnet de voyage avec trois cartes illustrées et une validation menthe](previews/interface.png)

La [planche interactive](skills/playful-ink/assets/index.html) s’ouvre localement dans un navigateur. Les polices latines sont fournies avec leurs licences SIL Open Font License 1.1 pour [Bricolage Grotesque](skills/playful-ink/assets/fonts/bricolage-grotesque-LICENSE.txt) et [DM Sans](skills/playful-ink/assets/fonts/dm-sans-LICENSE.txt).

## Icônes

[![Les 256 icônes illustrées](previews/icons.png)](https://dolomys.github.io/playful-ink/#icones)

La version 1.1.0 ajoute 141 dessins. Essaie [les nouveautés](https://dolomys.github.io/playful-ink/#nouveautes) pour voir la planche de surf, le surfeur, le kayak ou les palmes. Recherche « raclette » pour trouver le fromage ou « karaoké » pour retrouver le micro. Chaque dessin est disponible en SVG individuel. La [planche de symboles](packages/icons/ink.svg) réunit les 256 dessins dans un fichier.

## Avatars

[![Les 23 portraits de la collection](previews/avatars.png)](https://dolomys.github.io/playful-ink/#avatars)

Les portraits sont carrés. Le composant React les affiche en cercle par défaut. Chaque avatar a son propre [fichier WebP](packages/avatars/webp/).

## Installer les collections

Choisis la commande du pack qui t’intéresse. Les archives npm sont hébergées sur GitHub Pages. Chaque pack expose un catalogue et des sources d’images en JavaScript, des types TypeScript et un composant React optionnel.

```sh
npm install https://dolomys.github.io/playful-ink/playful-ink-icons-1.1.0.tgz
npm install https://dolomys.github.io/playful-ink/playful-ink-avatars-1.0.0.tgz
```

```jsx
import { Icon } from "@playful-ink/icons/react"
import { Avatar } from "@playful-ink/avatars/react"

export function Profile() {
  return <div>
    <Avatar name="tigre" alt="Tigre" size={64} />
    <Icon name="camera" alt="Photo" size={32} />
  </div>
}
```

## Développement

Le monorepo utilise npm workspaces. Avec Node.js 22, npm, zip, unzip, tar et Python 3, lance les commandes suivantes à la racine.

```sh
npm ci --ignore-scripts
npm run build
npm test
npm run preview
```

Ouvre [la vitrine locale](http://127.0.0.1:3241/). Le script de compilation lit les catalogues et les fichiers de chaque collection, génère les modules JavaScript et TypeScript puis assemble le site et les archives dans `dist/`. Relance la compilation après chaque modification. GitHub Actions teste et déploie la vitrine à chaque push sur `main`.
