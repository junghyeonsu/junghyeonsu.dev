// Preserve native details navigation even without JavaScript.
for (const menu of document.querySelectorAll<HTMLDetailsElement>("details[data-menu]")) {
  const bar = menu.parentElement;
  const panel = menu.lastElementChild;
  if (!bar || !(panel instanceof HTMLElement)) continue;

  const fit = () => {
    const { top, bottom } = bar.getBoundingClientRect();
    const below = window.innerHeight - bottom;
    const above = below < 280 && top > below;
    menu.toggleAttribute("data-above", above);
    panel.style.setProperty("--room", `${Math.max(0, (above ? top : below) - 24)}px`);
  };
  menu.addEventListener("toggle", () => {
    if (!menu.open) {
      window.removeEventListener("resize", fit);
      window.removeEventListener("scroll", fit);
      return;
    }
    fit();
    // A long table of contents should open at the section being read.
    const active = panel.querySelector<HTMLElement>("[aria-current]");
    panel.scrollTop = active
      ? active.offsetTop - (panel.clientHeight - active.offsetHeight) / 2
      : 0;
    window.addEventListener("resize", fit);
    window.addEventListener("scroll", fit, { passive: true });
  });
  const closeOutside = (event: Event) => {
    if (menu.open && event.target instanceof Node && !menu.contains(event.target))
      menu.open = false;
  };
  document.addEventListener("click", closeOutside);
  document.addEventListener("focusin", closeOutside);
  menu.addEventListener("click", (e) => {
    if (e.target instanceof Element && e.target.closest("a")) menu.open = false;
  });
  menu.addEventListener("keydown", (e) => {
    if (menu.open && e.key === "Escape") {
      menu.open = false;
      menu.querySelector("summary")?.focus({ preventScroll: true });
    }
  });
}
