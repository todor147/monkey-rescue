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
| `help.html`    | Get Involved | Donation widget demo with an accessible dialog, share button |
| `404.html`     | Not found    | Served by Netlify for unknown URLs                   |

## Tech and approach

- **Plain HTML, CSS and vanilla JS.** No framework, no build step, no runtime
  dependencies.
- **One stylesheet** (`styles.css`) built on CSS custom properties, and **one
  script** (`main.js`) for the mobile menu, scroll reveal, counters, the
  donation widget, the dialog and the click-to-load videos.
- **Works without JavaScript for reading:** content, navigation and images are
  all available; the interactive demos (donation widget, share button, newsletter, videos)
  need JS; the share button and newsletter form are hidden when JS is off.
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
  changed image gets a new name, because the folder is cached for a year.
- Fonts: Inter and Plus Jakarta Sans (SIL Open Font License 1.1), self-hosted
  in `assets/fonts/` with their licence files.
- Videos are embedded from YouTube and credited on the page: National
  Geographic and Alex Collins.

## Credits

Originally built in 2022 by Alexey Sidorov, Todor Aleksandrov, Michael
Beletsky and David Thorne for the CS4012 module at the University of
Limerick.

2026 rebuild (responsive redesign, accessibility, performance and security
work) by Todor Aleksandrov.

The MIT License (see LICENSE) covers only the 2026 rebuild's code (HTML structure, CSS and JavaScript); the site copy from the 2022 CS4012 group project, the team photos, other photographs, fonts (OFL) and embedded videos remain with their respective owners.
