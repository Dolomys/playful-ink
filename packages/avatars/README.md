# @playful-ink/avatars

[Gallery](https://dolomys.github.io/playful-ink/#avatars) · [Individual files](webp/) · [Catalog](catalog.json)

```sh
npm install https://dolomys.github.io/playful-ink/playful-ink-avatars-1.1.0.tgz
```

Use a catalog ID to get the corresponding image as a data URL.

```js
import { sources, catalog } from "@playful-ink/avatars"

const image = new Image()
image.src = sources.fox
image.alt = catalog.find(item => item.id === "fox").name
```

With React 18 or later, import the component directly.

```jsx
import { Avatar } from "@playful-ink/avatars/react"

export const Example = () => <Avatar name="fox" size={64} alt="Fox" />
```

For a single asset, copy the [individual file](webp/fox.webp) into your project to avoid loading the entire collection.
