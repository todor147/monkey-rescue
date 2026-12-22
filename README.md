# Monkey Rescue

A responsive, accessible demo website for **Monkey Rescue**, a fictional
rainforest-conservation charity.

**Live:** https://monkey-rescue.netlify.app/

> This is a portfolio project, not a real organisation. The donation and
> newsletter forms are front-end demos: nothing is charged and no data is
> stored or sent anywhere.

## Pages

| File           | Page         | Highlights                                           |
| -------------- | ------------ | ---------------------------------------------------- |
| `index.html`   | Home         | Hero, animated impact stats, focus areas, video, CTA |
| `about.html`   | About + Team | Story, values, co-founder cards                      |
| `mission.html` | Our Mission  | Vision, four focus pillars, goals and approach       |
| `monkeys.html` | Monkeys      | Sourced facts on three species, hand-drawn SVG map, quiz |
| `help.html`    | Get Involved | Donation widget demo with an accessible dialog, share button |
| `404.html`     | Not found    | Served by Netlify for unknown URLs                   |

## Tech and approach

- **Plain HTML, CSS and vanilla JS.** No framework, no build step, no runtime
  dependencies.
- **One stylesheet** (`styles.css`) built on CSS custom properties, and **one
  script** (`main.js`) for the mobile menu, scroll reveal, counters, the
  donation widget, the dialog, the monkey quiz and the click-to-load videos.
- **Works without JavaScript for reading:** content, navigation and images are
  all available; the interactive demos (donation widget, share button, newsletter, videos)
  need JS; the share button and newsletter form are hidden when JS is off. The quiz still
  works: each answer opens with a native toggle.
- **Accessible:** semantic landmarks, skip link, keyboard-friendly menu and
  dialog (Escape closes, focus returns), visible focus, WCAG AA contrast,
  `prefers-reduced-motion` support. Checked with axe-core and Lighthouse.
- **Fast:** AVIF/WebP images via `<picture>`, self-hosted variable fonts, and
  YouTube players that load only when clicked.
- **Locked down:** `netlify.toml` sets a strict Content Security Policy (with
  Trusted Types) and other security headers.

## Run locally

Serve the folder with any static server (opening the file directly also
works, apart from the 404 page and the pretty URLs):

```bash
python -m http.server 8000
# then visit http://localhost:8000
```

Validate the markup (optional, needs Node):

```bash
npx html-validate "*.html"
```

## Assets

- Photos: `assets/img/` (AVIF and WebP). Files there are never overwritten: a
  changed image gets a new name, because the folder is cached for a week.
- Fonts: Inter and Plus Jakarta Sans (SIL Open Font License 1.1), self-hosted
  in `assets/fonts/` with their licence files.
- Videos are embedded from YouTube and credited on the page: National
  Geographic and Alex Collins.

## Facts and sources

The charity is fictional, but the animal facts on `monkeys.html` are real and each
links to its source (last checked December 2026). IUCN status belongs to one species,
not a whole genus, so keep the scientific names when editing. The map is drawn by hand
for this site and is approximate.

## Credits

Originally built in 2022 by Alexey Sidorov, Todor Aleksandrov, Michael
Beletsky and David Thorne for the CS4012 module at the University of
Limerick.

2026 rebuild (responsive redesign, accessibility, performance and security
work) by Todor Aleksandrov.

Monkey photos from Wikimedia Commons, each cropped and resized:

- `capuchin-golden-bellied-840`: [La-Palmyre-zoo 041-Capucin](https://commons.wikimedia.org/wiki/File:La-Palmyre-zoo_041-Capucin.jpg),
  © Traumrune / Wikimedia Commons, [CC BY-SA 3.0](https://creativecommons.org/licenses/by-sa/3.0/).
- `howler-mantled-840`: [Ecuadorian mantled howler](https://commons.wikimedia.org/wiki/File:Ecuadorian_mantled_howler_(Alouatta_palliata_aequatorialis).jpg),
  Charles J. Sharp, Sharp Photography, [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/).
- `squirrel-bolivian-840`: [Saimiri boliviensis boliviensis, Karlsruhe Zoo 01](https://commons.wikimedia.org/wiki/File:Saimiri_boliviensis_boliviensis_-_Karlsruhe_Zoo_01.jpg),
  H. Zell, [CC BY-SA 3.0](https://creativecommons.org/licenses/by-sa/3.0/).

The cropped copies stay under the same CC BY-SA licence as their originals. The
MIT License does not cover them.

The MIT License (see LICENSE) covers only the 2026 rebuild's code (HTML structure, CSS and JavaScript); the site copy from the 2022 CS4012 group project, the team photos, other photographs, fonts (OFL) and embedded videos remain with their respective owners.
