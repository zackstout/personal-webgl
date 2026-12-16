<script setup lang="ts">
import { eventBus } from "../eventbus";
import { onMounted, ref } from "vue";
// @ts-ignore
import ThemeBackground from "./ThemeBackground.vue";
import { email, emailHref, linkedInUrl, gitHubUrl } from "../contact";

const progress = ref(0);
const mainContent = ref(null);

function scrollListen(ev: Event) {
  // @ts-ignore
  const mainHeight = mainContent.value?.getBoundingClientRect().height;
  progress.value = (ev.target as any)?.scrollTop / mainHeight;
}

const isMobile = window.innerWidth < 500;

// Placeholder text for unanswered questions shows in `npm run dev` only
const isDev = import.meta.env.DEV;

// Strongest first within each group
const skills = [
  { label: "Languages", items: ["TypeScript", "JavaScript", "HTML", "CSS / Sass", "Python"] },
  { label: "Front end", items: ["Vue 3", "Pinia", "Vue Router", "React", "Tailwind CSS", "Responsive design"] },
  { label: "Graphics & motion", items: ["WebGL", "Three.js", "GLSL shaders", "GSAP", "SVG", "HTML Canvas", "D3.js"] },
  { label: "Back end", items: ["Node", "Express", "REST APIs"] },
  { label: "Problem solving", items: ["Data structures & algorithms", "Algorithm puzzles (Advent of Code)", "Mathematics (geometry, linear algebra)"] },
  { label: "Tools & practice", items: ["Git & GitHub", "Vite", "Webpack", "Vitest", "Jest", "Performance optimization"] },
];

const screenfeedBullets = [
  "Built a Canva-style editor that lets customers design their own digital signage: a canvas of drag-and-drop widgets, each configurable in many ways.",
  "Designed and built the editor's data connections, so widget text and values update live from sources like Google Sheets and uploaded CSVs. This included the UX for attaching a data source to any element on the canvas.",
  "Built the editor's recursive, nested widgets: groups inside groups, each passing data and layout down to what's inside it.",
  "Implemented designs for digital signage products, working with back-end developers to shape the data structures behind them.",
  "Kept products responsive across screen sizes and fast on low-powered signage playback devices.",
  "Built shared solutions used across products, such as data refreshing, and migrated state management from Vuex to Pinia.",
  "Created detailed SVG and Canvas animations with GSAP.",
  // Placeholders for unanswered questions, shown in `npm run dev` only
  ...(isDev
    ? [
        "[TODO: nested widgets bullet: what made them hard, and how did you solve it?]",
        "[TODO: a scale or outcome: customers, screens, team size, or a measurable result]",
      ]
    : []),
];

</script>

<template>
  <div class="w-full h-full relative">
    <ThemeBackground :progress="progress" page="about" />

    <div ref="mainContent"
      class="w-full h-full flex flex-col justify-start items-start top-padding pb-24 overflow-scroll absolute inset-0 z-[5] main fade-under-header"
      @scroll="scrollListen">
      <div class="text-4xl uppercase font-bold">about</div>

      <div class="flex flex-col mt-8 space-y-8">
        <hr />



        <div class="px-2 space-y-4">

          <!-- <div class="text-3xl uppercase font-bold">bio</div> -->


          <p>
            I'm a front-end developer with eight years at Screenfeed, most recently as a senior developer, building
            Vue and TypeScript apps for digital signage. I'm at my best where product UI meets graphics and motion.
          </p>

          <p>
            I love exploring where math, art and nature meet: crafting animations, simulating natural processes
            and making art with code.
          </p>

          <p>
            I live in Minneapolis with my fiancé and our wonderful dog, Apollo, and I enjoy playing guitar, carving
            linoleum block prints, photographing insects and plants, and scuba diving.
          </p>
        </div>

        <hr />

        <div class="p-2 space-y-8">
          <!-- <div class="text-3xl uppercase font-bold">curriculum vitae</div> -->

          <div class="space-y-2">
            <div class="text-lg uppercase font-bold">skills</div>


            <div class="space-y-4">
              <div v-for="group in skills" :key="group.label" class="flex max-[500px]:flex-col max-[500px]:space-y-1">
                <div class="w-44 shrink-0 font-bold">{{ group.label }}</div>
                <div>{{ group.items.join(", ") }}</div>
              </div>
            </div>
          </div>

          <div class="space-y-2">

            <div class="text-lg uppercase font-bold">work experience</div>

            <div class="space-y-4">
              <div>
                <div class="flex justify-between">
                  <div>
                    <div><b>Senior Developer</b> - Screenfeed, Minneapolis, MN</div>
                    <div class="italic opacity-80">
                      Promoted from Front End Developer<span v-if="isDev" class="todo"> [TODO: in what year?]</span>
                    </div>
                  </div>

                  <div class="italic shrink-0 pl-4">Oct 2018 - Nov 2026</div>
                </div>

                <ul>
                  <li v-for="bullet in screenfeedBullets" :key="bullet" :class="{ todo: bullet.startsWith('[TODO') }">{{ bullet }}</li>
                </ul>
              </div>

              <div>
                <div class="flex justify-between">
                  <div>
                    <div><b>Web Dev Bootcamp Teaching Assistant</b> - University of Minnesota, Minneapolis, MN</div>
                  </div>

                  <div class="italic shrink-0 pl-4">Feb 2018 - Oct 2018</div>
                </div>

                <ul>
                  <li>
                    Helped bootcamp students debug full-stack JavaScript projects.<span v-if="isDev" class="todo"> [TODO:
                      what else? e.g. review sessions, lectures, grading]</span>
                  </li>
                </ul>
              </div>
            </div>

          </div>
          <div class="space-y-2">

            <div class="text-lg uppercase font-bold">education</div>

            <div class="space-y-4">
              <div class="flex justify-between">
                <div>
                  <div><b>Web Development Bootcamp</b> - Prime Digital Academy, Minneapolis, MN</div>
                </div>

                <div class="italic shrink-0 pl-4">Aug 2017 - Jan 2018</div>
              </div>

              <div class="flex justify-between">
                <div>
                  <div><b>BA Mathematics and Philosophy</b> - Reed College, Portland, OR</div>
                </div>

                <div class="italic shrink-0 pl-4">Sep 2012 - Jan 2015</div>
              </div>

              <div class="flex justify-between">
                <div>
                  <div><b>Undergraduate Work (Liberal Arts)</b> - Deep Springs College, Deep Springs, CA</div>
                </div>

                <div class="italic shrink-0 pl-4">Sep 2010 - Jun 2012</div>
              </div>

              <!-- <div class="flex justify-between">
                <div>
                  <div><b>Undergraduate Work (Math)</b> - University of Minnesota, Minneapolis, MN</div>
                </div>

                <div class="italic shrink-0 pl-4">Sep 2003 - May 2010</div>
              </div> -->
            </div>
          </div>
        </div>


        <hr />

        <div class="p-2 space-y-4">

          <p>
            I'm looking for my next full-time role in front-end or creative web
            development, and I'm also open to freelance projects. I'd love to hear from you.
          </p>

          <p>
            I'm based in Minneapolis<span v-if="isDev" class="todo"> [TODO: and open to remote, hybrid or on-site?]</span>.
          </p>

          <p>
            You can email me at <a :href="emailHref">{{ email }}</a>.
          </p>

          <p v-if="isDev" class="todo">[TODO: link a downloadable résumé (PDF) here]</p>

          <p>
            Here I am on
            <a :href="linkedInUrl">LinkedIn</a> and <a :href="gitHubUrl">GitHub</a>.
          </p>
        </div>
      </div>
    </div>
  </div>

  <!-- I want h4 (job title) to be 2xl, from xl.. but then it competes too much with
  h1, "experience"....which was 3xl. just bump to 4xl? -->
</template>

<style scoped lang="postcss">
.todo {
  @apply font-bold;
  color: orange;
}

h1 {
  @apply font-normal text-4xl uppercase;
}

h2 {
  @apply font-normal text-xl;
}

h3 {
  @apply italic pl-0;
}

h4 {
  @apply pl-0 uppercase italic text-2xl;
}

a {
  @apply underline;
  color: var(--link-color);
}

li {
  @apply list-disc pl-2 ml-12 my-2;
}

ul {
  @apply my-3;
}

.main {
  @apply px-40;
  color: var(--text-main);
}

.inner-list {
  @apply pl-12;
}

.content-container {
  @apply flex flex-col space-y-6 pl-8;
}

@media (max-width: 500px) {
  .main {
    @apply px-8;
  }

  li {
    @apply ml-8 pl-0;
  }

  .inner-list {
    @apply pl-6;
  }

  .content-container {
    @apply pl-0;
  }
}
</style>
