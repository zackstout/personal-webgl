<script setup lang="ts">
import { eventBus } from "../eventbus";
import { onMounted, ref } from "vue";
// @ts-ignore
import Background from "./Background.vue";
import gsap from "gsap";
import { storySections } from "../story";
import { email, emailHref, linkedInUrl } from "../contact";

// TODO: "make "scroll on to ..." a button to go next"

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
}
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
  activeSection.value = current;
}

function clickIcon(id: string) {
  gsap.to(scrollWrapper.value, { scrollTo: `#${id}` });
}

onMounted(() => {
  updateActiveSection();
  eventBus.on("scrollTop", () => {
    clickIcon("start");
  });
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
          <!-- <span v-for="c in myName" :key="c">{{ c }}</span> -->
          {{ myName.join("") }}
        </p>
        <p class="text-2xl opacity-90 leading-tight">Creative front-end developer</p>
        <p class="text-lg opacity-90 leading-snug">
          8 years building digital signage software at Screenfeed.
          Looking for my next role.
        </p>
        <div class="headline-links flex flex-wrap gap-x-5 gap-y-1">
          <a :href="emailHref">{{ email }}</a>
          <a href="#/projects">See my work →</a>
          <a :href="linkedInUrl" target="_blank" rel="noopener">LinkedIn</a>
        </div>
        <div class="section-body">
          <p>👋 Thanks for stopping by!</p>
          <p>
            I feel very lucky to have found the field of web development, where
            logical rigor flows alongside creative expression.
            <!-- I'm always looking for new ways to combine these two
          aspects of my personality. -->
          </p>

          <p>
            I live in Minneapolis, and I love being with my dog, playing music,
            and exploring the outdoors.
          </p>

          <p>Scroll on to learn more about my journey in software...</p>
        </div>
      </div>

      <!-- First section: -->
      <div id="stars" class="section">
        <p class="text-5xl max-[500px]:text-4xl font-bold uppercase">the stars</p>
        <p class="text-2xl font-normal">Beginnings</p>
        <!-- <p class="text-md leading-tight">
          ✨ The vastness of space and the smallness of our place in it has
          always calmed me. It astounds me how much we can know about the
          universe, being made of stardust ourselves. There is so much we have
          yet to learn.
        </p>
        <p class="text-md leading-tight">
          It astounds me that we can trace precise mathematical orbits through
          the heavens, and explain the motion through physical principles.
        </p> -->

        <div class="section-body">
          <p>
            ✨ My educational journey began with philosophy and mathematics. In
            a way, both of these romances began with the stars.
          </p>

          <p>
            The night sky inspires wonder. It leads to mystery and myth.
          </p>

          <p>
            But it also invites analysis: we can chart the orbits of celestial
            bodies -- gorgeous conic sections -- with mathematical precision.
          </p>

          <p>
            The first time I wrote the code to make a circle move in a perfect
            parabolic path across the screen, I was choked with awe.
          </p>
        </div>
      </div>

      <!-- Second section: -->
      <div id="mountains" class="section">
        <p class="text-5xl max-[500px]:text-4xl font-bold uppercase">Mountains</p>
        <p class="text-2xl">A rocky ascent</p>
        <div class="section-body">
          <!-- <p class="text-md leading-tight">
            ⛰️ I love mountains, though I have a perilous fear of heights. I love
            the vistas they afford, and how earned they feel.
          </p>
          <p class="text-md leading-tight">
            From mountains, we watch the heavens, and we feel grounded and
            especially earthly.
          </p>
          <p class="text-md leading-tight">
            Learning is like climbing mountains. You never know the next paths
            that will open before you, until you ascend.
          </p> -->

          <p>
            ⛰️ Learning is a lot like climbing mountains. Fortunately not too
            alike, because I am terrified of heights.
          </p>

          <p>
            You stumble and slide, but you earn each new vista. As you ascend, new
            pathways open up.
          </p>

          <p>
            I love to learn, and learning to code (at boot camp, on my own, and
            then on the job) has been no exception. I thrill at drinking in new
            sights, and new ways of seeing.
          </p>
        </div>
      </div>

      <!-- Third section: -->
      <!-- TODO: this one needs work... doesn't make sense... cut with grain? idk. -->
      <div id="forests" class="section">
        <p class="text-5xl max-[500px]:text-4xl font-bold uppercase">Forests</p>
        <p class="text-2xl">Growth, and finding patterns</p>
        <div class="section-body">
          <p class="text-md leading-tight">
            🌳 I love trees: earth-rooted, but reaching toward the sky, gulping
            sunlight and radiating leaves. And I love forests -- systems of
            interconnected components, each part playing its role in harmony with
            the others.
          </p>

          <!-- <p>
            And I love forests: systems of interconnected components, each part
            playing its role in harmony with the others.
          </p> -->

          <p>
            Software development is kind of like what I imagine managing a forest
            to be like. You encourage growth here, burn dead areas away there,
            discourage littering.
          </p>

          <p>
            But in software we don't have to choose between lumber and the forest.
            The functional experience can be infused with beauty.
          </p>
          <p>Let the tendrils of our imaginations guide us.</p>
          <!-- <p>
            Software is like a forest, rooted in the soil of human concerns. Like
            sunlight, technical rigor brings clarity, which allows us to solve
            problems and serve our communities.
          </p> -->
          <!-- <p>We are guided by the gentle tendrils of our imaginations.</p> -->

          <!-- <p>
            And I love mathematical trees -- fractals and data structures and
            decision paths. I love distilling a problem to its clearest and
            simplest representation, thinking it through slowly until it is time
            to pounce.
          </p> -->

          <!-- <p>
            Working in software has been a dream come true. We are rooted in
            <b>human concerns</b>, yet we stretch toward
            <b>technical purity</b> and the <b>heights of imagination</b>.
          </p>

          <p>
            I love that in software, we don't have to choose between the forest
            and the lumber. Beauty infuses and complements the functional
            experience.
          </p> -->

          <!-- <p>
            And it's cheap to build things: you don't run out of paints or
            linoleum. You are free to plant a hundred trees.
          </p> -->
          <!-- 
          <p>
            In software we build forests: systems of interconnected components,
            each part playing its role in harmony with the others.
          </p> -->
        </div>
      </div>

      <!-- Fourth section: -->
      <div id="villages" class="section relative">
        <!-- <div style="filter: blur(5px)" class="absolute inset-0"></div> -->
        <p class="text-5xl max-[500px]:text-4xl font-bold uppercase">Villages</p>
        <p class="text-2xl">The need for community</p>
        <div class="section-body">
          <!-- <p class="text-md leading-tight">
            🫂 I love learning and thinking and working with others.
          </p> -->
          <p>
            🏛️ No one accomplishes anything alone. I am so grateful for my
            fiancé Malika, our dog Apollo, our friends and family.
          </p>

          <p>
            I am grateful to work with dedicated and passionate people. I love
            solving problems and refining ideas with others.
          </p>
        </div>
      </div>

      <!-- Fifth section: -->
      <div id="tidepools" class="section">
        <p class="text-5xl max-[500px]:text-4xl font-bold uppercase">Tide Pools</p>
        <p class="text-2xl">Microcosms, tiny worlds</p>
        <div class="section-body">
          <!-- <p class="text-md leading-tight">
            🌊 I love to explore the small worlds that exist in tide pools.
            Starfish and sea anemones, crabs and barnacles. Each creature has its
            own life and place. And they all interact with each other to create a
            harmonic whole.
          </p> -->

          <p>🔍 I love exploring microcosms, niches, small obsessions.</p>
          <p>
            I love
            <a
              class="p-link"
              href="https://github.com/zackstout/Music-Theory-Guitar"
              >music theory</a
            >
            and
            <a class="p-link" href="https://github.com/zackstout/bard"
              >Shakespeare</a
            >, Greek tragedy and geometric proofs, Renaissance painting history,
            seabird identification, gardening and hiking and
            <i>Sonnets to Orpheus</i>.
          </p>
          <p>
            <a class="p-link" href="https://github.com/zackstout/learn-flags"
              >Flags of the world</a
            >, checkmating patterns,
            <a class="p-link" href="https://github.com/zackstout/three-shaders"
              >WebGL and shaders</a
            >, tilings of the plane,
            <a class="p-link" href="https://github.com/zackstout/aoc-2023"
              >competitive coding</a
            >, generative art. I love to get lost in small worlds, making
            connections and building an understanding that I can inhabit.
          </p>

          <p>
            (I also love real tide pools! You never know what you'll find. Each
            community makes a harmonious whole.)
          </p>
        </div>
      </div>

      <!-- Sixth section: -->
      <div id="depths" class="section mb-64">
        <p class="text-5xl max-[500px]:text-4xl font-bold uppercase">The Depths</p>
        <p class="text-2xl">Diving below</p>
        <div class="section-body">
          <p class="text-md leading-tight">
            🤿 One of my greatest joys has been learning to scuba dive. It is
            incredible to explore coral reefs. Corals exhibit amazing patterns,
            and fish are so fun to swim with. Underwater, I have learned to truly
            relax and perceive my surroundings.
          </p>

          <p>
            What lies ahead? What slumbers in the depths? All we can do is trust
            that in our darkest moments...

            <!-- As we descend, what will we find? Usually, we find ourselves back home
            where we started -- but deepened, enriched. The marrow we have
            deposited becomes loam in the next cycle. -->
          </p>

          <p class="pt-24">...the light will return.</p>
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

.headline-links a {
  @apply underline;
  color: var(--link-color);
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
