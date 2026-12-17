<script setup lang="ts">
import { eventBus } from "../eventbus";
import { computed, onMounted, ref } from "vue";
import { currentTheme, nextTheme } from "../themes";
import { journeySceneryShown, rerollJourney } from "../journeySeed";

// The same header slot does the background action that fits the view:
// themed pages cycle themes, Home rerolls its scenery
const props = defineProps<{
  bgAction: "theme" | "reroll" | null;
}>();

const bgButton = computed(() =>
  props.bgAction === "reroll"
    ? { label: "Reroll", shortLabel: "Reroll", title: "Reroll the scenery", onClick: rerollJourney }
    : {
        label: currentTheme.value.name,
        // Theme names are too long to fit beside the nav on phones
        shortLabel: "Theme",
        title: `Change background (current: ${currentTheme.value.name})`,
        onClick: nextTheme,
      }
);

// Reroll only changes the scenery, which starts at the Stars section, so it waits until then.
// Hidden rather than removed, so the nav doesn't shift when it appears.
const bgButtonHidden = computed(() => props.bgAction === "reroll" && !journeySceneryShown.value);

// Holy shit, what, it was using the magic word "container" for class name.... what???? omg I don't believe it. such a relief.

function scrollTop() {
  // If we are in "journey"... then we scroll.
  // But otherwise we need to change page.

  // Yeah not quite working.... it doesn't seem to reload this component properly when we change views.... huh...
  // Yeah we need the manual listener, computed won't work for window location I guess.
  eventBus.emit("scrollTop", null);
}

// "/villages" with the slash: the Home page's own section is "#villages"
const otherPages = ["blog", "resume", "projects", "photos", "/villages", "/phyllotaxis", "/moon"];

const isJourney = ref(
  !otherPages.some((p) => window.location.href.includes(p))
);
const view = ref(window.location.href);

window.addEventListener("hashchange", () => {
  isJourney.value = !otherPages.some((p) => window.location.href.includes(p));

  view.value = window.location.href;
});

function activeClass(page: string) {
  if (page === "home") return isJourney.value ? "opacity-90 underline underline-offset-4" : "opacity-60";
  return view.value.includes(page) ? "opacity-90 underline underline-offset-4" : "opacity-60";
}

// const headerStyle = {
//   backgroundColor: isJourney.value ? "transparent" : "black",
//   width: `${window.innerWidth * 1}px`,
// };

// const windowWidth = ref(window.innerWidth);

onMounted(() => {
  console.log(window.innerWidth);
});
</script>

<template>
  <div class="fixed top-0 left-0 w-full h-[15vh] flex justify-between items-center gap-4 z-[1000] header">
    <!-- The name on wider screens. Phones have no room for it beside the nav, so the background button takes its slot -->
    <div @click="scrollTop" v-if="isJourney"
      class="flex justify-center items-center shrink-0 whitespace-nowrap cursor-pointer opacity-80 hover:opacity-90 max-[500px]:hidden"
      aria-label="Zack Stout, back to top">
      ZACK STOUT
    </div>

    <a href="#start" v-else
      class="flex justify-center items-center shrink-0 whitespace-nowrap cursor-pointer opacity-80 hover:opacity-90 max-[500px]:hidden"
      aria-label="Zack Stout, home">
      ZACK STOUT
    </a>

    <!-- Phones: the background button, with a short label (none on the narrowest), where the name would be.
         An empty span holds the slot when there's no button, so the nav stays on the right. -->
    <span class="hidden max-[500px]:flex shrink-0">
      <button
        v-if="bgAction"
        class="bg-btn"
        :class="{ 'invisible !opacity-0': bgButtonHidden }"
        :aria-hidden="bgButtonHidden"
        :title="bgButton.title"
        :aria-label="bgButton.title"
        @click="bgButton.onClick"
      >
        <span class="bg-icon text-lg leading-none">↻</span>
        <span class="max-[360px]:hidden">{{ bgButton.shortLabel }}</span>
      </button>
    </span>


    <!-- Nav: -->
    <div class="nav">
      <a href="#start" class="cursor-pointer hover:opacity-90" :class="activeClass('home')">Home
      </a>
      <a href="#/blog" class="cursor-pointer hover:opacity-90" :class="activeClass('blog')">Writing
      </a>
      <a href="#/projects" class="cursor-pointer hover:opacity-90" :class="activeClass('projects')">Projects</a>
      <a href="#/resume" class="cursor-pointer hover:opacity-90" :class="activeClass('resume')">About</a>
      <!-- Sets the background button apart, so it doesn't read as one more nav link -->
      <span v-if="bgAction" class="nav-divider max-[500px]:!hidden" :class="{ 'invisible !opacity-0': bgButtonHidden }" aria-hidden="true"></span>
      <button
        v-if="bgAction"
        class="bg-btn max-[500px]:!hidden"
        :class="{ 'invisible !opacity-0': bgButtonHidden }"
        :aria-hidden="bgButtonHidden"
        :title="bgButton.title"
        :aria-label="bgButton.title"
        @click="bgButton.onClick"
      >
        <span class="bg-icon text-lg leading-none">↻</span>
        <span>{{ bgButton.label }}</span>
      </button>
      <!-- <a
        href="#/photos"
        class="cursor-pointer hover:opacity-100"
        :class="activeClass('photos')"
        >Photos</a
      > -->
    </div>
  </div>
</template>

<style scoped lang="postcss">
.nav {
  @apply flex justify-center items-center space-x-4 uppercase;
}

.header {
  @apply px-16 text-[0.8rem];
}

/* A hairline under the header, inset to the same margins as the name and nav,
   in the theme's text color so it works on every background */
.header::after {
  content: "";
  position: absolute;
  bottom: 3.5vh;
  left: 4rem;
  right: 4rem;
  height: 1px;
  background: currentColor;
  opacity: 0.3;
  pointer-events: none;
}

.nav-divider {
  @apply self-stretch w-px my-[5vh] bg-current opacity-30 transition-[opacity,visibility] duration-500;
}

/* Brighter than the nav links, with a faint fill of the theme's text color, so it reads as a control */
.bg-btn {
  @apply inline-flex items-center gap-1.5 uppercase opacity-90 hover:opacity-100 border border-current rounded-md px-2.5 py-1 transition-[opacity,visibility,background-color] duration-500 whitespace-nowrap;
  background-color: color-mix(in srgb, currentColor 12%, transparent);
}

.bg-btn:hover {
  background-color: color-mix(in srgb, currentColor 22%, transparent);
}

/* The arrow turns on hover, a hint of what the button does */
.bg-icon {
  @apply inline-block transition-transform duration-500;
}

.bg-btn:hover .bg-icon {
  transform: rotate(180deg);
}

@media (prefers-reduced-motion: reduce) {
  .bg-btn:hover .bg-icon {
    transform: none;
  }
}

/* Tighter spacing on phones, so the background button and every nav item fit on one line */
@media (max-width: 500px) {
  .nav {
    @apply space-x-3;
  }

  .header {
    @apply px-5;
  }

  .header::after {
    left: 1.25rem;
    right: 1.25rem;
  }
}
</style>
