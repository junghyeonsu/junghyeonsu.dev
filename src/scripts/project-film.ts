// The film is optional. Until the link is activated, the page requests neither video.
function initFilm(link: HTMLAnchorElement, dialog: HTMLDialogElement) {
  const video = dialog.querySelector("video");
  const play = dialog.querySelector<HTMLButtonElement>(".toggle");
  const seek = dialog.querySelector<HTMLInputElement>("input");
  const elapsed = dialog.querySelector(".elapsed");
  const fullscreen = dialog.querySelector<HTMLButtonElement>(".fullscreen");
  const fallback = dialog.querySelector<HTMLAnchorElement>(".fallback");
  if (!video || !play || !seek || !elapsed || !fullscreen || !fallback) return;
  const playLabel = play.getAttribute("aria-label") ?? "";
  const pauseLabel = play.dataset.pause ?? "";
  const length = Number(seek.max);
  let frame = 0;

  const update = () => {
    const seconds = Math.floor(video.currentTime);
    const time = `${Math.floor(seconds / 60)}:${String(seconds % 60).padStart(2, "0")}`;
    if (seek.getAttribute("aria-valuetext") !== time) {
      elapsed.textContent = time;
      seek.setAttribute("aria-valuetext", time);
    }
    seek.valueAsNumber = video.currentTime;
    seek.style.setProperty("--position", `${(video.currentTime / length) * 100}%`);
  };

  const advance = () => {
    update();
    if (!video.paused) frame = requestAnimationFrame(advance);
  };

  const syncPlayback = () => {
    play.classList.toggle("playing", !video.paused);
    play.setAttribute("aria-label", video.paused ? playLabel : pauseLabel);
    cancelAnimationFrame(frame);
    advance();
  };

  const toggle = () => {
    if (!video.paused) return video.pause();
    video.play().catch((error) => {
      if (dialog.open && error.name !== "AbortError") fallback.hidden = false;
    });
  };

  // Choose once when opening. Rotating a phone during playback shouldn't restart the film.
  link.addEventListener("click", (event) => {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    const tall = matchMedia("(orientation: portrait)").matches;
    dialog.toggleAttribute("data-portrait", tall);
    fallback.hidden = true;
    fallback.href = tall && link.dataset.portrait ? link.dataset.portrait : link.href;
    dialog.showModal();
    video.src = fallback.href;
    toggle();
  });
  video.addEventListener("play", syncPlayback);
  video.addEventListener("pause", syncPlayback);
  video.addEventListener("seeked", update);
  video.addEventListener("click", toggle);
  video.addEventListener("error", () => {
    if (dialog.open) fallback.hidden = false;
  });
  play.addEventListener("click", toggle);
  seek.addEventListener("input", () => {
    video.currentTime = seek.valueAsNumber;
    update();
  });

  // Full-screen players use the browser's own controls, including on iPhones.
  if (document.fullscreenEnabled) {
    fullscreen.hidden = false;
    fullscreen.addEventListener("click", () => {
      video.controls = true;
      video.requestFullscreen().catch(() => {
        video.controls = false;
        fullscreen.hidden = true;
      });
    });
    video.addEventListener("fullscreenchange", () => {
      video.controls = document.fullscreenElement === video;
    });
  } else if (
    "webkitEnterFullscreen" in video &&
    typeof video.webkitEnterFullscreen === "function"
  ) {
    fullscreen.hidden = false;
    fullscreen.addEventListener("click", video.webkitEnterFullscreen.bind(video));
  }
  dialog.addEventListener("click", (event) => {
    if (event.target === dialog) dialog.close();
  });
  dialog.addEventListener("close", () => {
    video.pause();
    cancelAnimationFrame(frame);
    video.removeAttribute("src");
    video.load();
    update();
  });
}

const filmLink = document.querySelector<HTMLAnchorElement>(".play-film");
const film = document.querySelector<HTMLDialogElement>(".project-film");
if (filmLink && film) initFilm(filmLink, film);
