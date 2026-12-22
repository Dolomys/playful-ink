# @playful-ink/icons

[Galerie](https://dolomys.github.io/playful-ink/#icones) · [Fichiers individuels](svg/) · [Catalogue](catalog.json)

```sh
npm install https://dolomys.github.io/playful-ink/playful-ink-icons-1.1.0.tgz
```

En JavaScript, utilise les identifiants du catalogue pour obtenir des URL de données intégrées au module.

```js
import { sources, catalog } from "@playful-ink/icons"

const image = new Image()
image.src = sources.pizza
image.alt = catalog.find(item => item.id === "pizza").name
```

Avec React 18 ou plus récent, importe le composant dédié.

```jsx
import { Icon } from "@playful-ink/icons/react"

export const Example = () => <Icon name="pizza" size={64} alt="Pizza" />
```

Pour une seule image, copie simplement [le fichier](svg/pizza.svg) dans les ressources du projet. Cela évite de charger la collection entière.
