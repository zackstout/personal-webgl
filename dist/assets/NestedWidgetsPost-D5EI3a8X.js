import{C as a}from"./CodeBlock--SKGSMKn.js";import{d as s,b as r,c as d,g as n,h as i,v as h,x as p,e as t,_ as c}from"./index-HiYWTnHn.js";const o=e=>(h("data-v-1caf46b4"),e=e(),p(),e),l={class:"flex flex-col space-y-8 mb-8"},g=i("<p data-v-1caf46b4>At Screenfeed, I worked on an editor for building digital signage. Think Canva: you drag widgets onto a canvas (text, images, clocks, charts) and arrange them into a sign. Then you can connect their text and values to live data, like a Google Sheet, so the sign keeps itself up to date.</p><p data-v-1caf46b4>This is the story of one feature, groups, and of the two problems it caused. I solved one of them. The other one beat me.</p><h3 data-v-1caf46b4>Groups, and groups of groups</h3><p data-v-1caf46b4>A group is a convenient way to collect widgets that serve a similar purpose. Put a headline, a photo and a price into a group, and you can move them around the canvas together, as one piece.</p><p data-v-1caf46b4>Once you have groups, it&#39;s natural to want groups of groups. A menu board might have a group for each item, and a group for each section of the menu holding those. So we set out to support nesting with no limit: groups inside groups inside groups, as deep as you liked.</p><p data-v-1caf46b4>That turns the layout into a tree. The sign is the root, groups are branches, and widgets are leaves. We stored it in both directions: each group kept an array of its children&#39;s ids, and each widget kept its parent&#39;s id.</p><p data-v-1caf46b4>And every widget&#39;s position was relative to its group. A widget at (10, 20) inside a group at (100, 100) sits at (110, 120) on the sign. That&#39;s what makes moving a group easy: change the group&#39;s position, and everything inside comes along without being touched.</p><h3 data-v-1caf46b4>The sidebar: recursion in the wild</h3><p data-v-1caf46b4>Next to the canvas is a sidebar that lists everything on the sign. You can select a widget from it, or open a group to see what&#39;s inside. And if that group holds another group, you can open that one too, and so on, as deep as the nesting goes.</p><p data-v-1caf46b4>How do you build a list when you don&#39;t know how deep it goes? You can&#39;t write a loop inside a loop inside a loop, because you don&#39;t know how many loops you&#39;ll need. The answer is a recursive component: a sidebar row that, when it&#39;s a group, renders a list of sidebar rows. A component that contains itself.</p><p data-v-1caf46b4>Here&#39;s the idea, in a sketch rather than the real code:</p>",11),u=i("<p data-v-1caf46b4>The code is short. Getting there was a leap. I&#39;d seen recursion plenty of times in exercises: factorials, Fibonacci, walking a tree someone handed you. This was the first time I&#39;d reached for it in a real product, where nobody tells you that the problem in front of you is a recursion problem.</p><h3 data-v-1caf46b4>Ungrouping: the one that got away</h3><p data-v-1caf46b4>The trouble came when a widget changed groups. Ungrouping is the clearest case: you take everything out of a group, and the group goes away.</p><p data-v-1caf46b4>On screen, nothing should move. But every number behind each widget has to change. Its position was relative to the old group, and now it has to be relative to the new parent, the group one level up. To work that out, you need to know where the widget actually sits on the sign, which means walking up the tree and adding up the offsets of every group above it. Then you do the same for the new parent, and subtract.</p><p data-v-1caf46b4>And the links have to change too, in both directions: the old group&#39;s list of children, the new parent&#39;s list of children, and the widget&#39;s own parent id. If the widget is itself a group, its whole subtree comes along. Ungroup a group with five things in it, and all of that happens five times.</p><p data-v-1caf46b4>I struggled to trace it all out. Every way it could go wrong, it went wrong. Widgets jumped across the canvas when they changed groups. The two sets of links fell out of step, so a group listed a child that thought it belonged somewhere else. And the code that handled it grew tangled enough that every fix risked breaking something else.</p><p data-v-1caf46b4>In the end, we capped it: a group could hold widgets, but not other groups. One level of nesting. With the cap, the problem shrank to something we could handle.</p><h3 data-v-1caf46b4>What I&#39;d try now</h3><p data-v-1caf46b4>Looking back, I can see two things that made it harder than it needed to be.</p><p data-v-1caf46b4>First, the tree was stored twice. Child lists and parent ids describe the same links, so every change had to be made in two places, and any change that missed one left the tree disagreeing with itself. I&#39;d store only one direction, the parent ids, and work out the child lists from them when needed. Then there&#39;s nothing to fall out of step.</p><p data-v-1caf46b4>Second, there was no single place where a widget changed groups. I&#39;d write one small function that moves a widget to a new parent while keeping its place on the sign, test it hard, and send every change through it. Ungrouping becomes a loop over that function.</p><p data-v-1caf46b4>Something like this, again as a sketch:</p>",12),w=o(()=>t("p",null,"This is also roughly how game engines and 3D libraries handle their scene graphs: every object has a local position relative to its parent and a world position on the screen, and moving an object to a new parent means converting from one to the other.",-1)),f=o(()=>t("h3",null,'What "unlimited" cost',-1)),v=o(()=>t("p",null,`"As deep as you like" sounds like a small promise. It isn't. Each level of nesting is cheap on its own, but every operation that touches the tree has to work at every depth, and the bugs hide in the combinations.`,-1)),m=o(()=>t("p",null,"The sidebar taught me to recognize a recursion problem in the wild. Ungrouping taught me that a recursive structure needs its rules kept in one place, with one source of truth. And the cap taught me to ask, before promising unlimited anything, how deep people actually need to go. Often, the answer is one.",-1)),b=`
<!-- SidebarItem.vue: one row in the sidebar, and, for a group, every row inside it -->
<template>
  <li>
    <button @click="select(item.id)">{{ item.name }}</button>
    <ul v-if="item.childIds && isOpen">
      <SidebarItem v-for="id in item.childIds" :key="id" :item="byId[id]" />
    </ul>
  </li>
</template>`,y=`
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
const childrenOf = (id) => Object.values(byId).filter((w) => w.parentId === id);`,k=s({__name:"NestedWidgetsPost",setup(e){return(I,_)=>(r(),d("div",l,[g,n(a,{code:b,lang:"markup"}),u,n(a,{code:y}),w,f,v,m]))}}),S=c(k,[["__scopeId","data-v-1caf46b4"]]);export{S as default};
