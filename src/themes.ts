import { computed, ref, watch } from "vue";

import sunsetVertex from "./components/shaders/theme_01_sunset/vertex.glsl";
import sunsetFragment from "./components/shaders/theme_01_sunset/fragment.glsl";
import darkCleanVertex from "./components/shaders/theme_02_dark_clean/vertex.glsl";
import darkCleanFragment from "./components/shaders/theme_02_dark_clean/fragment.glsl";
import lightCrossesVertex from "./components/shaders/theme_03_light_crosses/vertex.glsl";
import lightCrossesFragment from "./components/shaders/theme_03_light_crosses/fragment.glsl";
import darkCrossesVertex from "./components/shaders/theme_04_dark_crosses/vertex.glsl";
import darkCrossesFragment from "./components/shaders/theme_04_dark_crosses/fragment.glsl";

export type Theme = {
  id: string;
  name: string;
  vertexShader: string;
  fragmentShader: string;
  // Whether the background is light or dark (text color follows)
  mode: "light" | "dark";
  // Re-render every frame (and drive uTime). Otherwise we only render when progress/size/theme changes.
  animated?: boolean;
};

export const themes: Theme[] = [
  {
    id: "sunset",
    name: "Sunset",
    vertexShader: sunsetVertex,
    fragmentShader: sunsetFragment,
    mode: "dark",
  },
  {
    id: "dark_clean",
    name: "Dark Clean",
    vertexShader: darkCleanVertex,
    fragmentShader: darkCleanFragment,
    mode: "dark",
  },
  {
    id: "light_crosses",
    name: "Light Crosses",
    vertexShader: lightCrossesVertex,
    fragmentShader: lightCrossesFragment,
    mode: "light",
  },
  {
    id: "dark_crosses",
    name: "Dark Crosses",
    vertexShader: darkCrossesVertex,
    fragmentShader: darkCrossesFragment,
    mode: "dark",
  },
];

const STORAGE_KEY = "themeId";
// Most visitors never switch themes, so default to the most readable one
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
