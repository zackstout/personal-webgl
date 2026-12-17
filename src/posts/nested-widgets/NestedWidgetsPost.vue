<script setup lang="ts">
// Groups of groups: nested widgets in the Screenfeed editor. One problem I solved, and one I didn't.
// Plan, open questions and answers: notes/05-nested-widgets-plan.md.
// Home page tie-in (notes/site-progress.md): Forests, nested structures; nested widgets are trees. This
// post backs up professional work, so it's the top-value Forests piece. It should also answer the
// open About page and home page TODOs on what made nested widgets hard.
//
// The code is proprietary: the code here is a made-up sketch of the ideas, not the editor's code.
// Real screenshots of the editor are fine to use.
//
// Outline:
// 1. The editor, and groups: what they're for.
// 2. Groups of groups: the layout becomes a tree. How it was stored (child ids and parent ids).
// 3. The sidebar: a recursive component. The leap was applying recursion to a real product.
// 4. Ungrouping: walk up the tree for positions, update links in both directions. All three failure modes.
// 5. The cap: one level of groups.
// 6. What I'd try now: one direction of links, one function that moves a widget.
// 7. What "unlimited" cost.
//
// TODO:
// - Screenshots: the editor with a group selected, and the sidebar with a group opened.
// - Diagram: one small layout as the sign, as the tree, and as the sidebar, side by side.
// - Diagram: a widget's place on the sign as the sum of the offsets up its path.
// - Maybe an interactive toy: ungroup a nested group and watch every number that has to change.
import CodeBlock from "../../components/blog/CodeBlock.vue";

const sidebarCode = `
<!-- Sidebar.vue: just the top level. Everything deeper is SidebarItem's job -->
<template>
  <ul>
    <SidebarItem v-for="id in sign.childIds" :key="id" :item="byId[id]" />
  </ul>
</template>`;

const sidebarItemCode = `
<!-- SidebarItem.vue: one row, and for an open group, every row inside it -->
<script setup>
import { ref } from "vue";
const props = defineProps(["item"]);
const isOpen = ref(false);
// byId: every widget and group on the sign, looked up by id
<\/script>

<template>
  <li>
    <button @click="isOpen = !isOpen">{{ item.name }}</button>

    <!-- A group's rows are more SidebarItems: the component uses itself -->
    <!-- A widget has no children, so this is where it stops -->
    <ul v-if="item.childIds && isOpen">
      <SidebarItem v-for="id in item.childIds" :key="id" :item="byId[id]" />
    </ul>
  </li>
</template>`;

const reparentCode = `
// Where a widget sits on the sign: its own offset, plus every group above it
function positionOnSign(id) {
  let x = 0, y = 0;
  for (let w = byId[id]; w; w = byId[w.parentId]) {
    x += w.x;
    y += w.y;
  }
  return { x, y };
}

// Move a widget into another group (or to the top, with null), without moving it on the sign
function moveToGroup(id, newParentId) {
  const here = positionOnSign(id);
  const origin = newParentId ? positionOnSign(newParentId) : { x: 0, y: 0 };
  const w = byId[id];
  w.x = here.x - origin.x;
  w.y = here.y - origin.y;
  w.parentId = newParentId;
}

// Ungrouping is then just a loop: every child moves up a level, and the group goes away
function ungroup(groupId) {
  const group = byId[groupId];
  for (const child of childrenOf(groupId)) moveToGroup(child.id, group.parentId);
  delete byId[groupId];
}

// Child lists are worked out from the parent ids, never stored, so they can't disagree
const childrenOf = (id) => Object.values(byId).filter((w) => w.parentId === id);`;
</script>

<template>
  <div class="flex flex-col space-y-8 mb-8">
    <p>At Screenfeed, I worked on an editor for building digital signage. Think Canva: you drag widgets onto a canvas (text, images, clocks, charts) and arrange them into a sign. Then you can connect their text and values to live data, like a Google Sheet, so the sign keeps itself up to date.</p>

    <p>This is the story of one feature, groups, and of the two problems it caused. I solved one of them. The other one beat me.</p>

    <h3>Groups, and groups of groups</h3>

    <p>A group is a convenient way to collect widgets that serve a similar purpose. Put a headline, a photo and a price into a group, and you can move them around the canvas together, as one piece.</p>

    <p>Once you have groups, it's natural to want groups of groups. A menu board might have a group for each item, and a group for each section of the menu holding those. So we set out to support nesting with no limit: groups inside groups inside groups, as deep as you liked.</p>

    <p>That turns the layout into a tree. The sign is the root, groups are branches, and widgets are leaves. We stored it in both directions: each group kept an array of its children's ids, and each widget kept its parent's id.</p>

    <p>And every widget's position was relative to its group. A widget at (10, 20) inside a group at (100, 100) sits at (110, 120) on the sign. That's what makes moving a group easy: change the group's position, and everything inside comes along without being touched.</p>

    <h3>The sidebar: recursion in the wild</h3>

    <p>Next to the canvas is a sidebar that lists everything on the sign. You can select a widget from it, or open a group to see what's inside. And if that group holds another group, you can open that one too, and so on, as deep as the nesting goes.</p>

    <p>How do you build a list when you don't know how deep it goes? You can't write a loop inside a loop inside a loop, because you don't know how many loops you'll need. The answer is a recursive component: a sidebar row that, when it's a group, renders a list of sidebar rows. A component that contains itself.</p>

    <p>Here's the idea, in a sketch rather than the real code. The sidebar itself only lists the top level:</p>

    <CodeBlock :code="sidebarCode" lang="markup" />

    <p>Each of those rows is a <code>SidebarItem</code>:</p>

    <CodeBlock :code="sidebarItemCode" lang="markup" />

    <p>Inside its own template, <code>SidebarItem</code> uses <code>SidebarItem</code>. In Vue, a component can refer to itself by its file name, so there's nothing to import. Every open group renders another list of rows, each of which can be a group with rows of its own. A widget, or a closed group, renders no list, and that's where it stops.</p>

    <p>The code is short. Getting there was a leap. I'd seen recursion plenty of times in exercises: factorials, Fibonacci, walking a tree someone handed you. This was the first time I'd reached for it in a real product, where nobody tells you that the problem in front of you is a recursion problem.</p>

    <h3>Ungrouping: the one that got away</h3>

    <p>The trouble came when a widget changed groups. Ungrouping is the clearest case: you take everything out of a group, and the group goes away.</p>

    <p>On screen, nothing should move. But every number behind each widget has to change. Its position was relative to the old group, and now it has to be relative to the new parent, the group one level up. To work that out, you need to know where the widget actually sits on the sign, which means walking up the tree and adding up the offsets of every group above it. Then you do the same for the new parent, and subtract.</p>

    <p>And the links have to change too, in both directions: the old group's list of children, the new parent's list of children, and the widget's own parent id. If the widget is itself a group, its whole subtree comes along. Ungroup a group with five things in it, and all of that happens five times.</p>

    <p>I struggled to trace it all out. Every way it could go wrong, it went wrong. Widgets jumped across the canvas when they changed groups. The two sets of links fell out of step, so a group listed a child that thought it belonged somewhere else. And the code that handled it grew tangled enough that every fix risked breaking something else.</p>

    <p>In the end, we capped it: a group could hold widgets, but not other groups. One level of nesting. With the cap, the problem shrank to something we could handle.</p>

    <h3>What I'd try now</h3>

    <p>Looking back, I can see two things that made it harder than it needed to be.</p>

    <p>First, the tree was stored twice. Child lists and parent ids describe the same links, so every change had to be made in two places, and any change that missed one left the tree disagreeing with itself. I'd store only one direction, the parent ids, and work out the child lists from them when needed. Then there's nothing to fall out of step.</p>

    <p>Second, there was no single place where a widget changed groups. I'd write one small function that moves a widget to a new parent while keeping its place on the sign, test it hard, and send every change through it. Ungrouping becomes a loop over that function.</p>

    <p>Something like this, again as a sketch:</p>

    <CodeBlock :code="reparentCode" />

    <p>This is also roughly how game engines and 3D libraries handle their scene graphs: every object has a local position relative to its parent and a world position on the screen, and moving an object to a new parent means converting from one to the other.</p>

    <h3>What "unlimited" cost</h3>

    <p>"As deep as you like" sounds like a small promise. It isn't. Each level of nesting is cheap on its own, but every operation that touches the tree has to work at every depth, and the bugs hide in the combinations.</p>

    <p>The sidebar taught me to recognize a recursion problem in the wild. Ungrouping taught me that a recursive structure needs its rules kept in one place, with one source of truth. And the cap taught me to ask, before promising unlimited anything, how deep people actually need to go. Often, the answer is one.</p>
  </div>
</template>

<style scoped>
h3 {
  font-size: 1.25rem;
  font-weight: bold;
  margin-top: 3rem;
}
</style>
