// The sections of the home page story, in order. Ids match the section element ids in Journey.vue.
export const storySections = [
  { id: "start", label: "Start" },
  { id: "stars", label: "Stars" },
  { id: "mountains", label: "Mountains" },
  { id: "forests", label: "Forests" },
  { id: "villages", label: "Villages" },
  { id: "tidepools", label: "Tide pools" },
  { id: "depths", label: "Depths" },
] as const;

export type StorySectionId = (typeof storySections)[number]["id"];
