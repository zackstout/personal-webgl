import { Component, defineAsyncComponent } from "vue";
import { StorySectionId } from "../story";

export type Post = {
  // The post's URL is #/blog/<slug>
  slug: string;
  title: string;
  // ISO date, e.g. "2024-07-26"
  date: string;
  // One line for the Writing index
  summary: string;
  // The home page section this post backs up, if any
  section?: StorySectionId;
  // Only shown in development, for posts that aren't ready to publish
  draft?: boolean;
  // Loaded only when the post is opened
  component: Component;
};

const posts: Post[] = [
  {
    slug: "moon",
    title: "Lunar Phases: Let's Draw the Moon",
    date: "2024-07-26",
    summary:
      "Recreating the phases of the moon in code: one circle cutting another, driven by the tangent function and rendered with SVG masks.",
    section: "stars",
    component: defineAsyncComponent(() => import("./moon/MoonPost.vue")),
  },
  {
    slug: "cramer",
    title: "Claw Machines and Cramer's Rule",
    date: "2026-10-08",
    summary:
      "Advent of Code 2024, Day 13: each claw machine is a 2×2 linear system, and Cramer's rule solves it in one step, even when the prize is 10 trillion units away.",
    section: "mountains",
    component: defineAsyncComponent(() => import("./cramer/CramerPost.vue")),
  },
  {
    slug: "phyllotaxis",
    title: "Evolving the Golden Angle",
    date: "2026-12-16",
    summary:
      "A genetic algorithm where each plant's only gene is the turn between seeds. It never hears about φ, yet most runs settle on 137.5°, the angle sunflowers use.",
    section: "forests",
    draft: true,
    component: defineAsyncComponent(() => import("./phyllotaxis/PhyllotaxisPost.vue")),
  },
  {
    slug: "cellular-automata",
    title: "Cellular Automaton Towns",
    date: "2026-11-19",
    summary:
      "Every cell follows one rule and sees only its eight neighbors, yet together they build walls, streets and courtyards. Towns from a cellular automaton, on the GPU.",
    section: "villages",
    component: defineAsyncComponent(() => import("./cellular-automata/CellularAutomataPost.vue")),
  },
  {
    slug: "shaders",
    title: "An Intro to Shaders",
    date: "2026-08-20",
    summary:
      "A fragment shader draws by asking every pixel the same question at once. A circle, an animation and the Mandelbrot set, drawn the familiar way and the shader way, with a live race at the end.",
    section: "depths",
    component: defineAsyncComponent(() => import("./shaders/ShadersPost.vue")),
  },
  {
    slug: "painting-behind-the-words",
    title: "Painting Behind the Words",
    date: "2026-12-16",
    summary:
      "How the shader backgrounds on this site work, and the rules I learned for making a background interesting without getting in the way of the text.",
    section: "depths",
    draft: true,
    component: defineAsyncComponent(() => import("./painting/PaintingPost.vue")),
  },
];

// Drafts show up in `npm run dev` but never in a production build. Newest first.
export const visiblePosts = posts
  .filter((p) => import.meta.env.DEV || !p.draft)
  .sort((a, b) => b.date.localeCompare(a.date));

export const findPost = (slug: string) => visiblePosts.find((p) => p.slug === slug);

export const formatDate = (iso: string) => {
  const [y, m, d] = iso.split("-").map(Number);
  return new Date(y, m - 1, d).toLocaleDateString("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric",
  });
};
