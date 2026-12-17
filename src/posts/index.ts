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
    date: "2026-12-03",
    summary:
      "Advent of Code 2024, Day 13: each claw machine is a 2×2 linear system, and Cramer's rule solves it in one step, even when the prize is 10 trillion units away.",
    section: "mountains",
    component: defineAsyncComponent(() => import("./cramer/CramerPost.vue")),
  },
  {
    slug: "evolution",
    title: "Evolving Sunflowers and Trees",
    date: "2026-12-16",
    summary:
      "Two genetic algorithms. With one gene, plants find 137.5°, the angle sunflowers use, without ever hearing about φ. With seven, trees grow wide alone in a field and race upward in a forest.",
    section: "forests",
    draft: true,
    component: defineAsyncComponent(() => import("./evolution/EvolutionPost.vue")),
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
  {
    slug: "nested-widgets",
    title: "Groups of Groups",
    date: "2026-09-24",
    summary:
      "Nested widgets in the Screenfeed editor: one problem I solved, and one I didn't.",
    section: "forests",
    component: defineAsyncComponent(() => import("./nested-widgets/NestedWidgetsPost.vue")),
  },
  {
    slug: "bayes",
    title: "Bayes' Theorem and Intuition",
    date: "2026-12-16",
    summary:
      "Why a positive test can mean less than you think, and how to update a belief one clue at a time.",
    section: "mountains",
    draft: true,
    component: defineAsyncComponent(() => import("./bayes/BayesPost.vue")),
  },
  {
    slug: "information-theory",
    title: "Measuring Surprise",
    date: "2026-12-16",
    summary:
      "Information theory from Twenty Questions to Huffman codes, and Shannon's limit on how far a message can be compressed.",
    draft: true,
    component: defineAsyncComponent(() => import("./information-theory/InformationTheoryPost.vue")),
  },
  {
    slug: "hanoi",
    title: "The Towers of Hanoi in Binary",
    date: "2026-12-16",
    summary:
      "The Towers of Hanoi puzzle, and the binary counter hiding inside its solution.",
    draft: true,
    component: defineAsyncComponent(() => import("./hanoi/HanoiPost.vue")),
  },
  {
    slug: "lorenz",
    title: "The Lorenz Attractor",
    date: "2026-12-16",
    summary:
      "Chaos, the butterfly effect, and simulating thousands of particles on the GPU.",
    draft: true,
    component: defineAsyncComponent(() => import("./lorenz/LorenzPost.vue")),
  },
  {
    slug: "hyperbolic",
    title: "Hyperbolic Geometry by Inversion",
    date: "2026-12-16",
    summary:
      "The infinite hyperbolic plane inside a disk, tiled by inverting circles, one pixel at a time.",
    draft: true,
    component: defineAsyncComponent(() => import("./hyperbolic/HyperbolicPost.vue")),
  },
  {
    slug: "paths",
    title: "Finding the Shortest Path",
    date: "2026-12-16",
    summary:
      "BFS, Dijkstra and A* are one algorithm with three different queues. What each one is for, and why A* can guess and still be exact.",
    section: "mountains",
    draft: true,
    component: defineAsyncComponent(() => import("./paths/PathsPost.vue")),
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
