# @playful-ink/icons

[Gallery](https://dolomys.github.io/playful-ink/#icons) · [Individual files](svg/) · [Catalog](catalog.json)

```sh
npm install https://dolomys.github.io/playful-ink/playful-ink-icons-1.2.2.tgz
```

Use a catalog ID to get the corresponding image as a data URL.

```js
import { sources, catalog } from "@playful-ink/icons"

const image = new Image()
image.src = sources.pizza
image.alt = catalog.find(item => item.id === "pizza").name
```

With React 18 or later, import the component directly.

```jsx
import { Icon } from "@playful-ink/icons/react"

export const Example = () => <Icon name="pizza" size={64} alt="Pizza" />
```

For a single asset, copy the [individual file](svg/pizza.svg) into your project to avoid loading the entire collection.
