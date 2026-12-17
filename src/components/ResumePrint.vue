<script setup lang="ts">
// A plain, printable résumé at #/resume/print. `npm run resume:pdf` prints it to public/resume.pdf.
// The content comes from src/resume.ts, which the About page also uses.
import { onMounted, onUnmounted } from "vue";
import { email, emailHref, linkedInUrl, gitHubUrl } from "../contact";
import { name, headline, location, website, websiteUrl, summary, skills, experience, education } from "../resume";

// Drop the scheme and "www." for display
const shortUrl = (url: string) => url.replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, "");

const contacts = [
  { label: email, href: emailHref },
  { label: website, href: websiteUrl },
  { label: shortUrl(linkedInUrl), href: linkedInUrl },
  { label: shortUrl(gitHubUrl), href: gitHubUrl },
];

// The site locks html/body to the viewport (overflow: hidden) for its scrolling views.
// This class lets this page flow normally, and print across pages.
const FONT_ID = "resume-print-font";
onMounted(() => {
  document.documentElement.classList.add("resume-print");
  // Body text font, loaded only for this page
  if (!document.getElementById(FONT_ID)) {
    const link = document.createElement("link");
    link.id = FONT_ID;
    link.rel = "stylesheet";
    link.href = "https://fonts.googleapis.com/css2?family=IBM+Plex+Sans:ital,wght@0,400;0,600;1,400&display=swap";
    document.head.appendChild(link);
  }
});
onUnmounted(() => document.documentElement.classList.remove("resume-print"));
</script>

<template>
  <div class="sheet">
    <header>
      <h1>{{ name }}</h1>
      <div class="headline">{{ headline }} · {{ location }}</div>
      <div class="contacts">
        <a v-for="c in contacts" :key="c.href" :href="c.href">{{ c.label }}</a>
      </div>
    </header>

    <section>
      <p>{{ summary }}</p>
    </section>

    <section>
      <h2>Skills</h2>
      <div v-for="group in skills" :key="group.label" class="skill-row">
        <div class="skill-label">{{ group.label }}</div>
        <div>{{ group.items.join(", ") }}</div>
      </div>
    </section>

    <section>
      <h2>Experience</h2>
      <div v-for="job in experience" :key="job.org + job.title" class="entry">
        <div class="entry-head">
          <div><b>{{ job.title }}</b> · {{ job.org }}, {{ job.place }}</div>
          <div class="dates">{{ job.dates }}</div>
        </div>
        <div v-if="job.note" class="note">{{ job.note }}</div>
        <ul>
          <li v-for="bullet in job.bullets" :key="bullet">{{ bullet }}</li>
        </ul>
      </div>
    </section>

    <section>
      <h2>Education</h2>
      <div v-for="school in education" :key="school.org" class="entry-head school">
        <div><b>{{ school.degree }}</b> · {{ school.org }}, {{ school.place }}</div>
        <div class="dates">{{ school.dates }}</div>
      </div>
    </section>
  </div>
</template>

<style lang="postcss">
/* Unscoped, but only active while this view is mounted */
html.resume-print,
html.resume-print body,
html.resume-print #app {
  height: auto;
  overflow: visible;
  background: white;
}

@page {
  size: letter;
  margin: 0.55in 0.6in;
}
</style>

<style scoped lang="postcss">
.sheet {
  --ink: rgb(25, 25, 25);
  --muted: rgb(95, 95, 95);
  --accent: rgb(29, 78, 216);

  max-width: 8.5in;
  margin: 0 auto;
  padding: 0.55in 0.6in;
  background: white;
  color: var(--ink);
  font-family: "IBM Plex Sans", system-ui, sans-serif;
  font-size: 10pt;
  line-height: 1.4;
}

@media print {
  .sheet {
    padding: 0;
    max-width: none;
  }
}

h1,
h2,
.headline,
.contacts,
.dates {
  font-family: "IBM Plex Mono", monospace;
}

h1 {
  font-size: 22pt;
  font-weight: 600;
  letter-spacing: 0.02em;
  line-height: 1.1;
}

.headline {
  margin-top: 0.2em;
  font-size: 10.5pt;
  color: var(--muted);
}

.contacts {
  display: flex;
  flex-wrap: wrap;
  gap: 0.25em 1.4em;
  margin-top: 0.5em;
  font-size: 9pt;
}

a {
  color: var(--accent);
  text-decoration: none;
}

section {
  margin-top: 1.1em;
}

h2 {
  font-size: 10pt;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.08em;
  padding-bottom: 0.2em;
  margin-bottom: 0.55em;
  border-bottom: 1px solid rgb(200, 200, 200);
}

.skill-row {
  display: flex;
  margin-bottom: 0.15em;
}

.skill-label {
  width: 1.45in;
  flex-shrink: 0;
  font-weight: 600;
}

.entry + .entry {
  margin-top: 0.8em;
}

.entry-head {
  display: flex;
  justify-content: space-between;
  gap: 1em;
}

.entry,
.entry-head {
  break-inside: avoid;
}

.school + .school {
  margin-top: 0.3em;
}

.dates {
  flex-shrink: 0;
  font-size: 9pt;
  color: var(--muted);
}

.note {
  font-style: italic;
  color: var(--muted);
}

ul {
  margin-top: 0.35em;
  padding-left: 1.2em;
  list-style: disc;
}

li + li {
  margin-top: 0.2em;
}

b {
  font-weight: 600;
}
</style>
