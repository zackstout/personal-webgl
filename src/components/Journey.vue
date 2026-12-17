<script setup lang="ts">
import { eventBus } from "../eventbus";
import { onBeforeUnmount, onMounted, ref } from "vue";
// @ts-ignore
import Background from "./Background.vue";
import gsap from "gsap";
import { storySections } from "../story";
import { journeySceneryShown } from "../journeySeed";
import { email, emailHref, linkedInUrl } from "../contact";
import { findPost } from "../posts";
import { isProjectShown } from "../projects";
import {
  FIREWORK_CENTER,
  fireworkReady,
  launchFirework,
  resetFirework,
  setFireworkEnd,
  setFireworkHover,
} from "../firework";

// @ts-ignore
import ScrollToPlugin from "../utils/ScrollToPlugin.js";

gsap.registerPlugin(ScrollToPlugin);

const mainContent = ref(null);

const scrollWrapper = ref(null);

const progress = ref(0);

// TODO: Pass into Background shader
function scrollListen(ev: Event) {
  // @ts-ignore
  const mainHeight = mainContent.value?.getBoundingClientRect().height;
  progress.value = (ev.target as any)?.scrollTop / mainHeight;
  updateActiveSection();
  updateFireworkEnd();
}

// 0 when the last section reaches the middle of the screen, 1 at the bottom of the page.
// Measured from the page itself, so the lights gather at the bottom on every screen size.
function updateFireworkEnd() {
  const wrapper = scrollWrapper.value as HTMLElement | null;
  const last = document.getElementById(sections[sections.length - 1].id);
  if (!wrapper || !last) return;
  const lastTop = last.getBoundingClientRect().top - wrapper.getBoundingClientRect().top + wrapper.scrollTop;
  const start = lastTop - wrapper.clientHeight / 2;
  const end = wrapper.scrollHeight - wrapper.clientHeight;
  const t = (wrapper.scrollTop - start) / Math.max(end - start, 1);
  setFireworkEnd(Math.min(Math.max(t, 0), 1));
}

// Wheel over the firework button would otherwise stop scrolling the page
function forwardWheel(ev: WheelEvent) {
  (scrollWrapper.value as HTMLElement | null)?.scrollBy({ top: ev.deltaY });
}

const fireworkStyle = {
  left: `${FIREWORK_CENTER.x * 100}%`,
  top: `${(1 - FIREWORK_CENTER.y) * 100}%`,
};
// Placeholder text for unanswered questions shows in `npm run dev` only

// Links from the story to the work behind it, each shown once its page is published
const showCramer = !!findPost("cramer");
const showPhyllotaxis = isProjectShown("phyllotaxis");
const showTrees = isProjectShown("field-and-forest");
const showVillages = isProjectShown("villages");

const myName = "Zack Stout".toUpperCase().split("");

const sections = storySections;

const activeSection = ref<string>(sections[0].id);

// Active section is the last one whose top has passed the middle of the viewport
function updateActiveSection() {
  const wrapper = scrollWrapper.value as HTMLElement | null;
  if (!wrapper) return;
  const threshold = wrapper.getBoundingClientRect().top + wrapper.clientHeight / 2;
  let current: string = sections[0].id;
  for (const { id } of sections) {
    const el = document.getElementById(id);
    if (el && el.getBoundingClientRect().top <= threshold) current = id;
  }
  if (current !== activeSection.value) rememberSection(current);
  activeSection.value = current;
  journeySceneryShown.value = current !== sections[0].id;
}

// Keep the current section in this history entry's hash, so Back from a linked page
// lands on it again. replaceState adds no entry and fires no hashchange.
function rememberSection(id: string) {
  // A scroll event can still arrive just after a link has switched to another page
  if (location.hash.startsWith("#/")) return;
  history.replaceState(history.state, "", `#${id}`);
}

// Jump straight to the section named in the hash, e.g. when coming Back to "#forests"
function restoreSection() {
  const id = location.hash.slice(1);
  if (!sections.some((s) => s.id === id)) return;
  gsap.set(scrollWrapper.value, { scrollTo: `#${id}` });
}

function clickIcon(id: string) {
  return gsap.to(scrollWrapper.value, { scrollTo: `#${id}`, overwrite: true });
}

// The section after this one, for its "Next" button
function nextSection(id: string) {
  return sections[sections.findIndex((s) => s.id === id) + 1];
}

// Section a keyboard jump is heading to, so quick repeated presses keep going
// instead of waiting for the active section to catch up mid-scroll
let pendingIndex: number | null = null;

function jumpSection(step: 1 | -1) {
  const from = pendingIndex ?? sections.findIndex((s) => s.id === activeSection.value);
  const to = from + step;
  if (to < 0 || to >= sections.length) return;
  pendingIndex = to;
  clickIcon(sections[to].id).eventCallback("onComplete", () => {
    pendingIndex = null;
  });
}

// Arrow keys and Page Up/Down jump a whole section
function onKeydown(ev: KeyboardEvent) {
  if (ev.altKey || ev.ctrlKey || ev.metaKey || ev.shiftKey) return;
  const step = ({ ArrowDown: 1, PageDown: 1, ArrowUp: -1, PageUp: -1 } as const)[ev.key as string];
  if (!step) return;
  ev.preventDefault();
  jumpSection(step);
}

onMounted(() => {
  restoreSection();
  // Again once layout has settled, in case anything above the section changed height
  requestAnimationFrame(restoreSection);
  updateActiveSection();
  updateFireworkEnd();
  eventBus.on("scrollTop", () => {
    clickIcon("start");
  });
  window.addEventListener("keydown", onKeydown);
});

onBeforeUnmount(() => {
  window.removeEventListener("keydown", onKeydown);
  resetFirework();
  journeySceneryShown.value = false;
});
</script>

<template>
  <Background :progress="progress"> </Background>

  <!-- Left sidebar: one dot per section -->
  <nav
    class="fixed left-0 top-0 h-full z-20 sidebar flex items-center justify-center pointer-events-none"
    aria-label="Sections"
  >
    <!-- Only the dots take pointer events, so wheel/touch over the sidebar still scrolls the page -->
    <div class="relative flex flex-col items-center space-y-3 pointer-events-auto">
      <div class="absolute top-3 bottom-3 left-1/2 -translate-x-1/2 w-px bg-white/25"></div>
      <button
        v-for="section in sections"
        :key="section.id"
        class="dot-button group"
        :title="section.label"
        :aria-label="section.label"
        :aria-current="section.id === activeSection ? 'true' : undefined"
        @click="clickIcon(section.id)"
      >
        <span class="dot" :class="{ 'dot-active': section.id === activeSection }"></span>
      </button>
    </div>
  </nav>

  <!-- Over the gathered lights at the bottom of the page; the lights themselves are drawn by the shader -->
  <button
    v-if="fireworkReady"
    class="firework-button"
    :style="fireworkStyle"
    aria-label="Set off a firework"
    @click="launchFirework"
    @mouseenter="setFireworkHover(true)"
    @mouseleave="setFireworkHover(false)"
    @focus="setFireworkHover(true)"
    @blur="setFireworkHover(false)"
    @wheel.passive="forwardWheel"
  ></button>

  <div
    class="w-full overflow-scroll absolute inset-0 z-10 fade-under-header"
    ref="scrollWrapper"
    @scroll="scrollListen"
  >
    <!-- Main content: -->
    <div
      class="flex relative items-start justify-start flex-col w-1/2 content-container pb-[50vh]"
      ref="mainContent"
    >
      <!-- Intro section (put top padding here so we can jump here via link): -->
      <div id="start" class="section">
        <p class="text-5xl max-[500px]:text-4xl font-bold uppercase">
          {{ myName.join("") }}
        </p>
        <p class="text-2xl opacity-90 leading-tight">Creative front-end developer</p>
        <p class="text-lg opacity-90 leading-snug">
          8 years building digital signage software at Screenfeed, most recently
          as a senior developer. Looking for my next role.
        </p>
        <div class="headline-links flex flex-wrap gap-x-5 gap-y-1">
          <a :href="emailHref">{{ email }}</a>
          <a href="#/projects">See my work →</a>
          <a :href="linkedInUrl" target="_blank" rel="noopener">LinkedIn</a>
        </div>
        <div class="section-body">
          <p>
            I like work where careful logic meets visual craft: interfaces that
            are clear to use, and animation and graphics that make them feel
            alive.
          </p>
          <button class="start-button" @click="clickIcon('stars')">
            Start the journey ↓
          </button>
        </div>
      </div>

      <!-- First section: -->
      <div id="stars" class="section">
        <p class="text-5xl max-[500px]:text-4xl font-bold uppercase">the stars</p>
        <p class="text-2xl font-normal">Beginnings</p>
        <div class="section-body">
          <p>
            ✨ I studied mathematics and philosophy, and for me both began with
            the night sky. It invites wonder, but it also invites analysis: we
            can chart orbits, gorgeous conic sections, with precision.
          </p>
          <p>
            The first time I wrote code that sent a circle along a perfect
            parabola, I was hooked. That math still drives my animation work,
            like
            <a class="p-link" href="#/blog/moon">drawing the phases of the moon →</a>
          </p>
          <button class="next-button" @click="clickIcon(nextSection('stars').id)">
            Next: {{ nextSection('stars').label }} ↓
          </button>
        </div>
      </div>

      <!-- Second section: -->
      <div id="mountains" class="section">
        <p class="text-5xl max-[500px]:text-4xl font-bold uppercase">Mountains</p>
        <p class="text-2xl">A rocky ascent</p>
        <div class="section-body">
          <p>
            ⛰️ Learning to code was a climb: a bootcamp, then teaching at one,
            then eight years on the job at Screenfeed. Every new vista opens
            paths you couldn't see from below.
          </p>
          <p>
            I'm still climbing. Lately that means WebGL shaders (like this
            site's backgrounds) and
            <a class="p-link" href="https://github.com/zackstout/advent-of-code-2026"
              target="_blank" rel="noopener">Advent of Code every December</a><template v-if="showCramer">.
              One favorite:
              <a class="p-link" href="#/blog/cramer">claw machines and Cramer's rule →</a></template><template
              v-else> →</template>
          </p>
          <button class="next-button" @click="clickIcon(nextSection('mountains').id)">
            Next: {{ nextSection('mountains').label }} ↓
          </button>
        </div>
      </div>

      <!-- Third section: -->
      <div id="forests" class="section">
        <p class="text-5xl max-[500px]:text-4xl font-bold uppercase">Forests</p>
        <p class="text-2xl">Growth, and finding patterns</p>
        <div class="section-body">
          <p>
            🌳 A forest is a system: every part is connected, and growth in one
            place changes what's around it.
          </p>
          <p v-if="showPhyllotaxis">
            Some patterns are hiding in plain sight. A sunflower turns about
            137.5° between one seed and the next: the golden angle. Give a
            population of plants that turn as their only gene, let the ones that
            pack their seeds best breed, and they
            <a class="p-link" href="#/phyllotaxis">find it on their own →</a>
          </p>
          <p v-if="showTrees">
            Give them a few more genes and they grow into trees, and then their
            neighbors start to matter. Alone in a field, they evolve into low,
            wide shrubs. Side by side in a forest, they
            <a class="p-link" href="#/trees">race each other toward the light →</a>
          </p>
          <button class="next-button" @click="clickIcon(nextSection('forests').id)">
            Next: {{ nextSection('forests').label }} ↓
          </button>
        </div>
      </div>

      <!-- Fourth section: -->
      <div id="villages" class="section relative">
        <p class="text-5xl max-[500px]:text-4xl font-bold uppercase">Villages</p>
        <p class="text-2xl">The need for community</p>
        <div class="section-body">
          <p>
            🏛️ No one accomplishes anything alone. I am so grateful for my
            fiancé Malika, our dog Apollo, our friends and family.
          </p>
          <p>
            At work, my best results have come from working closely with others:
            shaping data structures with back-end developers, turning designs
            into working products, and, as a bootcamp TA, helping new developers
            get unstuck.
          </p>
          <p v-if="showVillages">
            Good structure comes from local cooperation, not a master plan. In a
            cellular automaton, every cell follows one simple rule and sees only
            its neighbors, yet together they
            <a class="p-link" href="#/villages">build towns and islands →</a>
          </p>
          <button class="next-button" @click="clickIcon(nextSection('villages').id)">
            Next: {{ nextSection('villages').label }} ↓
          </button>
        </div>
      </div>

      <!-- Fifth section: -->
      <div id="tidepools" class="section">
        <p class="text-5xl max-[500px]:text-4xl font-bold uppercase">Tide Pools</p>
        <p class="text-2xl">Microcosms, tiny worlds</p>
        <div class="section-body">
          <p>
            🔍 I love getting lost in small worlds until I understand them well
            enough to build something:
            <a class="p-link" href="https://github.com/zackstout/Music-Theory-Guitar">music theory</a>,
            <a class="p-link" href="https://github.com/zackstout/bard">Shakespeare</a>,
            <a class="p-link" href="https://github.com/zackstout/learn-flags">flags of the world</a>,
            <a class="p-link" href="https://github.com/zackstout/three-shaders">shaders</a>,
            <a class="p-link" href="https://github.com/zackstout/advent-of-code-2026">algorithm puzzles</a>.
            Also Greek tragedy, checkmating patterns, tilings of the plane,
            seabirds, gardening and <i>Sonnets to Orpheus</i>.
          </p>
          <button class="next-button" @click="clickIcon(nextSection('tidepools').id)">
            Next: {{ nextSection('tidepools').label }} ↓
          </button>
        </div>
      </div>

      <!-- Sixth section: -->
      <div id="depths" class="section mb-64">
        <p class="text-5xl max-[500px]:text-4xl font-bold uppercase">The Depths</p>
        <p class="text-2xl">Diving below</p>
        <div class="section-body">
          <p>
            🤿 One of my greatest joys has been learning to scuba dive.
            Underwater, I have learned to truly relax and perceive my
            surroundings.
          </p>
          <p>
            I'm looking for my next role in front-end or creative web
            development. If that sounds like a fit, let's talk:
            <a class="p-link" :href="emailHref">{{ email }}</a> ·
            <a class="p-link" :href="linkedInUrl" target="_blank" rel="noopener">LinkedIn</a>
          </p>
        </div>
      </div>
      <div
        class="absolute bottom-16 rounded-md border border-white px-3 py-1 opacity-80 hover:opacity-100 cursor-pointer"
        @click="clickIcon('start')"
      >
        Return to Top
      </div>
    </div>
  </div>
  <!-- // Use 900 here instead of 400 to increase contrast with water background: -->
</template>

<style scoped lang="postcss">
.dot-button {
  @apply relative w-6 h-6 flex items-center justify-center cursor-pointer;
}

.dot {
  @apply w-2 h-2 rounded-full bg-white/60 transition-all duration-300 group-hover:bg-white group-hover:scale-125;
}

.dot-active {
  @apply w-3 h-3 bg-white shadow-[0_0_8px_rgba(255,255,255,0.8)];
}

.section {
  @apply flex flex-col space-y-3 py-[27vh];
}

.section-body {
  @apply flex flex-col space-y-3 leading-tight;
}

.firework-button {
  @apply fixed z-20 w-36 h-36 -translate-x-1/2 -translate-y-1/2 rounded-full cursor-pointer;
}

.firework-button:focus {
  outline: none;
}

.firework-button:focus-visible {
  @apply outline outline-1 outline-white/40;
}

.start-button,
.next-button {
  @apply self-start rounded-md border border-white px-3 py-1 opacity-80 hover:opacity-100 cursor-pointer;
}

.headline-links a {
  @apply underline;
  color: var(--link-color);
}

.todo {
  @apply font-bold;
  color: orange;
}

.p-link {
  @apply underline;
  color: var(--link-color);
}

.content-container {
  @apply ml-40;
}

.sidebar {
  @apply w-24;
}

@media (max-width: 500px) {
  /* Full-width column on phones, so every paragraph fits without truncating */
  .content-container {
    @apply w-auto ml-14 mr-6;
  }

  .sidebar {
    @apply w-12;
  }

  .section:first-child {
    @apply pt-32;
  }
}
</style>
