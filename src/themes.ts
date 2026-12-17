import { computed, ref, watch } from "vue";
import * as THREE from "three";

import sunsetVertex from "./components/shaders/theme_01_sunset/vertex.glsl";
import sunsetFragment from "./components/shaders/theme_01_sunset/fragment.glsl";
import ditherVertex from "./components/shaders/theme_02_dither/vertex.glsl";
import ditherFragment from "./components/shaders/theme_02_dither/fragment.glsl";
import crossesVertex from "./components/shaders/theme_03_crosses/vertex.glsl";
import crossesFragment from "./components/shaders/theme_03_crosses/fragment.glsl";
import topographyVertex from "./components/shaders/theme_04_topography/vertex.glsl";
import topographyFragment from "./components/shaders/theme_04_topography/fragment.glsl";
import truchetVertex from "./components/shaders/theme_05_truchet/vertex.glsl";
import truchetFragment from "./components/shaders/theme_05_truchet/fragment.glsl";
import moireVertex from "./components/shaders/theme_06_moire/vertex.glsl";
import moireFragment from "./components/shaders/theme_06_moire/fragment.glsl";
import starfieldVertex from "./components/shaders/theme_07_starfield/vertex.glsl";
import starfieldFragment from "./components/shaders/theme_07_starfield/fragment.glsl";
import duskVertex from "./components/shaders/theme_08_dusk/vertex.glsl";
import duskFragment from "./components/shaders/theme_08_dusk/fragment.glsl";
import asciiVertex from "./components/shaders/theme_09_ascii/vertex.glsl";
import asciiFragment from "./components/shaders/theme_09_ascii/fragment.glsl";
import auroraVertex from "./components/shaders/theme_10_aurora/vertex.glsl";
import auroraFragment from "./components/shaders/theme_10_aurora/fragment.glsl";
import graphPaperVertex from "./components/shaders/theme_11_graph_paper/vertex.glsl";
import graphPaperFragment from "./components/shaders/theme_11_graph_paper/fragment.glsl";
import voronoiVertex from "./components/shaders/theme_12_voronoi/vertex.glsl";
import voronoiFragment from "./components/shaders/theme_12_voronoi/fragment.glsl";
import juliaVertex from "./components/shaders/theme_13_julia/vertex.glsl";
import juliaFragment from "./components/shaders/theme_13_julia/fragment.glsl";

export type Theme = {
  id: string;
  name: string;
  vertexShader: string;
  fragmentShader: string;
  // Whether the background is light or dark (text color follows)
  mode: "light" | "dark";
  // Re-render every frame (and drive uTime). Otherwise we only render when progress/size/theme changes.
  animated?: boolean;
  // Extra uniforms for this theme only, such as colors, so one shader can serve several themes
  uniforms?: Record<string, THREE.IUniform>;
};

const color = (r: number, g: number, b: number) => new THREE.Uniform(new THREE.Color(r, g, b));

// The Sunset theme's sky colors (theme_01_sunset/fragment.glsl)
const sky = {
  pink: new THREE.Color(1, 0.55, 0.64),
  maize: new THREE.Color(1, 0.95, 0.4),
  babyblue: new THREE.Color(0.5, 0.8, 0.96),
  purpleblue: new THREE.Color(0.4, 0.4, 0.8),
};

export type ThemedPage = "about" | "writing" | "projects";

// The colors the crosses pulse to on each page: center where they turn furthest, edge on both sides.
// Each pair is one of the Sunset sky's gradients. Themes that don't use them ignore them.
type Accent = { center: THREE.Color; edge: THREE.Color };

export const pageAccents: Record<ThemedPage, Accent & { light?: Partial<Accent> }> = {
  about: { edge: sky.babyblue, center: sky.purpleblue },
  writing: { edge: sky.purpleblue, center: sky.pink },
  // Maize is too pale on a near-white background, so light themes get a deeper gold
  projects: { edge: sky.maize, center: sky.pink, light: { edge: new THREE.Color(0.85, 0.66, 0.1) } },
};

// A page's accent colors in the current theme
export function accentFor(page: ThemedPage, mode: Theme["mode"]): Accent {
  const { light, ...accent } = pageAccents[page];
  return mode === "light" ? { ...accent, ...light } : accent;
}

// ---- Theme definitions. Every theme is compiled, whether or not it ships. ----

// Every defined theme, in definition order; the dev server shows them all
const allThemes: Theme[] = [];

function defineTheme(theme: Theme) {
  allThemes.push(theme);
  return theme;
}

const sunset = defineTheme({
  id: "sunset",
  name: "Sunset",
  vertexShader: sunsetVertex,
  fragmentShader: sunsetFragment,
  mode: "dark",
});

const darkDither = defineTheme({
  id: "dark_dither",
  name: "Dark Dither",
  vertexShader: ditherVertex,
  fragmentShader: ditherFragment,
  mode: "dark",
  uniforms: { uBg: color(0.025, 0.025, 0.025), uFg: color(0.13, 0.13, 0.13) },
});

const lightCrosses = defineTheme({
  id: "light_crosses",
  name: "Light Crosses",
  vertexShader: crossesVertex,
  fragmentShader: crossesFragment,
  mode: "light",
  uniforms: { uBg: color(0.92, 0.92, 0.92), uFg: color(0.76, 0.76, 0.76) },
});

const darkCrosses = defineTheme({
  id: "dark_crosses",
  name: "Dark Crosses",
  vertexShader: crossesVertex,
  fragmentShader: crossesFragment,
  mode: "dark",
  uniforms: { uBg: color(0.02, 0.02, 0.02), uFg: color(0.24, 0.24, 0.24) },
});

const lightTopography = defineTheme({
  id: "light_topography",
  name: "Light Topography",
  vertexShader: topographyVertex,
  fragmentShader: topographyFragment,
  mode: "light",
  uniforms: {
    uBg: color(0.92, 0.91, 0.89),
    uFg: color(0.75, 0.74, 0.72),
    uIndexStrength: new THREE.Uniform(0.4),
  },
});

const darkTopography = defineTheme({
  id: "dark_topography",
  name: "Dark Topography",
  vertexShader: topographyVertex,
  fragmentShader: topographyFragment,
  mode: "dark",
  uniforms: {
    uBg: color(0.02, 0.02, 0.02),
    uFg: color(0.24, 0.24, 0.24),
    uIndexStrength: new THREE.Uniform(0.8),
  },
});

const lightTruchet = defineTheme({
  id: "light_truchet",
  name: "Light Truchet",
  vertexShader: truchetVertex,
  fragmentShader: truchetFragment,
  mode: "light",
  uniforms: { uBg: color(0.92, 0.92, 0.91), uFg: color(0.7, 0.7, 0.69) },
});

const darkTruchet = defineTheme({
  id: "dark_truchet",
  name: "Dark Truchet",
  vertexShader: truchetVertex,
  fragmentShader: truchetFragment,
  mode: "dark",
  uniforms: { uBg: color(0.02, 0.02, 0.02), uFg: color(0.2, 0.2, 0.2) },
});

const lightMoire = defineTheme({
  id: "light_moire",
  name: "Light Moiré",
  vertexShader: moireVertex,
  fragmentShader: moireFragment,
  mode: "light",
  uniforms: { uBg: color(0.92, 0.92, 0.91), uFg: color(0.76, 0.76, 0.75) },
});

const darkMoire = defineTheme({
  id: "dark_moire",
  name: "Dark Moiré",
  vertexShader: moireVertex,
  fragmentShader: moireFragment,
  mode: "dark",
  uniforms: { uBg: color(0.02, 0.02, 0.02), uFg: color(0.13, 0.13, 0.13) },
});

const starfield = defineTheme({
  id: "starfield",
  name: "Starfield",
  vertexShader: starfieldVertex,
  fragmentShader: starfieldFragment,
  mode: "dark",
  uniforms: { uBg: color(0.012, 0.014, 0.022), uFg: color(0.75, 0.76, 0.8) },
});

// Sunset, muted and darkened so light text reads well over every sky (a candidate to replace Sunset)
const dusk = defineTheme({
  id: "dusk",
  name: "Dusk",
  vertexShader: duskVertex,
  fragmentShader: duskFragment,
  mode: "dark",
  uniforms: { uBrightness: new THREE.Uniform(0.2), uSaturation: new THREE.Uniform(0.7) },
});

// A faint field of 5x7 dot-matrix characters. The glyphs are about the size of the text, so keep fg close to bg.
const lightAscii = defineTheme({
  id: "light_ascii",
  name: "Light ASCII",
  vertexShader: asciiVertex,
  fragmentShader: asciiFragment,
  mode: "light",
  uniforms: { uBg: color(0.92, 0.92, 0.91), uFg: color(0.82, 0.82, 0.81) },
});

const darkAscii = defineTheme({
  id: "dark_ascii",
  name: "Dark ASCII",
  vertexShader: asciiVertex,
  fragmentShader: asciiFragment,
  mode: "dark",
  uniforms: { uBg: color(0.02, 0.02, 0.02), uFg: color(0.12, 0.12, 0.12) },
});

// Muted teal and violet aurora curtains along the top and bottom edges, leaving the middle dark.
// The first animated theme: it drifts slowly on its own (unless the visitor prefers reduced motion) and faster as you scroll.
const aurora = defineTheme({
  id: "aurora",
  name: "Aurora",
  vertexShader: auroraVertex,
  fragmentShader: auroraFragment,
  mode: "dark",
  animated: true,
  uniforms: {
    uBg: color(0.012, 0.015, 0.024),
    uTeal: color(0.025, 0.16, 0.13),
    uViolet: color(0.1, 0.05, 0.16),
  },
});

// Graph paper: a fine grid with a heavier line every 5 cells, on grainy paper.
// The same shader as off-white paper with blue-green ink, and as a deep blue blueprint.
const graphPaper = defineTheme({
  id: "graph_paper",
  name: "Graph Paper",
  vertexShader: graphPaperVertex,
  fragmentShader: graphPaperFragment,
  mode: "light",
  uniforms: { uBg: color(0.94, 0.93, 0.9), uFg: color(0.62, 0.76, 0.8) },
});

const blueprint = defineTheme({
  id: "blueprint",
  name: "Blueprint",
  vertexShader: graphPaperVertex,
  fragmentShader: graphPaperFragment,
  mode: "dark",
  uniforms: { uBg: color(0.035, 0.075, 0.15), uFg: color(0.3, 0.42, 0.58) },
});

// Muted stained glass: large Voronoi cells faintly tinted with the page accents, with thin edges in uFg.
// The cells and their tints shift slowly as you scroll.
const lightVoronoi = defineTheme({
  id: "light_voronoi",
  name: "Light Voronoi",
  vertexShader: voronoiVertex,
  fragmentShader: voronoiFragment,
  mode: "light",
  uniforms: { uBg: color(0.92, 0.92, 0.91), uFg: color(0.74, 0.74, 0.73) },
});

const darkVoronoi = defineTheme({
  id: "dark_voronoi",
  name: "Dark Voronoi",
  vertexShader: voronoiVertex,
  fragmentShader: voronoiFragment,
  mode: "dark",
  uniforms: { uBg: color(0.025, 0.025, 0.03), uFg: color(0.15, 0.15, 0.16) },
});

// A faint Julia set: its boundary as a thin line in uFg, with a soft accent glow and equipotential lines.
// Scrolling moves c around the edge of the Mandelbrot set's main cardioid, so the shape morphs.
const lightJulia = defineTheme({
  id: "light_julia",
  name: "Light Julia",
  vertexShader: juliaVertex,
  fragmentShader: juliaFragment,
  mode: "light",
  uniforms: { uBg: color(0.92, 0.92, 0.91), uFg: color(0.7, 0.7, 0.69) },
});

const darkJulia = defineTheme({
  id: "dark_julia",
  name: "Dark Julia",
  vertexShader: juliaVertex,
  fragmentShader: juliaFragment,
  mode: "dark",
  uniforms: { uBg: color(0.02, 0.02, 0.025), uFg: color(0.17, 0.17, 0.18) },
});

// ---- Which themes ship ----
// The themes visitors can cycle through, in order. Comment one out to keep it off the live site.
// The dev server always shows every theme, with the left-out ones after these, marked "(dev)".
const productionThemes: Theme[] = [
  sunset,
  darkDither,
  lightCrosses,
  darkCrosses,
  lightTopography,
  darkTopography,
  // lightTruchet,
  // darkTruchet,
  lightMoire,
  darkMoire,
  starfield,
  dusk,
  lightAscii,
  darkAscii,
  aurora,
  graphPaper,
  blueprint,
  lightVoronoi,
  darkVoronoi,
  lightJulia,
  darkJulia,
];

const devOnlyThemes = allThemes
  .filter((t) => !productionThemes.includes(t))
  .map((t) => ({ ...t, name: `${t.name} (dev)` }));

export const themes: Theme[] = import.meta.env.DEV ? [...productionThemes, ...devOnlyThemes] : productionThemes;

const STORAGE_KEY = "themeId";
// Most visitors never switch themes, so default to the most readable one.
// If it's left out of productionThemes, the first theme in the list is used instead.
const DEFAULT_THEME_ID = "dark_crosses";

function loadThemeIndex() {
  const defaultIndex = Math.max(0, themes.findIndex((t) => t.id === DEFAULT_THEME_ID));
  try {
    const i = themes.findIndex((t) => t.id === localStorage.getItem(STORAGE_KEY));
    return i === -1 ? defaultIndex : i;
  } catch {
    return defaultIndex;
  }
}

const themeIndex = ref(loadThemeIndex());

export const currentTheme = computed(() => themes[themeIndex.value]);

export function nextTheme() {
  themeIndex.value = (themeIndex.value + 1) % themes.length;
}

watch(currentTheme, (theme) => {
  try {
    localStorage.setItem(STORAGE_KEY, theme.id);
  } catch {}
});
