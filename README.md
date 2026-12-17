# Zavier Vega-Yu — Portfolio

A React portfolio with Home, Projects, and About pages, built with Vite.

## Getting started

```sh
npm install
npm run dev
```

Vite prints the local development address. Changes to React components refresh automatically.

```sh
npm run build
npm run preview
```

The production build is written to `dist/`. It contains separate HTML entry points for `/`, `/projects/`, `/about/`, and `404.html`. Deploy it to a static host with directory-index support, and configure unknown URLs to use `404.html`.

## Project structure

```text
src/
  App.jsx                     Page selection and document metadata
  main.jsx                    React entry point and stylesheet imports
  pages/                      Home, Projects, About, and Not Found
  components/
    layout/                   Shared header, footer, and page shell
    projects/                 Featured projects and catalogue rows
    artwork/                  Interactive name, animation, and geometry
    Arrow.jsx                 Shared arrow icon
    ExternalLink.jsx          Consistent external links
    SocialLinks.jsx           Profile and contact links
  data/                       Profile, projects, notes, and metadata
  styles/                     Global, layout, and page styles
public/
  images/                     Portrait and project previews
  fonts/                      Bundled font
  resume.pdf
  favicon.png
index.html                    Home entry point
projects/index.html           Projects entry point
about/index.html              About entry point
404.html                      Not Found entry point
vite.config.js                React plugin and multi-page build inputs
```

## Editing the portfolio

- **Profile links:** `src/data/profile.js`.
- **Project descriptions, images, and links:** `src/data/projects.js`. Add featured projects to `featuredProjects` and catalogue entries to `moreProjects`.
- **Personal notes:** `src/data/notes.js`.
- **Introduction and biography:** `src/pages/HomePage.jsx` and `src/pages/AboutPage.jsx`.
- **Document titles and descriptions:** `src/data/pageMetadata.js` and the matching HTML entry points. Keep both in sync so metadata is correct before and after React loads.
- **Colors, fonts, and base rules:** `src/styles/global.css`. Shared layout and each page have their own stylesheet.
- **Portrait and resume:** replace `public/images/portrait.webp` and `public/resume.pdf`.

## Editing the name artwork

The artwork code is contained in `src/components/artwork/`:

- `letterDefinitions.js` controls each letter's frequencies, phase, rotation, color, spacing, and entrance timing.
- `curveGeometry.js` samples the sine curves and fits their visible top and bottom to a shared height.
- `useArtworkAnimation.js` manages animation frames, hover transitions, visibility, and reduced-motion preferences.
- `NameArtwork.jsx` renders the SVG and connects pointer and keyboard events.
- `NameArtwork.css` controls the artwork's appearance and focus states.

The letters overlap and share the same vertical bounds. The V opens into two loops on hover. Keyboard focus also animates a letter; Escape resets the artwork. Reduced-motion preferences disable movement.

Source files use ordinary JSX and expanded CSS. Prettier is configured in `.prettierrc.json`; run `npx prettier --write .` to format edits.

See [CREDITS.md](CREDITS.md) for asset sources.
