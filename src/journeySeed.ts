import { ref } from "vue";
import gsap from "gsap";

// Seed for the Home (journey) scenery. 0 is the original look; the header's reroll button bumps it.
// Not persisted, so every visit starts from the designed scenery.
export const journeySeed = ref(0);

// What the shader reads: tweened toward journeySeed so the terrain morphs instead of cutting
export const animatedSeed = { value: 0 };

export function rerollJourney() {
  journeySeed.value += 1;
  gsap.to(animatedSeed, {
    value: journeySeed.value,
    duration: 0.9,
    ease: "power2.inOut",
    overwrite: true,
  });
}
