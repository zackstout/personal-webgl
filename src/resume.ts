// Résumé content, shared by the About page (Resume.vue) and the printable
// résumé (ResumePrint.vue, which `npm run resume:pdf` turns into public/resume.pdf).
// After editing, re-run `npm run resume:pdf` so the PDF matches.

export interface SkillGroup {
  label: string;
  items: string[];
}

export interface Job {
  title: string;
  org: string;
  place: string;
  dates: string;
  note?: string;
  bullets: string[];
}

export interface School {
  degree: string;
  org: string;
  place: string;
  dates: string;
}

export const name = "Zack Stout";
export const headline = "Front-End Developer";
export const location = "Minneapolis, MN";
export const website = "www.zackstout.com";
export const websiteUrl = "https://www.zackstout.com";

export const summary =
  "I'm a front-end developer with eight years at Screenfeed, most recently as a senior developer, building " +
  "Vue and TypeScript apps for digital signage. I'm at my best where product UI meets graphics and motion.";

// Strongest first within each group
export const skills: SkillGroup[] = [
  { label: "Languages", items: ["TypeScript", "JavaScript", "HTML", "CSS / Sass", "Python"] },
  { label: "Front end", items: ["Vue 3", "Pinia", "Vue Router", "React", "Tailwind CSS", "Responsive design"] },
  { label: "Graphics & motion", items: ["WebGL", "Three.js", "GLSL shaders", "GSAP", "SVG", "HTML Canvas", "D3.js"] },
  { label: "Back end", items: ["Node", "Express", "REST APIs"] },
  { label: "Problem solving", items: ["Data structures & algorithms", "Algorithm puzzles (Advent of Code)", "Mathematics (geometry, linear algebra)"] },
  { label: "Tools & practice", items: ["Git & GitHub", "Vite", "Webpack", "Vitest", "Jest", "Performance optimization"] },
];

export const experience: Job[] = [
  {
    title: "Senior Developer",
    org: "Screenfeed",
    place: "Minneapolis, MN",
    dates: "Oct 2018 - Nov 2026",
    note: "Promoted from Front End Developer in 2025",
    bullets: [
      "Built a Canva-style editor that lets customers design their own digital signage: a canvas of drag-and-drop widgets, each configurable in many ways.",
      "Designed and built the editor's data connections, so widget text and values update live from sources like Google Sheets and uploaded CSVs. This included the UX for attaching a data source to any element on the canvas.",
      "Built the editor's recursive, nested widgets: groups inside groups, each passing data and layout down to what's inside it.",
      "Implemented designs for digital signage products, working with back-end developers to shape the data structures behind them.",
      "Kept products responsive across screen sizes and fast on low-powered signage playback devices.",
      "Built shared solutions used across products, such as data refreshing, and migrated state management from Vuex to Pinia.",
      "Created detailed SVG and Canvas animations with GSAP.",
    ],
  },
  {
    title: "Web Dev Bootcamp Teaching Assistant",
    org: "University of Minnesota",
    place: "Minneapolis, MN",
    dates: "Feb 2018 - Oct 2018",
    bullets: [
      "Helped bootcamp students debug full-stack JavaScript projects, led review sessions and graded assignments.",
    ],
  },
];

export const education: School[] = [
  { degree: "Web Development Bootcamp", org: "Prime Digital Academy", place: "Minneapolis, MN", dates: "Aug 2017 - Jan 2018" },
  { degree: "BA Mathematics and Philosophy", org: "Reed College", place: "Portland, OR", dates: "Sep 2012 - Jan 2015" },
  { degree: "Undergraduate Work (Liberal Arts)", org: "Deep Springs College", place: "Deep Springs, CA", dates: "Sep 2010 - Jun 2012" },
];

// Served from public/, so it sits at the site root
export const pdfPath = "resume.pdf";
export const pdfFilename = "Zack-Stout-Resume.pdf";
