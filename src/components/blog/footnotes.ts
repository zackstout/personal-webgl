import { InjectionKey, Ref } from "vue";

// Footnotes for a post. PostLayout provides this; each <Footnote> takes the next number and
// moves its text into PostLayout's Notes list at the bottom of the post.
export type FootnoteRegistry = {
  // Numbers handed out so far, in the order the footnotes appear
  count: number;
  // The Notes list each footnote's text is moved into
  list: Ref<HTMLOListElement | null>;
};

export const footnotesKey: InjectionKey<FootnoteRegistry> = Symbol("footnotes");

// Scroll a marker or note into view and flash it, so the eye can find it.
// Links can't use #ids here: the hash is the page's route.
export function jumpTo(el: HTMLElement | null) {
  if (!el) return;
  el.scrollIntoView({ behavior: "smooth", block: "center" });
  el.classList.remove("flash");
  void el.offsetWidth;
  el.classList.add("flash");
}
