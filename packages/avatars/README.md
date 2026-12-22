# @playful-ink/avatars

[Galerie](https://dolomys.github.io/playful-ink/#avatars) · [Fichiers individuels](webp/) · [Catalogue](catalog.json)

```sh
npm install https://dolomys.github.io/playful-ink/playful-ink-avatars-1.0.0.tgz
```

En JavaScript, utilise les identifiants du catalogue pour obtenir des URL de données intégrées au module.

```js
import { sources, catalog } from "@playful-ink/avatars"

const image = new Image()
image.src = sources.renard
image.alt = catalog.find(item => item.id === "renard").name
```

Avec React 18 ou plus récent, importe le composant dédié.

```jsx
import { Avatar } from "@playful-ink/avatars/react"

export const Example = () => <Avatar name="renard" size={64} alt="Renard" />
```

Pour une seule image, copie simplement [le fichier](webp/renard.webp) dans les ressources du projet. Cela évite de charger la collection entière.
