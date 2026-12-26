import { still } from "./still";

/** Draws a piece for one position of its handle, from 0 to 1. */
type Draw = (at: number) => void;

const clamp = (value: number) => Math.min(1, Math.max(0, value));
const mix = (from: number, to: number, at: number) => from + (to - from) * at;
const easeInOut = (at: number) => (at < 0.5 ? 4 * at ** 3 : 1 - (2 - 2 * at) ** 3 / 2);

/** Every cover is tossed over the front of the folder and lands behind it. */
function gather(piece: HTMLElement): Draw {
  const scene = piece.querySelector<HTMLElement>(".gather")!;
  const folder = piece.querySelector<HTMLElement>(".folder")!;
  const count = folder.querySelector("sup")!;
  const cards = [...piece.querySelectorAll<HTMLElement>(".loose")];
  const each = 0.5;

  return (at) => {
    const width = folder.offsetWidth;
    const height = folder.offsetHeight;
    const cardWidth = cards[0].offsetWidth;
    const cardHeight = cards[0].offsetHeight;
    const { offsetWidth: sceneWidth, offsetHeight: sceneHeight } = scene;
    const { offsetLeft: left, offsetTop: top } = folder;
    const full = (width * 0.82) / cardWidth;
    const thrown = cards.map((_, index) =>
      easeInOut(clamp((at - (index / (cards.length - 1)) * (1 - each)) / each)),
    );

    cards.forEach((card, index) => {
      const { x, y, lean } = card.dataset;
      const go = thrown[index];
      const back = Math.min(
        2,
        thrown.slice(index + 1).reduce((sum, one) => sum + one, 0),
      );
      const size = full * (1 - back * 0.06);
      const fromX = (Number(x) / 100) * sceneWidth - left;
      const fromY = (Number(y) / 100) * sceneHeight - top;
      const toX = width / 2;
      const toY = height * (0.23 - back * 0.07) + (cardHeight * size) / 2;
      const overX = mix(toX, fromX, 0.3);
      const overY = Math.min(fromY, -height * 0.34);
      const centerX = mix(mix(fromX, overX, go), mix(overX, toX, go), go);
      const centerY = mix(mix(fromY, overY, go), mix(overY, toY, go), go);

      card.style.transform = `translate(${centerX - cardWidth / 2}px, ${centerY - cardHeight / 2}px) rotate(${Number(lean) * (1 - go)}deg) scale(${mix(1, size, go)})`;
    });

    const total = String(thrown.filter((go) => go > 0.92).length);
    if (count.textContent !== total) count.textContent = total;
  };
}

for (const piece of document.querySelectorAll<HTMLElement>('[data-piece="xref"]')) {
  const handle = piece.querySelector("input");
  if (!handle) continue;
  const draw = gather(piece);
  let frame = 0;
  let interacted = false;

  const move = (at: number) => {
    handle.value = String(Math.round(at * 1000));
    piece.style.setProperty("--t", String(at));
    draw(at);
  };

  // Keyboard focus can scroll the slider into view before its intersection callback runs.
  const takeControl = () => {
    interacted = true;
    cancelAnimationFrame(frame);
  };

  /** Once, so the visitor sees what the handle does before touching it. */
  const demonstrate = () => {
    const start = performance.now();

    const step = (now: number) => {
      const at = clamp((now - start) / 2400);
      move(easeInOut(at));
      if (at < 1) frame = requestAnimationFrame(step);
    };

    frame = requestAnimationFrame(step);
  };

  handle.addEventListener("focus", takeControl);
  handle.addEventListener("pointerdown", takeControl);
  handle.addEventListener("input", () => {
    takeControl();
    move(Number(handle.value) / 1000);
  });
  new ResizeObserver(() => draw(Number(handle.value) / 1000)).observe(piece);

  if (still.matches) {
    move(1);
    continue;
  }

  move(0);
  new IntersectionObserver(
    ([entry], watcher) => {
      if (!entry.isIntersecting) return;
      watcher.disconnect();
      if (!interacted) demonstrate();
    },
    { threshold: 0.7 },
  ).observe(piece);
}
