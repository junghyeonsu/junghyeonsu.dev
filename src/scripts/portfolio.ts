import { initTour } from "./portfolio-tour";

const projects = Array.from(document.querySelectorAll<HTMLDetailsElement>(".portfolio-project"));
const toggle = document.querySelector<HTMLButtonElement>(".work-toggle");

if (toggle && projects.length) {
  const label = toggle.querySelector("span")!;
  const expand = label.textContent;
  const collapse = document.documentElement.lang === "en" ? "Collapse all" : "모두 접기";
  const sync = () => {
    const open = projects.every((project) => project.open);
    toggle.setAttribute("aria-expanded", String(open));
    label.textContent = open ? collapse : expand;
  };
  toggle.hidden = false;
  toggle.addEventListener("click", () => {
    const open = !projects.every((project) => project.open);
    for (const project of projects) project.open = open;
    sync();
  });
  for (const project of projects) project.addEventListener("toggle", sync);
  sync();
}

const translation = document.querySelector<HTMLAnchorElement>(".portfolio-language");
function translateAt(id: string) {
  if (translation) translation.setAttribute("href", `${translation.pathname}#${id}`);
}
const tours = [...document.querySelectorAll<HTMLElement>(".work-tour")].map((tour) =>
  initTour(tour, translateAt),
);
function revealProject() {
  if (translation?.hash) translation.setAttribute("href", translation.pathname);
  if (!location.hash) return;
  let id: string;
  try {
    id = decodeURIComponent(location.hash.slice(1));
  } catch {
    return;
  }
  const target = document.getElementById(id);
  const project = target?.closest<HTMLDetailsElement>(".portfolio-project");
  if (!project || !target) return;
  // Project and image IDs are shared by both translations.
  translateAt(target.id);
  // The browser may have already opened the details before the carousel was ready.
  project.dataset.revealing = "";
  project.open = true;
  for (const reveal of tours) reveal(target);
  const entry = target === project ? project.querySelector("summary") : target;
  entry?.scrollIntoView({ block: "center", inline: "center", behavior: "instant" });
  delete project.dataset.revealing;
}
window.addEventListener("hashchange", revealProject);
revealProject();

// Print the complete work history, then restore the reader's open sections.
let folded: HTMLDetailsElement[] = [];
window.addEventListener("beforeprint", () => {
  folded = projects.filter((project) => !project.open);
  for (const project of folded) project.open = true;
});
window.addEventListener("afterprint", () => {
  for (const project of folded) project.open = false;
  folded = [];
});
