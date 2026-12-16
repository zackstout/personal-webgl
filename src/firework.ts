import { ref } from "vue";
import gsap from "gsap";

// The firework at the end of the Home page: the gold lights gather as you reach the bottom,
// and clicking them sets them off. Background.vue reads this state every frame.

// Where the lights gather, as a fraction of the screen (y from the bottom). Shared with the shader.
export const FIREWORK_CENTER = { x: 0.5, y: 0.55 };

export const fireworkState = {
  // How far through the last stretch of the page we are, 0 to 1. The lights gather as this nears 1.
  end: 0,
  // 0 when idle, then 0 to 1 over one burst
  burst: 0,
  // Bumped on each burst, so the lights reform in a new arrangement
  seed: 0,
  // Extra brightness for the gathered lights: a slow pulse, plus a boost on hover
  pulse: 0,
  hover: 0,
};

// True once the lights have gathered and can be clicked
export const fireworkReady = ref(false);

const reducedMotion = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

let pulseTween: gsap.core.Tween | null = null;
let burstTween: gsap.core.Tween | null = null;
let bursting = false;

export function setFireworkEnd(end: number) {
  fireworkState.end = end;
  const ready = end > 0.95;
  if (ready === fireworkReady.value) return;

  // Leaving the bottom, by scrolling up or jumping to another section, resets everything
  if (!ready) {
    resetFirework();
    fireworkState.end = end;
    return;
  }

  fireworkReady.value = true;
  // A slow pulse hints that the lights can be clicked
  if (!reducedMotion()) {
    pulseTween = gsap.fromTo(
      fireworkState,
      { pulse: 0 },
      { pulse: 0.6, duration: 1.4, ease: "sine.inOut", yoyo: true, repeat: -1 }
    );
  }
}

export function setFireworkHover(on: boolean) {
  // "auto" only replaces other hover tweens, so the pulse and a burst keep running
  gsap.to(fireworkState, { hover: on ? 1 : 0, duration: 0.3, overwrite: "auto" });
}

export function launchFirework() {
  if (bursting) return;
  bursting = true;

  // Reduced motion: a gentle flare instead of a burst
  if (reducedMotion()) {
    burstTween = gsap.fromTo(
      fireworkState,
      { hover: 2 },
      { hover: 0, duration: 1.2, ease: "power2.out", onComplete: () => void (bursting = false) }
    );
    return;
  }

  fireworkState.seed += 1;
  burstTween = gsap.fromTo(
    fireworkState,
    { burst: 0 },
    {
      burst: 1,
      duration: 3.2,
      ease: "none",
      onComplete: () => {
        fireworkState.burst = 0;
        bursting = false;
      },
    }
  );
}

// Back to the start: no burst in flight, the original arrangement, no glow.
// Runs when leaving the bottom of the Home page and when leaving the page itself.
export function resetFirework() {
  burstTween?.kill();
  burstTween = null;
  bursting = false;
  pulseTween?.kill();
  pulseTween = null;
  gsap.killTweensOf(fireworkState);
  Object.assign(fireworkState, { end: 0, burst: 0, seed: 0, pulse: 0, hover: 0 });
  fireworkReady.value = false;
}
