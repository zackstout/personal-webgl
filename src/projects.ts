import { StorySectionId, storySections } from "./story";

export type ProjectLink = {
  label: string;
  // Internal routes start with "#/", everything else opens in a new tab
  href: string;
};

export type ProjectMedia = {
  // Path under public/, without a leading slash (the site is built with base: "")
  src: string;
  // Still frame shown before playback and for visitors who prefer reduced motion
  poster?: string;
  // Describes the animation for screen readers
  alt: string;
};

export type Project = {
  // Also used as the card's element id
  id: string;
  title: string;
  summary: string;
  tech: string[];
  links: ProjectLink[];
  // "professional" for work done for an employer or client; defaults to personal
  kind?: "professional" | "personal";
  // Small label above the title, e.g. "Screenfeed · 2018–2026". Story projects default to their section's name.
  context?: string;
  // Ties a personal project to a home page section; leave out for projects outside the story
  section?: StorySectionId;
  // Optional screenshot; cards work without one
  image?: string;
  // Short looping videos (MP4/WebM), shown as a grid in the card
  media?: ProjectMedia[];
  // Shape of every media tile, as a CSS aspect-ratio; defaults to "1 / 1". Wide tiles get two columns instead of three.
  mediaAspect?: string;
  // Only shown in development, for cards that aren't ready to publish
  draft?: boolean;
  // Orders projects outside the story, newest first
  year?: number;
};

export const projects: Project[] = [
  {
    id: "moon-phases",
    section: "stars",
    title: "Lunar Phases: Let's Draw the Moon",
    summary:
      "A post about recreating the phases of the moon in code: modeling each phase as one circle cutting another, driving the motion with the tangent function, and rendering it with SVG masks.",
    tech: ["SVG", "TypeScript", "Trigonometry"],
    links: [{ label: "Read the post", href: "#/blog" }],
    year: 2024,
  },
  {
    id: "advent-of-code-2026",
    section: "mountains",
    title: "Advent of Code 2026",
    summary:
      "My solutions to this year's Advent of Code, a yearly set of increasingly hard algorithm puzzles, with a written reflection on each day. Every solution is hand-written, without AI tools.",
    tech: ["JavaScript", "Data structures & algorithms"],
    links: [{ label: "Code", href: "https://github.com/zackstout/advent-of-code-2026" }],
    year: 2026,
  },
  {
    id: "screenfeed-editor",
    kind: "professional",
    context: "Screenfeed · 2018–2026",
    title: "Signage Editor",
    summary:
      "A Canva-style editor for building digital signage: drag configurable widgets onto a canvas, then connect their text and values to live data from Google Sheets or uploaded CSVs. I designed and built the data connections and their UX, and solved the tricky cases of nested, recursive widgets. The code is proprietary, so there's no repo to share.",
    tech: ["Vue", "Pinia", "Recursive data structures", "UX design"],
    links: [{ label: "More on my About page", href: "#/resume" }],
  },
  {
    id: "screenfeed-intros",
    kind: "professional",
    // Draft until the videos are in public/media/screenfeed-intros/
    draft: true,
    context: "Screenfeed",
    title: "Intro Icon Animations",
    summary:
      "TODO: a sentence or two on what these are, where they played, and how they were made.",
    tech: [],
    links: [],
    media: [1, 2, 3, 4, 5, 6].map((n) => ({
      src: `media/screenfeed-intros/intro-${n}.mp4`,
      poster: `media/screenfeed-intros/intro-${n}.jpg`,
      alt: `TODO: describe animation ${n}`,
    })),
  },
  {
    id: "cinematic-weather",
    kind: "professional",
    // Draft until the summary and media are in public/media/cinematic-weather/
    draft: true,
    context: "Screenfeed · TODO: years",
    title: "Cinematic Weather",
    summary:
      "TODO: what the product is, who used it, and what I built: the parts I owned and the hardest problem I solved.",
    tech: [],
    links: [],
    mediaAspect: "16 / 9",
    media: [1, 2].map((n) => ({
      src: `media/cinematic-weather/clip-${n}.mp4`,
      poster: `media/cinematic-weather/clip-${n}.jpg`,
      alt: `TODO: describe clip ${n}`,
    })),
  },
  {
    id: "bard",
    section: "tidepools",
    title: "Bard: Visualizing Shakespeare",
    summary:
      "Interactive D3 visualizations of Shakespeare's plays: who speaks when, scene by scene, and how the characters interact.",
    tech: ["Vue", "TypeScript", "D3.js"],
    links: [{ label: "Code", href: "https://github.com/zackstout/bard" }],
  },
  {
    id: "music-theory-guitar",
    section: "tidepools",
    title: "Music Theory for Guitar",
    summary:
      "A tool for visualizing music theory on the guitar neck and finding new chord voicings. Building it taught me most of the music theory I know.",
    tech: ["Vue", "TypeScript"],
    links: [{ label: "Code", href: "https://github.com/zackstout/Music-Theory-Guitar" }],
  },
  {
    id: "learn-flags",
    section: "tidepools",
    title: "Learn Flags",
    summary: "A quiz app for learning the flags of the world.",
    tech: ["Vue"],
    links: [{ label: "Code", href: "https://github.com/zackstout/learn-flags" }],
  },
  {
    id: "shaders",
    section: "depths",
    title: "Shader Backgrounds",
    summary:
      "The backgrounds on this site are GLSL fragment shaders rendered with Three.js. They grew out of earlier experiments: an underwater scene, wood grain from noise, and particles tracing a Lorenz attractor.",
    tech: ["GLSL", "Three.js", "WebGL"],
    links: [
      {
        label: "This site's shaders",
        href: "https://github.com/zackstout/personal-webgl/tree/master/src/components/shaders",
      },
      { label: "Experiments", href: "https://github.com/zackstout/three-shaders" },
    ],
  },
];

// Drafts show up in `npm run dev` but never in a production build
const visible = projects.filter((p) => !p.draft || import.meta.env.DEV);

const sectionOrder = storySections.map((s) => s.id);

const professional = visible.filter((p) => p.kind === "professional");
const personal = visible.filter((p) => p.kind !== "professional");

export type ProjectGroup = { title: string; projects: Project[] };

// Groups in page order; empty groups are left out
export const projectGroups: ProjectGroup[] = [
  { title: "Professional work", projects: professional },
  {
    title: "From the journey",
    projects: personal
      .filter((p) => p.section)
      .sort((a, b) => sectionOrder.indexOf(a.section!) - sectionOrder.indexOf(b.section!)),
  },
  {
    title: "More projects",
    projects: personal.filter((p) => !p.section).sort((a, b) => (b.year ?? 0) - (a.year ?? 0)),
  },
].filter((g) => g.projects.length > 0);

export function contextLabel(project: Project) {
  if (project.context) return project.context;
  return storySections.find((s) => s.id === project.section)?.label ?? "";
}
