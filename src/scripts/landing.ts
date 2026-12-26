import { still } from "./still";

const find = <T extends HTMLElement>(selector: string) => document.querySelector<T>(selector)!;

function whenSeen(element: HTMLElement, threshold: number, then: () => void) {
  new IntersectionObserver(
    ([entry], watcher) => {
      if (!entry.isIntersecting) return;
      watcher.disconnect();
      then();
    },
    { threshold },
  ).observe(element);
}

/** Asks again from the first letter. The rest of the scene follows in CSS. */
const asked = find(".asked");
const send = find<HTMLButtonElement>(".send");

function ask() {
  asked.dataset.state = "waiting";
  void asked.offsetWidth;
  asked.dataset.state = "asking";
}

send.addEventListener("click", ask);
send.disabled = still.matches;
still.addEventListener("change", () => {
  send.disabled = still.matches;
});

const drop = find(".drop");

if (!still.matches) {
  asked.dataset.state = "waiting";
  whenSeen(find(".question"), 0.6, ask);
  drop.dataset.state = "waiting";
  whenSeen(drop, 0.45, () => {
    drop.dataset.state = "dropped";
  });
}

const instant = find(".demo-instant");

function toggleSearch() {
  instant.dataset.open = String(instant.dataset.open !== "true");
}

find(".keycap").addEventListener("click", toggleSearch);
addEventListener("keydown", (event) => {
  if (event.defaultPrevented || document.querySelector("dialog[open]")) return;
  if (event.key.toLowerCase() !== "k" || !(event.metaKey || event.ctrlKey)) return;
  const { top, bottom } = instant.getBoundingClientRect();
  if (bottom < 0 || top > innerHeight) return;
  event.preventDefault();
  toggleSearch();
});

find(".swatches").addEventListener("change", (event) => {
  if (event.target instanceof HTMLInputElement) find(".painted").dataset.tone = event.target.value;
});

/** The seconds a change really took to reach the site. */
const DELAY = { coming: 1.6, leaving: 1.3 };
const site = find(".demo-open");
const clock = find(".demo-open output");
let ticking = 0;

find<HTMLInputElement>(".switch input").addEventListener("change", (event) => {
  cancelAnimationFrame(ticking);
  const { checked } = event.currentTarget as HTMLInputElement;
  const way = checked ? "coming" : "leaving";
  const start = performance.now();

  const tick = (now: number) => {
    const seconds = Math.min(DELAY[way], (now - start) / 1000);
    clock.textContent = site.dataset[way]!.replace("{seconds}", seconds.toFixed(1));
    if (seconds < DELAY[way]) ticking = requestAnimationFrame(tick);
    else site.dataset.open = String(checked);
  };

  ticking = requestAnimationFrame(tick);
});
