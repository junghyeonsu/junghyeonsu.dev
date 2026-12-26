/** The first scene: a folder is pulled out, opens, and becomes the room it holds, all along the scroll. */

import { still } from "./still";

interface Box {
  x: number;
  y: number;
  w: number;
  h: number;
}

/** When it happens along the scroll, from 0 to 1, then how it looks, then how it leaves for the next frame. */
type Frame = [at: number, look: Keyframe, easing?: string];

const IN_OUT = "cubic-bezier(0.65, 0, 0.35, 1)";
const OUT = "cubic-bezier(0.22, 0.7, 0.3, 1)";

const opening = document.querySelector<HTMLElement>(".opening")!;
const stage = opening.querySelector<HTMLElement>(".stage")!;
const find = (selector: string) => stage.querySelector<HTMLElement>(selector)!;

let animations: Animation[] = [];
let track = 0;
let start = 0;

/** Where an element sits in the stage before any transform. */
function place(element: HTMLElement): Box {
  let x = 0;
  let y = 0;
  let node: Element | null = element;

  while (node instanceof HTMLElement && node !== stage) {
    x += node.offsetLeft;
    y += node.offsetTop;
    node = node.offsetParent;
  }

  return { x, y, w: element.offsetWidth, h: element.offsetHeight };
}

function play(element: HTMLElement, frames: Frame[]) {
  const animation = element.animate(
    frames.map(([offset, look, easing = "linear"]) => ({ offset, easing, ...look })),
    { duration: 1000, fill: "both" },
  );
  animation.pause();
  animations.push(animation);
}

function scrub() {
  if (!track) return;
  const at = Math.min(1, Math.max(0, (scrollY - start) / track));
  opening.classList.toggle("is-moving", at > 0);
  for (const animation of animations) animation.currentTime = at * 1000;
}

function arrive(element: HTMLElement, at: number) {
  const away: Keyframe = { opacity: 0, translate: "0 14px" };
  const here: Keyframe = { opacity: 1, translate: "0 0" };
  play(element, [
    [0, away],
    [at, away, OUT],
    [at + 0.14, here],
    [1, here],
  ]);
}

/** The covers lean out of the folder, spread over it, and settle on the wall. */
function hang(ref: HTMLElement, index: number, count: number, folder: Box, frontY: number) {
  const pic = ref.querySelector<HTMLElement>(".pic")!;
  const goal = place(pic);
  const back = Math.min(index, 2);
  const sheet = folder.w * 0.82 * (1 - back * 0.06);
  const size = sheet / goal.w;
  const centerX = goal.x + goal.w / 2;
  const centerY = goal.y + goal.h / 2;
  const lean = index - (count - 1) / 2;
  const spread = Math.min(folder.w * 0.3, (stage.offsetWidth * 0.62) / count);
  const edge = folder.w * 0.42;
  const upX = Math.min(
    stage.offsetWidth - edge,
    Math.max(edge, folder.x + folder.w / 2 + lean * spread),
  );
  const upY = frontY - sheet / 3.8 - 34 + Math.abs(lean) * 7;
  const inX = folder.x + folder.w / 2;
  const inY = folder.y + folder.h * (0.23 - back * 0.07) + (folder.w * 0.82) / 3.8;
  const inside = `translate(${inX - centerX}px, ${inY - centerY}px) rotate(0deg) scale(${size})`;
  const raised = `translate(${upX - centerX}px, ${upY - centerY}px) rotate(${lean * 3.4}deg) scale(${size})`;
  const home = "translate(0px, 0px) rotate(0deg) scale(1)";
  const under = 8 - index;
  const over = 20 + index;
  const up = 0.24 + index * 0.012;
  const land = 0.62 + index * 0.022;

  play(pic, [
    [0, { transform: inside, zIndex: under }],
    [0.02 + index * 0.012, { transform: inside, zIndex: under }, OUT],
    [up, { transform: raised, zIndex: under }, IN_OUT],
    [up + 0.001, { transform: raised, zIndex: over }, IN_OUT],
    [land, { transform: home, zIndex: over }],
    [1, { transform: home, zIndex: over }],
  ]);
  arrive(ref.querySelector<HTMLElement>("figcaption")!, land - 0.03);
}

function build() {
  for (const animation of animations) animation.cancel();
  animations = [];
  const hero = find(".hero");
  const live = !still.matches && innerHeight >= 560;
  opening.classList.toggle("is-live", live);
  opening.classList.remove("is-moving");
  track = 0;
  if (!live) return;
  // At text zoom, show the static version if the fan would cover the caption.
  if (
    place(find(".hero .lead")).y + find(".hero .lead").offsetHeight >
    place(find(".folder-main")).y - 16
  ) {
    opening.classList.remove("is-live");
    return;
  }

  start = opening.getBoundingClientRect().top + scrollY;
  track = opening.offsetHeight - stage.offsetHeight;
  const folder = place(find(".folder-main"));
  const front: Box = {
    x: folder.x,
    y: folder.y + folder.h * 0.48,
    w: folder.w,
    h: folder.h * 0.52,
  };
  const { offsetWidth: width, offsetHeight: height } = stage;

  // One pixel wider on each side, so the back of the folder never shows as a seam.
  const sides = [front.y, width - front.x - front.w - 1, height - front.y - front.h, front.x - 1];
  const shut: Keyframe = {
    clipPath: `inset(${sides.map((side) => `${side}px`).join(" ")} round ${folder.w * 0.06}px)`,
  };
  const wide: Keyframe = { clipPath: "inset(0px 0px 0px 0px round 0px)" };
  play(find(".wall-paint"), [
    [0, shut],
    [0.24, shut, IN_OUT],
    [0.62, wide],
    [1, wide],
  ]);

  const gone: Keyframe = { transform: `translateY(${-hero.offsetHeight}px)` };
  play(hero, [
    [0, { transform: "none" }],
    [0.44, gone],
    [1, gone],
  ]);

  for (const other of stage.querySelectorAll<HTMLElement>(".fan .folder:not(.folder-main)")) {
    const down: Keyframe = { translate: `0 ${folder.h * 0.9}px` };
    play(other, [
      [0, { translate: "0 0" }, IN_OUT],
      [0.34, down],
      [1, down],
    ]);
  }

  const title = find(".wall-head h2");
  const end = place(title);
  const shrink = (folder.w * 0.074) / Number.parseFloat(getComputedStyle(title).fontSize);
  const label: Keyframe = {
    transform: `translate(${front.x + folder.w * 0.062 - end.x}px, ${front.y + folder.w * 0.056 - end.y}px) scale(${shrink})`,
  };
  play(title, [
    [0, label],
    [0.24, label, IN_OUT],
    [0.62, { transform: "none" }],
    [1, { transform: "none" }],
  ]);
  arrive(find(".wall-by"), 0.58);
  arrive(find(".hang-note"), 0.8);

  const refs = [...stage.querySelectorAll<HTMLElement>(".hang .ref")];
  refs.forEach((ref, index) => hang(ref, index, refs.length, folder, front.y));
  scrub();
}

let waiting = false;
addEventListener(
  "scroll",
  () => {
    if (!track || waiting) return;
    waiting = true;
    requestAnimationFrame(() => {
      waiting = false;
      scrub();
    });
  },
  { passive: true },
);

let [lastWidth, lastHeight] = [innerWidth, innerHeight];
addEventListener("resize", () => {
  // A phone hides its address bar while scrolling, which must not rebuild the scene.
  if (innerWidth === lastWidth && Math.abs(innerHeight - lastHeight) < 120) return;
  [lastWidth, lastHeight] = [innerWidth, innerHeight];
  build();
});
still.addEventListener("change", build);
build();
document.fonts.ready.then(build);
addEventListener("pageshow", build);
