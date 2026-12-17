<script setup lang="ts">
import { eventBus } from "../eventbus";
import { onMounted, ref } from "vue";
// @ts-ignore
import ThemeBackground from "./ThemeBackground.vue";
import { email, emailHref, linkedInUrl, gitHubUrl } from "../contact";
import { summary, skills, experience, education, pdfPath, pdfFilename } from "../resume";

const progress = ref(0);
const mainContent = ref(null);

function scrollListen(ev: Event) {
  // @ts-ignore
  const mainHeight = mainContent.value?.getBoundingClientRect().height;
  progress.value = (ev.target as any)?.scrollTop / mainHeight;
}

const isMobile = window.innerWidth < 500;

const isDev = import.meta.env.DEV;

// Placeholders for unanswered questions, shown in `npm run dev` only, by job org
const devTodos: Record<string, string[]> = isDev
  ? {
      Screenfeed: [
        "[TODO: nested widgets bullet: what made them hard, and how did you solve it?]",
        "[TODO: a scale or outcome: customers, screens, team size, or a measurable result]",
      ],
    }
  : {};

const jobs = experience.map((job) => ({ ...job, bullets: [...job.bullets, ...(devTodos[job.org] ?? [])] }));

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


          <p>{{ summary }}</p>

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
              <div v-for="job in jobs" :key="job.org + job.title">
                <div class="flex justify-between">
                  <div>
                    <div><b>{{ job.title }}</b> - {{ job.org }}, {{ job.place }}</div>
                    <div v-if="job.note" class="italic opacity-80">{{ job.note }}</div>
                  </div>

                  <div class="italic shrink-0 pl-4">{{ job.dates }}</div>
                </div>

                <ul>
                  <li v-for="bullet in job.bullets" :key="bullet" :class="{ todo: bullet.startsWith('[TODO') }">{{ bullet }}</li>
                </ul>
              </div>
            </div>

          </div>
          <div class="space-y-2">

            <div class="text-lg uppercase font-bold">education</div>

            <div class="space-y-4">
              <div v-for="school in education" :key="school.org" class="flex justify-between">
                <div>
                  <div><b>{{ school.degree }}</b> - {{ school.org }}, {{ school.place }}</div>
                </div>

                <div class="italic shrink-0 pl-4">{{ school.dates }}</div>
              </div>

              <!-- Dropped from the résumé: Undergraduate Work (Math), University of Minnesota, Sep 2003 - May 2010 -->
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
            I'm based in Minneapolis and open to remote, hybrid or on-site work.
          </p>

          <p>
            You can email me at <a :href="emailHref">{{ email }}</a>.
          </p>

          <p>
            You can also <a :href="pdfPath" :download="pdfFilename">download my résumé (PDF)</a>.
          </p>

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
