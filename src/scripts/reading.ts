const prefs = document.querySelector<HTMLDetailsElement>(".reading-prefs");
const prefsKey = "june.reading-size";
const sizes = ["small", "normal", "large"];
const applySize = (size: string) => {
  const value = sizes.includes(size) ? size : "normal";
  document.documentElement.dataset.readingSize = value;
  for (const b of document.querySelectorAll<HTMLButtonElement>("button[data-size]")) {
    b.setAttribute("aria-pressed", String(b.dataset.size === value));
  }
};
// A pixel offset alone jumps several paragraphs when earlier lines rewrap.
// Anchor the first visible block, or a word in it if it continues above the toolbar.
function readingPosition() {
  const bar = document.querySelector(".reader-bar.stuck");
  const body = document.querySelector(".essay .prose");
  if (!bar || !body) return;
  const top = bar.getBoundingClientRect().bottom;
  const block = [...body.children].find((el) => el.getBoundingClientRect().bottom > top + 2);
  if (!block) return;
  const box = block.getBoundingClientRect();
  if (box.top >= top) return () => block.getBoundingClientRect().top;
  const point = document.caretPositionFromPoint?.(box.left + 8, top + 14);
  if (point && block.contains(point.offsetNode) && point.offsetNode instanceof Text) {
    const word = document.createRange();
    word.setStart(point.offsetNode, point.offset);
    word.collapse(true);
    return () => word.getBoundingClientRect().top;
  }
  const ratio = (top - box.top) / box.height;
  return () => {
    const current = block.getBoundingClientRect();
    return current.top + current.height * ratio;
  };
}

if (prefs) {
  applySize(document.documentElement.dataset.readingSize || "normal");
  prefs.removeAttribute("inert");
  prefs.addEventListener("click", (e) => {
    if (!(e.target instanceof HTMLButtonElement)) return;
    const value = e.target.dataset.size;
    if (value) {
      const position = readingPosition();
      const previous = position?.() ?? 0;
      applySize(value);
      prefs.open = false;
      if (e.detail === 0) prefs.querySelector("summary")?.focus({ preventScroll: true });
      if (position) window.scrollBy({ top: position() - previous, behavior: "instant" });
      try {
        localStorage.setItem(prefsKey, value);
      } catch {
        /* Use only on this page. */
      }
    }
  });
}

const panels = document.querySelectorAll<HTMLDetailsElement>(".reader-bar details");
document.addEventListener("click", (e) => {
  if (!(e.target instanceof Element)) return;
  for (const panel of panels) {
    if (!panel.contains(e.target) || e.target.closest("a")) panel.open = false;
  }
});
for (const panel of panels) {
  panel.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      panel.open = false;
      panel.querySelector("summary")?.focus({ preventScroll: true });
    }
  });
}

function trackReading() {
  const bar = document.querySelector<HTMLElement>(".reader-bar");
  const heading = document.querySelector(".article-heading");
  const body = document.querySelector(".essay .prose");
  if (!bar || !heading || !body) return;
  const links = [...bar.querySelectorAll<HTMLAnchorElement>(".contents a")].map((link) => ({
    link,
    heading: document.getElementById(decodeURIComponent(link.hash.slice(1))),
  }));
  const meter = bar.querySelector<HTMLElement>(".read-distance");
  let frame = 0;
  let current: HTMLAnchorElement | undefined;
  const update = () => {
    frame = 0;
    const rect = body.getBoundingClientRect();
    const sticky = heading.getBoundingClientRect().bottom <= 1;
    bar.classList.toggle("stuck", sticky);
    const available = Math.max(1, rect.height - window.innerHeight + bar.offsetHeight);
    const percent = Math.min(1, Math.max(0, (bar.offsetHeight - rect.top) / available));
    if (meter) meter.style.transform = `scaleX(${percent})`;
    let active: HTMLAnchorElement | undefined;
    for (const item of links) {
      if (item.heading && item.heading.getBoundingClientRect().top <= bar.offsetHeight + 76)
        active = item.link;
    }
    if (current !== active) {
      current?.removeAttribute("aria-current");
      active?.setAttribute("aria-current", "location");
      current = active;
    }
  };
  const schedule = () => {
    if (!frame) frame = requestAnimationFrame(update);
  };
  update();
  window.addEventListener("resize", schedule);
  window.addEventListener("scroll", schedule, { passive: true });
  new ResizeObserver(schedule).observe(body);
}
trackReading();

for (const wrap of document.querySelectorAll<HTMLElement>(".comparison")) {
  const input = wrap.querySelector("input");
  if (input) {
    input.addEventListener("input", () => wrap.style.setProperty("--reveal", `${input.value}%`));
  }
}
for (const row of document.querySelectorAll<HTMLElement>(".media-row")) {
  const rail = row.querySelector<HTMLElement>(".media-items");
  const controls = row.querySelector<HTMLElement>(".rail-controls");
  const cells = [...row.querySelectorAll<HTMLElement>(".media-cell")];
  if (!rail || !controls || !cells.length) continue;
  controls.inert = false;
  const counter = controls.querySelector("span");
  const buttons = controls.querySelectorAll("button");
  const index = () => {
    const max = rail.scrollWidth - rail.clientWidth;
    return max > 0 ? Math.round(((cells.length - 1) * rail.scrollLeft) / max) : 0;
  };
  const sync = () => {
    const n = index();
    const text = `${n + 1} / ${cells.length}`;
    if (counter && counter.textContent !== text) counter.textContent = text;
    buttons[0].disabled = n <= 0;
    buttons[1].disabled = n >= cells.length - 1;
  };
  for (const button of buttons) {
    button.addEventListener("click", () => {
      const n = index() + Number(button.dataset.direction);
      rail.scrollTo({
        left: ((rail.scrollWidth - rail.clientWidth) * n) / (cells.length - 1),
        behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth",
      });
    });
  }
  rail.addEventListener("scroll", sync, { passive: true });
  new ResizeObserver(sync).observe(rail);
  sync();
}

// Only silent loops need a compact control. Keep native playback for sound and captions.
function setupLoop(video: HTMLVideoElement) {
  const button = video.parentElement?.querySelector<HTMLButtonElement>(".motion-toggle");
  if (!button) return;
  const sync = () => {
    button.classList.toggle("playing", !video.paused);
    button.ariaLabel = (video.paused ? button.dataset.play : button.dataset.pause) ?? "";
  };
  const restore = () => {
    button.hidden = true;
    video.controls = true;
  };
  button.addEventListener("click", () => {
    if (video.paused) video.play().catch(restore);
    else video.pause();
  });
  video.addEventListener("play", sync);
  video.addEventListener("pause", sync);
  video.addEventListener("error", restore);
  video.controls = false;
  sync();
  button.hidden = false;
}

const motion = matchMedia("(prefers-reduced-motion: reduce)");
const connection = "connection" in navigator ? navigator.connection : undefined;
const lowData =
  connection && typeof connection === "object" && "saveData" in connection && connection.saveData;
for (const video of document.querySelectorAll<HTMLVideoElement>(".media-row video")) {
  const loop = video.hasAttribute("data-loop");
  if (loop) setupLoop(video);
  let automatic = loop && !lowData && !motion.matches;
  let suspended = false;
  const pause = () => {
    if (!video.paused) {
      suspended = true;
      video.pause();
    }
  };
  video.addEventListener("pause", () => {
    if (!suspended) automatic = false;
    suspended = false;
  });
  video.addEventListener("play", () => {
    if (video.muted) return;
    for (const other of document.querySelectorAll<HTMLVideoElement>(".media-row video")) {
      if (other !== video && !other.muted) other.pause();
    }
  });
  motion.addEventListener("change", () => {
    if (motion.matches && automatic) {
      automatic = false;
      pause();
    }
  });
  const observer = new IntersectionObserver(
    ([entry]) => {
      if (entry.intersectionRatio < 0.2) {
        if (!video.matches(":fullscreen")) pause();
        return;
      }
      if (automatic && entry.intersectionRatio > 0.55) {
        video.muted = true;
        video.play().catch(() => {
          automatic = false;
        });
      }
    },
    { threshold: [0.2, 0.55] },
  );
  observer.observe(video);
}

for (const wrapper of document.querySelectorAll<HTMLElement>(".essay .table-scroll")) {
  const sync = () => {
    if (wrapper.scrollWidth > wrapper.clientWidth) wrapper.tabIndex = 0;
    else wrapper.removeAttribute("tabindex");
  };
  new ResizeObserver(sync).observe(wrapper);
}
