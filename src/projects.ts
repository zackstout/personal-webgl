import { StorySectionId, storySections } from "./story";

export type ProjectLink = {
  label: string;
  // Internal routes start with "#/", everything else opens in a new tab
  href: string;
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

const sectionOrder = storySections.map((s) => s.id);

const professional = projects.filter((p) => p.kind === "professional");
const personal = projects.filter((p) => p.kind !== "professional");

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
