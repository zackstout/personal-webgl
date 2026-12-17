import { StorySectionId, storySections } from "./story";
import { findPost } from "./posts";

export type ProjectLink = {
  label: string;
  // Internal routes start with "#/", everything else opens in a new tab
  href: string;
};

// A screenshot or a short looping video. Files live in public/media/<project id>/.
// Screenshots: WebP (or PNG for crisp UI), about 1600px wide, captured at the project's mediaAspect.
// Videos: muted MP4 loops of a few seconds, with a JPG poster of the first frame.
export type ProjectMedia = {
  // Path under public/, without a leading slash (the site is built with base: ""). A .mp4 or .webm plays as a looping video; anything else is shown as an image.
  src: string;
  // Videos only: still frame shown before playback and for visitors who prefer reduced motion
  poster?: string;
  // Describes the shot for screen readers. While the slot is pending, it doubles as the shot to capture.
  alt: string;
  // Planned but not captured yet: shown as a labeled placeholder in dev and left out of production builds.
  // Delete the flag once the file is in place.
  pending?: boolean;
  // Resizes the shot inside its tile, so a subject can match its neighbours' size: scale (above 1 crops the edges),
  // shift as [x, y] in % of the tile, and fill, the color for the bare edges a scale below 1 leaves
  fit?: { scale: number; shift?: [number, number]; fill?: string };
};

export const isVideo = (m: ProjectMedia) => /\.(mp4|webm)$/i.test(m.src);

// Fills in a project's media paths, so each entry below only names the file
const mediaIn = (id: string, items: (Omit<ProjectMedia, "src" | "poster"> & { file: string; poster?: string })[]) =>
  items.map(({ file, poster, ...rest }) => ({
    ...rest,
    src: `media/${id}/${file}`,
    poster: poster && `media/${id}/${poster}`,
  }));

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
  // Screenshots and short looping videos, shown below the summary. One item spans the card; more form a grid.
  media?: ProjectMedia[];
  // Shape of every media tile, as a CSS aspect-ratio; defaults to "1 / 1". Wide tiles get two columns at most instead of three.
  mediaAspect?: string;
  // Only shown in development, for cards that aren't ready to publish
  draft?: boolean;
  // Publish the card even with no screenshot or video to show yet
  showWithoutMedia?: boolean;
  // Orders projects outside the story, newest first
  year?: number;
};

// A post that exists and isn't a draft (findPost already hides drafts in production)
const isPublished = (slug: string) => {
  const post = findPost(slug);
  return !!post && !post.draft;
};

export const projects: Project[] = [
  {
    id: "moon-phases",
    section: "stars",
    title: "Lunar Phases: Let's Draw the Moon",
    summary:
      "A post about recreating the phases of the moon in code: modeling each phase as one circle cutting another, driving the motion with the tangent function, and rendering it with SVG masks.",
    tech: ["SVG", "TypeScript", "Trigonometry"],
    links: [
      { label: "Read the post", href: "#/blog/moon" },
      { label: "Try it", href: "#/moon" },
    ],
    mediaAspect: "16 / 9",
    media: mediaIn("moon-phases", [
      {
        file: "phases.mp4",
        poster: "phases.jpg",
        alt: "The moon cycling through its phases, its shadow cut by a second circle that slides out to infinity and back",
      },
      {
        file: "moon-post.webp",
        alt: "A passage from the post: R₁² = R₂² + D² gives the shadow circle's size, and the circle's trip out to infinity and back leads to the tangent function",
      },
    ]),
    year: 2024,
  },
  {
    id: "advent-of-code",
    section: "mountains",
    title: "Advent of Code",
    summary:
      "Five Decembers of Advent of Code, a yearly set of increasingly hard algorithm puzzles, solved by hand to keep my fundamentals sharp. This year's solutions come with a written reflection on each day.",
    tech: ["JavaScript", "TypeScript", "Data structures & algorithms", "Linear algebra"],
    links: [
      // Posts about single puzzles show up here once they're published
      ...(isPublished("cramer") ? [{ label: "Read: Cramer's rule", href: "#/blog/cramer" }] : []),
      { label: "2026", href: "https://github.com/zackstout/advent-of-code-2026" },
      { label: "2025", href: "https://github.com/zackstout/aoc-2025" },
      { label: "2024", href: "https://github.com/zackstout/advent-of-code-2024" },
      { label: "2023", href: "https://github.com/zackstout/aoc-2023" },
      { label: "2022", href: "https://github.com/zackstout/advent-of-code-2022" },
    ],
    mediaAspect: "4 / 3",
    media: mediaIn("advent-of-code", [
      {
        file: "cramer.webp",
        alt: "Cramer's rule as geometry, from the 2024 Day 13 post: two gold parallelograms of equal area, built from the button vectors A and B and the prize C",
      },
      {
        file: "cramer-post.png",
        alt: "The opening of the Cramer's rule post: the claw machine puzzle's input, explained in prose and rewritten as a system of two equations",
      },
    ]),
    year: 2026,
  },
  {
    id: "cinematic-weather",
    kind: "professional",
    // TODO: add to the summary who used it and the parts I owned. Then fill in links.
    context: "Screenfeed · 2025–2026",
    title: "Cinematic Weather",
    summary:
      "A full-screen weather display for digital signage, where the sky behind the forecast matches the conditions: falling snow through pink clouds at dusk, lightning and rain at night. Over it sit the city, the current temperature, a written outlook, and the next five hours. The hardest parts were performance and asset optimization.",
    tech: ["Vue", "TypeScript", "GSAP", "SVG", "Canvas"],
    links: [],
    media: mediaIn("cinematic-weather", [
      {
        file: "dusk-snow.webm",
        poster: "dusk-snow.jpg",
        alt: "Minneapolis at 25° with snow falling through pink dusk clouds, and snow in every hour of the forecast",
      },
      {
        file: "night-storm.webm",
        poster: "night-storm.jpg",
        alt: "Kansas City at 64° on a stormy night: rain, dark clouds and the moon, with lightning forking down the right side",
      },
    ]),
  },
  {
    id: "screenfeed-intros",
    kind: "professional",
    // TODO: check the summary (it was written from the captures alone), and fill in links
    context: "Screenfeed",
    title: "Intro Icon Animations",
    summary:
      "Short animated intros that open each signage template: the template's icon animates inside a rounded frame before the live content appears, whether stock prices, flight times, traffic, weather maps, Power BI dashboards or TikTok feeds. I really enjoyed building these: each one was a small, self-contained piece of SVG animation.",
    tech: ["Vue", "TypeScript", "GSAP", "SVG", "Canvas"],
    links: [],
    // Each fit scales its icon frame to the Power BI one: 217px across in the 960px shots
    media: mediaIn("screenfeed-intros", [
      {
        file: "financial-graphics.webm",
        fit: { scale: 0.914, shift: [0.67, -0.67], fill: "#fff" },
        poster: "financial-graphics.jpg",
        alt: "A candlestick chart icon animating inside a rounded frame on white",
      },
      {
        file: "flight-status-board.webm",
        fit: { scale: 0.87, fill: "rgb(46 112 137)" },
        poster: "flight-status-board.jpg",
        alt: "A white airplane icon animates inside a rounded frame on a teal background, introducing a flight status board",
      },
      {
        file: "power-bi.webm",
        poster: "power-bi.jpg",
        alt: "A rounded frame on white that cycles through blue chart icons: bars, a line, a pie",
      },
      {
        file: "tiktok.webm",
        fit: { scale: 0.819, fill: "rgb(46 112 137)" },
        poster: "tiktok.jpg",
        alt: "A phone outline that shrinks into a rounded frame and trades places with the TikTok note logo, on a teal background",
      },
      {
        file: "weather-maps.webm",
        fit: { scale: 1.222 },
        poster: "weather-maps.jpg",
        alt: "A sun and cloud icon animates into a rounded frame, introducing a weather map",
      },
      {
        file: "traffic-maps.webm",
        fit: { scale: 1.2 },
        poster: "traffic-maps.jpg",
        alt: "A traffic cone icon building up inside a rounded frame on a teal background",
      },
    ]),
  },
  {
    id: "screenfeed-editor",
    kind: "professional",
    context: "Screenfeed · 2018–2026",
    title: "Signage Editor",
    summary:
      "A Canva-style editor for building digital signage: drag configurable widgets onto a canvas, then connect their text and values to live data from Google Sheets or uploaded CSVs. I designed and built the data connections and their UX, and solved the tricky cases of nested, recursive widgets. The code is proprietary, so there's no repo to share.",
    tech: ["Vue", "Pinia", "Recursive data structures", "UX design"],
    links: [
      ...(isPublished("nested-widgets") ? [{ label: "Read: Groups of Groups", href: "#/blog/nested-widgets" }] : []),
      { label: "More on my About page", href: "#/resume" },
    ],
    showWithoutMedia: true,
    mediaAspect: "16 / 10",
    media: mediaIn("screenfeed-editor", [
      {
        file: "canvas.webp",
        alt: "The editor canvas with widgets placed on a sign, and the widget panel beside it",
        pending: true,
      },
      {
        file: "data-connection.webp",
        alt: "Connecting a widget's text to a column in a Google Sheet",
        pending: true,
      },
    ]),
  },
  {
    id: "phyllotaxis",
    section: "forests",
    title: "Evolving the Golden Angle",
    summary:
      "A genetic algorithm where each plant's only gene is how far to turn between seeds, and plants that pack their seeds most evenly get to breed. The code never mentions φ, yet about three runs in four settle on 137.5°, the golden angle sunflowers use. The rest get stuck at 99.5°, another angle real plants occasionally use.",
    tech: ["TypeScript", "Genetic algorithms", "Canvas"],
    links: [{ label: "Try it", href: "#/phyllotaxis" }],
    mediaAspect: "16 / 9",
    // converge.mp4 (with its poster, converge.jpg) is a video of a whole run, kept in the same folder in case it's wanted again
    media: mediaIn("phyllotaxis", [
      {
        file: "golden-angle.webp",
        alt: "Three generations into a run: the best flower head has already found 137.18°, close to the golden angle, while the population of 50 heads is still a mix of sunflower spirals, pinwheels and stars",
      },
    ]),
    year: 2026,
  },
  {
    id: "field-and-forest",
    section: "forests",
    title: "Field and Forest",
    summary:
      "Part two of the golden-angle project: seven genes grow a branching tree, and trees that catch the most light for the least wood get to breed. The same population evolves twice. Alone in a field, the trees become low, wide shrubs. Side by side in a forest, they race each other upward on bare trunks until the race costs about everything the light is worth.",
    tech: ["TypeScript", "Genetic algorithms", "Canvas"],
    links: [
      { label: "Try it", href: "#/trees" },
      { label: "Part one", href: "#/phyllotaxis" },
    ],
    mediaAspect: "16 / 9",
    media: mediaIn("field-and-forest", [
      {
        file: "side-by-side.webp",
        alt: "A finished run: alone in a field, the best tree is a 14-meter shrub branching from the ground; in a forest, a row of 30-meter trees stands on bare trunks with their crowns touching, each with the faint cloud of its population behind it and its shadows on the ground",
      },
    ]),
    year: 2026,
  },
  {
    id: "villages",
    section: "villages",
    title: "Cellular Automaton Towns",
    summary:
      "Towns that grow from a cellular automaton. Every cell follows one simple rule and sees only its eight neighbors, yet together they build walls, streets and courtyards. Click to found a settlement, and switch rules to see different kinds of towns.",
    tech: ["WebGL", "GLSL", "Three.js", "Cellular automata"],
    links: [
      { label: "Read the post", href: "#/blog/cellular-automata" },
      { label: "Try it", href: "#/villages" },
    ],
    mediaAspect: "1 / 1",
    media: mediaIn("villages", [
      {
        file: "growth.mp4",
        poster: "growth.jpg",
        alt: "The Islands rule at work: scattered reefs of random cells pull together into smooth green islands with white surf, in a blue sea",
      },
      {
        file: "rule30.png",
        alt: "Rule 30, the simpler 1D case: one live cell at the top grows row by row into a chaotic triangle, each cell tinted by the neighborhood that made it",
      },
    ]),
    year: 2026,
  },
  {
    id: "bard",
    section: "tidepools",
    title: "Bard: Visualizing Shakespeare",
    summary:
      "Interactive D3 visualizations of Shakespeare's plays: who speaks when, scene by scene, and how the characters interact.",
    tech: ["Vue", "TypeScript", "D3.js"],
    links: [{ label: "Code", href: "https://github.com/zackstout/bard" }],
    mediaAspect: "16 / 10",
    media: mediaIn("bard", [
      {
        file: "hamlet.webp",
        alt: "Hamlet's page: a list of the plays down the side, and each character's lines charted as ridges across the five acts, so you can see who speaks when",
      },
      {
        file: "characters.webp",
        alt: "Two bar charts for Hamlet: how many lines each character speaks, led by Hamlet, and which pairs of characters talk to each other most, led by Hamlet and Horatio",
      },
    ]),
  },
  {
    id: "music-theory-guitar",
    section: "tidepools",
    title: "Music Theory for Guitar",
    summary:
      "A tool for visualizing music theory on the guitar neck and finding new chord voicings. Building it taught me most of the music theory I know.",
    tech: ["Vue", "TypeScript"],
    links: [{ label: "Code", href: "https://github.com/zackstout/Music-Theory-Guitar" }],
    // The fretboard is long and thin, so the tile takes the screenshot's own shape
    mediaAspect: "1600 / 567",
    media: mediaIn("music-theory-guitar", [
      {
        file: "chords.webp",
        alt: "Major 7th chosen from a row of chord types, with A as the root: its notes, A, C#, E and Ab, are lit up in color across the whole guitar neck",
      },
    ]),
  },
  {
    id: "learn-flags",
    section: "tidepools",
    title: "Flags of the World",
    summary:
      "A spaced-practice trainer for the flags of 250 countries and territories. You unlock flags a few at a time, quiz yourself on them to build a score for each one, and work your way across every region of the world.",
    tech: ["Vue", "TypeScript"],
    links: [{ label: "Code", href: "https://github.com/zackstout/learn-flags" }],
    mediaAspect: "16 / 10",
    media: mediaIn("learn-flags", [
      {
        file: "regions.webp",
        alt: "The top of the page: progress across all 250 flags and each region, then Eastern Asia's flags with each one's capital, languages, bordering countries and score",
      },
      {
        file: "quiz.webp",
        alt: "A review quiz asking which country Suriname's flag belongs to, with four nearby countries as the choices",
      },
    ]),
  },
  {
    id: "shaders",
    section: "depths",
    title: "Shader Backgrounds",
    summary:
      "The backgrounds on this site are GLSL fragment shaders rendered with Three.js. The home page is a single shader driven by scroll position, and its Reroll button reseeds the noise to make new scenery. They grew out of earlier experiments: an underwater scene, wood grain from noise, and particles tracing a Lorenz attractor.",
    tech: ["GLSL", "Three.js", "WebGL"],
    links: [
      { label: "Read: An Intro to Shaders", href: "#/blog/shaders" },
      {
        label: "This site's shaders",
        href: "https://github.com/zackstout/personal-webgl/tree/master/src/components/shaders",
      },
      { label: "Experiments", href: "https://github.com/zackstout/three-shaders" },
    ],
    mediaAspect: "16 / 9",
    media: mediaIn("shaders", [
      {
        file: "synthwave.webp",
        alt: "A synthwave scene: a striped yellow-to-pink sun setting behind cyan wireframe mountains, over a magenta grid running to the horizon",
      },
      {
        file: "disco.webp",
        alt: "A faceted mirror ball hanging over a glowing dance floor of pink, violet and blue tiles, with a red-blue split along the edges",
      },
      {
        file: "kaleidoscope.webp",
        alt: "A mirrored burst of cyan and blue rays from a central point, with fractal fringes along the edges of each band",
      },
      {
        file: "mandelbrot.webp",
        alt: "The Mandelbrot set drawn by a fragment shader, from the post An Intro to Shaders: the black set, its edge lit in blue and gold where nearby points escape",
      },
    ]),
  },
];

// Drafts and pending media show up in `npm run dev` but never in a production build,
// and neither does a card left with no screenshot or video to show, unless it opts in with showWithoutMedia
const visible = import.meta.env.DEV
  ? projects
  : projects
      .filter((p) => !p.draft)
      .map((p) => ({ ...p, media: p.media?.filter((m) => !m.pending) }))
      .filter((p) => p.showWithoutMedia || (p.media && p.media.length > 0));

const sectionOrder = storySections.map((s) => s.id);

const professional = visible.filter((p) => p.kind === "professional");
const personal = visible.filter((p) => p.kind !== "professional");

export type ProjectGroup = { title: string; projects: Project[] };

// Whether a project's card shows on this build: always in development; in production,
// once it's out of draft and has media to show. Links elsewhere on the site use this to stay in step.
export const isProjectShown = (id: string) => visible.some((p) => p.id === id);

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
