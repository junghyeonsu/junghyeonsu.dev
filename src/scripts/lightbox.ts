function initViewer() {
  const dialog = document.querySelector<HTMLDialogElement>("#photo-viewer");
  const viewer = dialog?.querySelector<HTMLElement>(".viewer-photo");
  const image = dialog?.querySelector<HTMLImageElement>("img");
  const title = dialog?.querySelector("p");
  const anchor = dialog?.querySelector("a");
  const toggle = dialog?.querySelector<HTMLButtonElement>("[data-zoom]");
  if (!dialog || !viewer || !image || !title || !anchor || !toggle) return;
  const buttons = dialog.querySelectorAll<HTMLButtonElement>("[data-step]");
  const en = document.documentElement.lang === "en";
  for (const img of document.querySelectorAll<HTMLImageElement>(
    ".prose figure > img, .prose > img",
  )) {
    if (img.closest("a,button,.comparison,.media-row")) continue;
    const opener = document.createElement("button");
    opener.type = "button";
    opener.className = "zoom-still";
    opener.dataset.zoomSrc = img.src;
    opener.dataset.zoomAlt = img.alt;
    opener.ariaLabel = (en ? "Enlarge image " : "사진 크게 보기 ") + img.alt;
    img.replaceWith(opener);
    opener.append(img);
  }
  const openers = [...document.querySelectorAll<HTMLElement>("[data-zoom-src]")];
  let items: HTMLElement[] = [];
  let returnTo: HTMLElement | undefined;
  let index = 0;
  const zoom = (on: boolean) => {
    const fullPage = viewer.classList.contains("full-page");
    const position = viewer.scrollTop / Math.max(1, viewer.scrollHeight - viewer.clientHeight);
    toggle.setAttribute("aria-pressed", String(on));
    viewer.classList.toggle("actual-size", on);
    viewer.scrollLeft = (viewer.scrollWidth - viewer.clientWidth) / 2;
    viewer.scrollTop = (viewer.scrollHeight - viewer.clientHeight) * (fullPage ? position : 0.5);
  };
  const show = (n: number) => {
    index = (n + items.length) % items.length;
    const source = items[index];
    anchor.href = image.src = source.dataset.zoomSrc ?? source.getAttribute("href") ?? "";
    image.alt = source.dataset.zoomAlt ?? "";
    viewer.classList.toggle("full-page", source.dataset.zoomSingle === "page");
    title.textContent = (items.length > 1 ? `${index + 1} / ${items.length}　` : "") + image.alt;
    for (const b of buttons) b.hidden = items.length < 2;
    zoom(false);
  };
  const singles = document.querySelectorAll<HTMLAnchorElement>("a[data-zoom-single]");
  for (const item of [...openers, ...singles]) {
    item.setAttribute("aria-haspopup", "dialog");
    item.addEventListener("click", (e) => {
      if (e.ctrlKey || e.metaKey || e.altKey || e.shiftKey) return;
      e.preventDefault();
      // A gallery can have its own sequence alongside the other images on the page.
      const track = item.closest("[data-zoom-track]");
      // Some galleries span several screens of text. Keep the reader’s place on close.
      returnTo = track?.getAttribute("data-zoom-return") === "opener" ? item : undefined;
      items = item.hasAttribute("data-zoom-single")
        ? [item]
        : openers.filter(
            (opener) =>
              opener.closest("[data-zoom-track]") === track && opener.getClientRects().length > 0,
          );
      show(items.indexOf(item));
      dialog.showModal();
      if (item.dataset.zoomSingle === "page") viewer.scrollTop = 0;
    });
  }
  dialog.addEventListener("close", () => {
    // A carousel can bring the last screen viewed into the same spot as its opener.
    const sameGroup = returnTo?.closest("[data-zoom-group]")?.contains(items[index]);
    const target = sameGroup ? items[index] : (returnTo ?? items[index]);
    if (target?.closest("[data-zoom-track]")) target.focus({ preventScroll: true });
    returnTo = undefined;
  });
  for (const button of buttons)
    button.addEventListener("click", () => show(index + Number(button.dataset.step)));
  dialog.addEventListener("click", (e) => {
    if (e.target === viewer || e.target === dialog) dialog.close();
    else if (e.target === image || e.target === toggle)
      zoom(!viewer.classList.contains("actual-size"));
  });
  dialog.addEventListener("keydown", (e) => {
    if (viewer.classList.contains("actual-size")) return;
    if (e.key === "ArrowRight" || e.key === "ArrowLeft") {
      e.preventDefault();
      show(index + (e.key === "ArrowLeft" ? -1 : 1));
    }
  });
  let start: Touch | undefined;
  viewer.addEventListener(
    "touchstart",
    (e) => {
      start = e.touches.length === 1 ? e.touches[0] : undefined;
    },
    { passive: true },
  );
  viewer.addEventListener("touchend", (e) => {
    if (
      start &&
      !viewer.classList.contains("actual-size") &&
      (window.visualViewport?.scale ?? 1) === 1
    ) {
      const dx = e.changedTouches[0].clientX - start.clientX,
        dy = e.changedTouches[0].clientY - start.clientY;
      if (Math.abs(dx) > 55 && Math.abs(dx) > Math.abs(dy) * 1.5) show(index + (dx < 0 ? 1 : -1));
    }
    start = undefined;
  });
}
initViewer();
