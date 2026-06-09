# Academic Portfolio — Bauhaus + P5.js

A responsive single-page academic portfolio for a digital humanities, gender
studies, and history scholar. Bauhaus aesthetic (geometric forms, primary
colors, bold geometric type) with an animated P5.js hero canvas.

## Tech stack

- Plain HTML / CSS / JS — no framework
- [P5.js](https://p5js.org/) for the hero animation
- [Vite](https://vitejs.dev/) for dev server + production build

## Getting started

```bash
npm install
npm run dev      # local dev server with hot reload
npm run build    # production build → dist/
npm run preview  # preview the production build
```

## Project structure

```
index.html              # single-page entry
src/
  main.js               # entry: mounts sketch, scroll, mobile nav
  sketch.js             # P5.js instance-mode hero animation
  scroll.js             # scroll position → animation fade
styles/                 # reset, tokens, layout, components, main
public/                 # cv.pdf + profile-placeholder.svg
.github/workflows/      # GitHub Pages deploy
```

## Customizing content

All text is placeholder ("Dr. Eleanor Shaw" etc.). Edit `index.html` to add
real details: name, bio, publications, courses, and the contact/social links.
Replace `public/cv.pdf` and `public/profile-placeholder.svg` with real assets.

Colors and typography live as CSS custom properties in `styles/tokens.css`.

## Deployment (GitHub Pages)

A workflow at `.github/workflows/deploy.yml` builds and deploys on push.

1. In the repo: **Settings → Pages → Build and deployment → Source: GitHub Actions**.
2. Push to `main` (or the configured branch). The site publishes to
   `https://<user>.github.io/AgenticPortfolio/`.

The `base` path in `vite.config.js` is set to `/AgenticPortfolio/` to match the
project-site URL. Change it if you deploy to a custom domain or the repo root.
