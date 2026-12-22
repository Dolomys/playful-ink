[![Playful Ink · Paper, ink and a little mischief](previews/playful-ink.png)](https://dolomys.github.io/playful-ink/)

# Playful Ink

Give your app the feel of a pocket game printed on warm paper. The design skill guides your coding agent. The illustrations come in two independent collections.

**[Open the gallery](https://dolomys.github.io/playful-ink/)** · [Browse icons](https://dolomys.github.io/playful-ink/#icons) · [Pick an avatar](https://dolomys.github.io/playful-ink/#avatars)

| Module | What’s inside | Get started |
| --- | --- | --- |
| [Design skill](skills/playful-ink/SKILL.md) | Art direction, fonts, CSS components and interactions | [Read the guide](skills/playful-ink/assets/GUIDE.md) |
| [Icons](packages/icons/) | 256 SVGs in 18 categories, a catalog and a sprite sheet | [Download ZIP](https://dolomys.github.io/playful-ink/icons.zip) |
| [Avatars](packages/avatars/) | 23 illustrated portraits in WebP at 192 × 192 px, with a catalog | [Download ZIP](https://dolomys.github.io/playful-ink/avatars.zip) |

## Install the skill

```sh
npx skills add Dolomys/playful-ink -g
```

Omit `-g` to install in the current project. Try this in Codex.

> $playful-ink Redesign my travel journal home screen. Highlight the next stop and animate a passport stamp when I check in. Keep my existing navigation.

![Three travel cards with a violet button and a mint confirmation](previews/interface.png)

Open the [interactive sample](skills/playful-ink/assets/index.html) locally in your browser. The Latin font files include SIL Open Font License 1.1 notices for [Bricolage Grotesque](skills/playful-ink/assets/fonts/bricolage-grotesque-LICENSE.txt) and [DM Sans](skills/playful-ink/assets/fonts/dm-sans-LICENSE.txt).

## Icons

[![All 256 illustrated icons](previews/icons.png)](https://dolomys.github.io/playful-ink/#icons)

[Explore 141 additions](https://dolomys.github.io/playful-ink/#new) including a surfboard, surfer, kayak and flippers. Search for “raclette” to find cheese or “karaoke” to find the microphone. Download a single SVG or grab the [sprite sheet](packages/icons/ink.svg).

## Avatars

[![The 23 illustrated portraits](previews/avatars.png)](https://dolomys.github.io/playful-ink/#avatars)

The [WebP files](packages/avatars/webp/) are square. The React component displays them in a circle by default. Existing French avatar IDs still work with the React component and the JavaScript source map.

## Install the collections

Choose either or both packages. GitHub Pages hosts the npm archives. Each package includes a catalog, image data URLs, TypeScript declarations and an optional React component.

```sh
npm install https://dolomys.github.io/playful-ink/playful-ink-icons-1.2.1.tgz
npm install https://dolomys.github.io/playful-ink/playful-ink-avatars-1.1.0.tgz
```

```jsx
import { Icon } from "@playful-ink/icons/react"
import { Avatar } from "@playful-ink/avatars/react"

export function Profile() {
  return <div>
    <Avatar name="tiger" alt="Tiger" size={64} />
    <Icon name="camera" alt="Camera" size={32} />
  </div>
}
```

## Development

This monorepo uses npm workspaces. Install Node.js 22, npm, zip, unzip, tar and Python 3, then run these commands at the repository root.

```sh
npm ci --ignore-scripts
npm run build
npm test
npm run preview
```

Open the [local gallery](http://127.0.0.1:3241/). The build reads the catalogs and assets, generates JavaScript modules and TypeScript declarations, then assembles the site and archives in `dist/`. Rebuild after edits. GitHub Actions tests and deploys the site on every push to `main`.
