# 🐒 Monkey Rescue

A responsive, accessible website for **Monkey Rescue** — a (fictional) nonprofit
dedicated to reforestation, research, rehabilitation and education across the
world's tropical rainforests.

> Originally built as a first-year college project, now fully renovated into a
> modern, responsive, accessible static site.

## Pages

| File            | Page              | Highlights                                            |
| --------------- | ----------------- | ----------------------------------------------------- |
| `index.html`    | Home              | Hero, animated impact stats, focus areas, video, CTA  |
| `about.html`    | About + Team      | Story, values, co-founder cards                       |
| `mission.html`  | Our Mission       | Vision, four focus pillars, goals & approach          |
| `help.html`     | Get Involved      | Interactive donation widget + thank-you modal         |

## Tech & approach

- **Plain HTML, CSS and vanilla JS** — no build step, no dependencies. Open
  `index.html` in a browser and it just works.
- **One shared stylesheet** (`styles.css`) built on CSS custom properties
  (design tokens), replacing four duplicated per-page stylesheets.
- **One shared script** (`main.js`) for the mobile nav, scroll-reveal
  animations, animated counters, the donation widget and the modal — all as
  progressive enhancement (the site is fully usable without JS).
- **Responsive**, mobile-first layout using CSS grid & flexbox with fluid
  `clamp()` typography.
- **Accessible**: semantic landmarks, skip link, keyboard-friendly nav & modal,
  `aria` labelling, visible focus styles and `prefers-reduced-motion` support.
- **Modern `<head>`**: viewport meta, description, theme-color, Open Graph tags
  and an inline SVG favicon (`favicon.svg`).

## What changed in the renovation

- Replaced invalid/deprecated markup (`<p1>`, `<h>`, `align=`, `cm` font units,
  `<iframe>` inside `<p>`) with semantic, standards-compliant HTML5.
- Removed the autoplay background audio (poor UX / accessibility).
- Renamed files to clean URLs (no spaces): `about.html`, `mission.html`,
  `help.html`.
- Turned the `alert()` donate button into a real donation widget (amount picker,
  one-time/monthly toggle, live impact estimate) with an accessible modal.
- Consolidated four stylesheets into one tokenised design system.

## Run locally

It's a static site — just open `index.html`, or serve the folder:

```bash
# Python
python -m http.server 8000
# then visit http://localhost:8000
```

## Credits

Imagery and brand assets live in `assets/`. The donation flow is a front-end
demo only — no payment is processed.
