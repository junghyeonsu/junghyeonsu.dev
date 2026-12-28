export function initTour(tour: HTMLElement, onBrowse: (id: string) => void) {
  const track = tour.querySelector<HTMLElement>(".tour-slides")!;
  const slides = [...track.querySelectorAll("figure")];
  const links = slides.map((slide) => slide.querySelector("a")!);
  const rail = tour.querySelector<HTMLElement>(".tour-thumbs")!;
  const thumbs = [...rail.querySelectorAll("button")];
  const status = tour.querySelector<HTMLElement>("[role=status]")!;
  const reduced = matchMedia("(prefers-reduced-motion: reduce)");
  let current = 0;

  // Each mobile source is a single full-size capture. Match it in the viewer and new tabs.
  for (const link of links) {
    const mobile = link.querySelector("source");
    if (!mobile) continue;
    const desktop = link.href;
    const compact = matchMedia(mobile.media);
    const sync = () => {
      link.href = link.dataset.zoomSrc = compact.matches ? mobile.srcset : desktop;
    };
    sync();
    compact.addEventListener("change", sync);
  }

  function select(index: number) {
    const previous = current;
    current = index;
    const thumb = thumbs[index];
    // Move keyboard focus before hiding the previously selected screen.
    const focused = document.activeElement;
    slides[index].removeAttribute("aria-hidden");
    if (previous !== index && focused === links[previous])
      links[index].focus({ preventScroll: true });
    if (previous !== index && focused === thumbs[previous]) thumb.focus({ preventScroll: true });

    slides.forEach((slide, i) => {
      const selected = i === index;
      links[i].tabIndex = thumbs[i].tabIndex = selected ? 0 : -1;
      slide.setAttribute("aria-hidden", String(!selected));
      thumbs[i].setAttribute("aria-pressed", String(selected));
    });
    if (index !== previous) {
      status.textContent = thumb.ariaLabel;
      onBrowse(links[index].id);
    }
    if (
      thumb.offsetLeft < rail.scrollLeft ||
      thumb.offsetLeft + thumb.offsetWidth > rail.scrollLeft + rail.clientWidth
    ) {
      rail.scrollLeft = thumb.offsetLeft - (rail.clientWidth - thumb.offsetWidth) / 2;
    }
  }

  function move(to: number, instant = false) {
    const next = (to + slides.length) % slides.length;
    const animate = !instant && !reduced.matches && Math.abs(next - current) === 1;
    select(next);
    track.scrollTo({ left: slides[next].offsetLeft, behavior: animate ? "smooth" : "instant" });
  }

  tour.dataset.ready = "";
  tour.querySelector<HTMLElement>(".tour-controls")!.hidden = false;
  select(0);
  thumbs.forEach((thumb, index) => thumb.addEventListener("click", () => move(index)));
  for (const button of tour.querySelectorAll<HTMLButtonElement>("[data-direction]")) {
    button.addEventListener("click", () => move(current + Number(button.dataset.direction)));
  }
  tour.addEventListener("keydown", (event) => {
    if (event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
    const targets: Record<string, number> = {
      ArrowRight: current + 1,
      ArrowLeft: current - 1,
      Home: 0,
      End: slides.length - 1,
    };
    if (!Object.hasOwn(targets, event.key)) return;
    event.preventDefault();
    move(targets[event.key]);
  });
  // A resize can snap to a different slide before ResizeObserver runs.
  // Only use scroll events from the current layout for swipes and trackpads.
  let width = track.clientWidth;
  track.addEventListener("scroll", () => {
    if (!width || width !== track.clientWidth || track.hasAttribute("data-dragging")) return;
    const index = slides.findIndex((slide) => Math.abs(slide.offsetLeft - track.scrollLeft) <= 1);
    if (index !== -1 && index !== current) select(index);
  });
  new ResizeObserver(() => {
    width = track.clientWidth;
    if (width) move(current, true);
  }).observe(track);

  const reveal = (target: EventTarget | null) => {
    const index = target instanceof HTMLAnchorElement ? links.indexOf(target) : -1;
    if (index !== -1 && index !== current) move(index, true);
  };
  track.addEventListener("focusin", (event) => reveal(event.target));
  enableMouseDrag(track, () => current, move);
  return reveal;
}

function enableMouseDrag(track: HTMLElement, active: () => number, move: (to: number) => void) {
  let drag: { x: number; left: number } | undefined;
  track.addEventListener("pointerdown", (event) => {
    if (
      event.pointerType !== "mouse" ||
      event.button ||
      event.ctrlKey ||
      event.metaKey ||
      event.shiftKey ||
      event.altKey
    )
      return;
    drag = { x: event.clientX, left: track.scrollLeft };
  });
  track.addEventListener("pointermove", (event) => {
    if (!drag || !(event.buttons & 1)) return;
    const dx = drag.x - event.clientX;
    if (!track.hasAttribute("data-dragging")) {
      if (Math.abs(dx) < 6) return;
      track.setPointerCapture(event.pointerId);
      track.dataset.dragging = "";
    }
    track.scrollLeft = drag.left + dx;
  });
  const release = (event: PointerEvent) => {
    const start = drag;
    drag = undefined;
    if (!start || !track.hasAttribute("data-dragging")) return;
    const dx = start.x - event.clientX;
    const step = event.type === "pointerup" && Math.abs(dx) >= 42 ? Math.sign(dx) : 0;
    track.removeAttribute("data-dragging");
    move(Math.min(track.childElementCount - 1, Math.max(0, active() + step)));
  };
  track.addEventListener("pointerup", release);
  track.addEventListener("pointercancel", release);
  track.addEventListener("lostpointercapture", release);
}
