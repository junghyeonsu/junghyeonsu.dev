const motion = matchMedia("(prefers-reduced-motion: reduce)");
const network = "connection" in navigator ? navigator.connection : undefined;
const saveData =
  network && typeof network === "object" && "saveData" in network && network.saveData;

function setUpScenes(root: HTMLElement) {
  const toggle = root.querySelector<HTMLButtonElement>(".motion");
  const label = toggle?.querySelector("span");
  const dialog = root.querySelector("dialog");
  const player = dialog?.querySelector("video");
  const title = dialog?.querySelector(".description-title");
  const text = dialog?.querySelector(".description-text");
  const source = dialog?.querySelector("a");
  const count = dialog?.querySelector(".count");
  if (!toggle || !label || !dialog || !player || !title || !text || !source || !count) return;

  const shots = [...root.querySelectorAll<HTMLAnchorElement>(".peek")];
  const previews = root.querySelectorAll<HTMLVideoElement>(".frame video");
  const visible = new Set<Element>();
  let paused = motion.matches || Boolean(saveData);
  let openShot = 0;

  // Only attach a media URL once a tile actually enters the viewport.
  function sync() {
    const enabled =
      !paused && !document.hidden && !document.querySelector("[data-scenes] dialog[open]");
    for (const video of previews) {
      if (!enabled || !visible.has(video) || video.closest("details:not([open])")) {
        video.pause();
        continue;
      }
      if (!video.hasAttribute("src") && video.dataset.src) video.src = video.dataset.src;
      if (video.paused) {
        video.muted = true;
        video.play().catch((error) => {
          // A browser can block silent autoplay. Keep the poster and let the reader opt in.
          if (error.name === "NotAllowedError" && !paused) setPaused(true);
        });
      }
    }
  }

  const setPaused = (next: boolean) => {
    paused = next;
    toggle.toggleAttribute("data-paused", next);
    label.textContent = next ? "모두 재생" : "모두 멈추기";
    sync();
  };
  const observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (entry.intersectionRatio >= 0.18) visible.add(entry.target);
        else visible.delete(entry.target);
      }
      sync();
    },
    { threshold: [0, 0.18] },
  );
  for (const video of previews) {
    video.addEventListener("playing", () => video.toggleAttribute("data-ready", true));
    video.addEventListener("error", () => video.removeAttribute("data-ready"));
    observer.observe(video);
  }
  setPaused(paused);
  toggle.hidden = false;
  toggle.addEventListener("click", () => setPaused(!paused));
  motion.addEventListener("change", () => {
    if (motion.matches) setPaused(true);
  });
  document.addEventListener("visibilitychange", sync);
  document.addEventListener("scene-player-change", sync);
  root.querySelector("details")?.addEventListener("toggle", sync);

  const show = (index: number) => {
    const available = shots.filter((link) => !link.closest("details:not([open])"));
    openShot = (index + available.length) % available.length;
    const shot = available[openShot];
    const image = shot.querySelector("img");
    const { by, work, subtitles, source: original } = shot.dataset;
    count.textContent = `${openShot + 1} / ${available.length}`;
    title.textContent = work ?? shot.dataset.title ?? "";
    text.textContent = image?.alt ?? "";
    source.hidden = !by || !original;
    if (by && original) {
      source.href = original;
      source.textContent = `${by}의 원본 보기 ↗`;
      source.setAttribute("aria-label", `${by}, ${work} 원본 보기. 새 탭에서 열림`);
    }
    player.setAttribute("aria-label", image?.alt ?? "");
    player.poster = image?.src ?? "";
    player.replaceChildren();
    player.src = shot.href;
    if (subtitles) {
      const track = document.createElement("track");
      track.kind = "captions";
      track.srclang = "ko";
      track.label = "한국어 요약";
      track.src = subtitles;
      track.default = true;
      player.append(track);
      track.track.mode = "showing";
    }
    if (!dialog.open) {
      dialog.showModal();
      document.dispatchEvent(new Event("scene-player-change"));
    }
    player.play().catch(() => {
      // Native controls remain available if the browser requires another tap.
    });
  };
  shots.forEach((shot, index) => {
    shot.setAttribute("aria-haspopup", "dialog");
    shot.addEventListener("click", (event) => {
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      show(index);
    });
  });
  for (const button of dialog.querySelectorAll<HTMLButtonElement>("[data-step]")) {
    button.addEventListener("click", () => show(openShot + Number(button.dataset.step)));
  }
  dialog.addEventListener("keydown", (event) => {
    if (event.target === player || event.altKey || event.ctrlKey || event.metaKey) return;
    if (!["ArrowLeft", "ArrowRight"].includes(event.key)) return;
    event.preventDefault();
    show(openShot + (event.key === "ArrowRight" ? 1 : -1));
  });
  dialog.querySelector("[data-close]")?.addEventListener("click", () => dialog.close());
  dialog.addEventListener("click", (event) => {
    if (event.target === dialog) dialog.close();
  });
  dialog.addEventListener("close", () => {
    // The previous close event can arrive after a different clip has opened.
    if (dialog.open) return;
    player.pause();
    player.replaceChildren();
    player.removeAttribute("src");
    player.removeAttribute("poster");
    player.load();
    document.dispatchEvent(new Event("scene-player-change"));
  });
}

for (const root of document.querySelectorAll<HTMLElement>("[data-scenes]")) setUpScenes(root);
