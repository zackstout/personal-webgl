# zackstout.com

My personal site: a portfolio, résumé and blog, live at **[www.zackstout.com](https://www.zackstout.com)**.

![Zack Stout, creative front-end developer](public/og-image.png)

The home page tells the story of how I got into programming, as a journey through six landscapes: the stars, mountains, forests, villages, tide pools and the depths. One fragment shader draws the whole backdrop, and scrolling moves you through it. The other pages sit on top of interchangeable shader backgrounds, and the button in the header cycles through them.

## Stack

- **Vue 3** and **TypeScript**, built with **Vite**
- **Three.js** and hand-written **GLSL** for the backgrounds and the WebGL demos
- **GSAP** for animation, **Tailwind CSS** for layout, **Prism** for code in the posts

## What's in it

- **Home** (`src/components/Journey.vue`, `src/story.ts`): the scrolling story, drawn by `src/components/shaders/journey/`.
- **Projects** (`src/projects.ts`): professional work and personal projects, with video and image tiles.
- **Writing** (`src/posts/`): interactive posts, each in its own folder and loaded only when opened. Posts marked `draft` show only on the dev server.
- **About** (`src/components/Resume.vue`): the résumé.
- **Demos**: a cellular automaton that grows towns on the GPU (`#/villages`), and a genetic algorithm that evolves the golden angle (`#/phyllotaxis`).

## Shader themes

Each background theme is a vertex and fragment shader pair in `src/components/shaders/theme_*/`, registered in `src/themes.ts`. A theme sets:

- `mode`: `light` or `dark`, which sets the text color on top of it
- `animated`: whether it renders every frame, or only when the page scrolls, resizes or changes theme
- `uniforms`: values for this theme only, so one shader can serve both a light and a dark theme (most take a background and foreground color, `uBg` and `uFg`)

Every theme also receives `uProgress` (scroll position), `uAspect`, `uTime`, `uIsMobile`, and the current page's accent colors (`uAccent`, `uAccentEdge`). Shared GLSL, such as the noise functions, lives in `src/components/shaders/common/` and is pulled in with `#include` (via `vite-plugin-glsl`).

`productionThemes` in `src/themes.ts` lists the themes visitors can cycle through. The dev server shows every theme, with the ones left out of that list marked "(dev)".

## Running it

```sh
yarn          # install
yarn dev      # dev server with hot reload
yarn build    # type-check with vue-tsc, then build to dist/
```

`yarn vite preview` serves the production build locally.

A GitHub Actions workflow (`.github/workflows/main.yml`) builds the site and deploys it to GitHub Pages on every push to `master`.
