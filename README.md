# Kykenchiki

Make a portrait inspired by everyday life in Kyrgyzstan. [Open Kykenchiki](https://snqb.github.io/kykenchiki/) in Kyrgyz or Russian, or use the JavaScript library in your own app.

Start with one of 40 characters or type a name or phrase. Try on a *kalpak*, a traditional Kyrgyz felt hat. Lock the parts you like and shuffle the rest.

<img src="screenshots/gallery.png" width="79%" alt="Kykenchiki character gallery on desktop"> <img src="screenshots/hats.png" width="19%" alt="Choosing a hat for a komuz player on mobile">

Kykenchiki combines SVG layers in your browser. Save a PNG or SVG in color or black and white. To work offline, download the project and open `index.html`.

**Share a portrait:** Type a phrase, create the portrait, then copy its link. The link includes the phrase, so use something public like [Ысык-Көл](https://snqb.github.io/kykenchiki/#seed=Ысык-Көл&gender=female).

## JavaScript

Install from GitHub. The package includes TypeScript types and has no dependencies.

```sh
npm install github:snqb/kykenchiki
```

```js
import { generate, dataUri, randomSeed } from 'kykenchiki'

const portrait = { seed: 'Ысык-Көл', gender: 'female' }
const svg = generate(portrait)
const src = dataUri({ ...portrait, size: 256, background: 'transparent' })
const seed = randomSeed() // e.g. 'ak-komuz-2026'
```

The same seed and profile give you the same character on the site and in code. Use `generate('Sam')` to let the seed pick a profile, or set `gender` to `female` or `male`. Set `ink: true` for black and white.

## Credits and license

Some character parts come from [Open Peeps](https://www.openpeeps.com/) by Pablo Stanley ([CC0](https://creativecommons.org/publicdomain/zero/1.0/)). Original code and artwork: [MIT](LICENSE). Manrope fonts: [SIL Open Font License](assets/OFL.txt).
