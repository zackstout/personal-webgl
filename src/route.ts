import { ref } from "vue";

// The current hash route, e.g. "#/blog/moon". Shared so pages can read their own sub-route.
export const currentPath = ref(window.location.hash);

window.addEventListener("hashchange", () => {
  currentPath.value = window.location.hash;
});
