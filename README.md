# Kykenchiki

Kykenchiki is a character maker inspired by everyday life in Kyrgyzstan. [Try it online](https://snqb.github.io/kykenchiki/) in Kyrgyz or Russian.

Start with one of 40 characters. Pick a face, change the hairstyle, or try on a *kalpak*, a traditional Kyrgyz felt hat. Lock the parts you like and shuffle the rest.

<img src="screenshots/gallery.png" width="79%" alt="Character gallery on desktop"> <img src="screenshots/hats.png" width="19%" alt="Choosing a hat on mobile">

Your browser combines SVG layers into one portrait. Download it as a PNG or SVG, in color or black and white. To use the app offline, download the project and open `index.html`.

Type a name or phrase to create a portrait. Click the link button to share it. The link includes your phrase, so don't use a secret.

## Use it in JavaScript

Install from GitHub: `npm install github:snqb/kykenchiki`

```js
import { generate, dataUri, randomSeed } from 'kykenchiki'

const options = { seed: 'Ысык-Көл', gender: 'female' }
const svg = generate(options)
const src = dataUri({ ...options, size: 256, background: 'transparent' })
const next = randomSeed() // e.g. 'ak-komuz-2026'
```

The same seed and profile give you the same character in the app and in code. [See this example](https://snqb.github.io/kykenchiki/#seed=Ысык-Көл&gender=female).

`generate('Sam')` picks a profile from the seed. Set `gender` (`female` or `male`), `size` (default `512`), `background` (hex color or `transparent`) or `ink` (black and white). No dependencies.

## Credits and license

The original code and artwork are under [MIT](LICENSE). The included Manrope fonts use the [SIL Open Font License](assets/OFL.txt).

**Art credit:** Some character parts come from [Open Peeps](https://www.openpeeps.com/) by Pablo Stanley, released under [CC0](https://creativecommons.org/publicdomain/zero/1.0/).
