function mountBoard(desk: HTMLElement) {
  const en = document.documentElement.lang === "en";
  const grid = desk.querySelector<HTMLElement>(".scene-grid")!;
  const shots = [...grid.querySelectorAll<HTMLButtonElement>("[data-frame]")];
  const stage = desk.querySelector<HTMLElement>("[data-preview-frame]")!;
  const details = desk.querySelectorAll<HTMLImageElement>("img[data-detail]");
  const controls = desk.querySelector<HTMLElement>(".scene-control")!;
  const cursor = controls.querySelector("input")!;
  const arrows = [...controls.querySelectorAll<HTMLButtonElement>("button")];
  const flags = desk.querySelector<HTMLButtonElement>("[data-concerns]")!;
  const hint = desk.querySelector<HTMLElement>("[data-scene-review]")!;
  const jump = desk.querySelector<HTMLAnchorElement>("[data-scene-next]")!;
  const put = (selector: string, text: string) => {
    desk.querySelector<HTMLElement>(selector)!.textContent = text;
  };
  const last = shots.length - 1;
  let index = cursor.valueAsNumber;
  let previous = index;
  const alerts = shots.filter((s) => s.dataset.review).map((s) => Number(s.dataset.frame));
  const toggle = (on: boolean) => {
    flags.setAttribute("aria-pressed", String(on));
    grid.toggleAttribute("data-inspect", on);
  };

  function choose(n: number) {
    if (n < 0 || n > last) return;
    const before = shots[index];
    before.tabIndex = -1;
    before.setAttribute("aria-pressed", "false");
    index = n;
    const current = shots[n];
    const { at, time, name, kind, review } = current.dataset;
    if (!review) toggle(false);
    current.setAttribute("aria-pressed", "true");
    current.tabIndex = 0;
    cursor.valueAsNumber = n;
    cursor.ariaValueText = `${n + 1} / ${shots.length} · ${time} · ${name}`;
    stage.style.cssText = current.style.cssText;
    stage.ariaLabel = name!;
    for (const image of details) image.hidden = Number(image.dataset.detail) !== n;
    const end = Number(shots[n + 1]?.dataset.at ?? desk.dataset.duration);
    put(".screen-number b", String(n + 1));
    put("[data-scene-time]", time!);
    put("[data-scene-type]", kind!);
    put("[data-scene-length]", (end - Number(at)).toFixed(1) + (en ? "s" : "초"));
    put("[data-scene-label]", name!);
    hint.hidden = !review;
    hint.textContent = review ?? "";
    const clip = current.dataset.short;
    if (clip !== undefined) {
      jump.hash = "weekly";
      jump.dataset.clip = clip;
      put("[data-scene-next] span", en ? "Open weekly Shorts" : "주간 쇼츠에서 보기");
    } else {
      delete jump.dataset.clip;
      jump.hash = review ? "editor" : "materials";
      const openReview = en ? "Review example" : "주석 예시 보기";
      const openMaterials = en ? "Browse sources" : "자료 관리 보기";
      put("[data-scene-next] span", review ? openReview : openMaterials);
    }
    const flagged = grid.hasAttribute("data-inspect");
    arrows[0].disabled = !flagged && n === 0;
    arrows[1].disabled = !flagged && n === last;
  }
  flags.addEventListener("click", () => {
    if (grid.hasAttribute("data-inspect")) {
      toggle(false);
      choose(previous);
    } else {
      previous = index;
      toggle(true);
      choose(alerts[0]);
    }
  });
  for (const [n, button] of shots.entries()) {
    button.addEventListener("click", () => {
      choose(n);
      button.focus({ preventScroll: true });
    });
  }
  function move(direction: number) {
    if (grid.hasAttribute("data-inspect")) {
      choose(
        alerts[(alerts.indexOf(index) + Math.sign(direction) + alerts.length) % alerts.length],
      );
    } else {
      choose(Math.min(last, Math.max(0, index + direction)));
    }
  }
  grid.addEventListener("keydown", (e) => {
    const keys: Record<string, number> = {
      ArrowRight: 1,
      ArrowLeft: -1,
      ArrowUp: -8,
      ArrowDown: 8,
    };
    if (e.metaKey || e.altKey || e.ctrlKey) return;
    if (e.key === "Home" || e.key === "End") choose(e.key === "Home" ? 0 : last);
    else if (Object.hasOwn(keys, e.key)) move(keys[e.key]);
    else return;
    e.preventDefault();
    shots[index].focus({ preventScroll: true });
  });
  for (const button of arrows)
    button.addEventListener("click", () => move(Number(button.dataset.delta)));
  cursor.addEventListener("input", () => choose(cursor.valueAsNumber));
  grid.inert = false;
  controls.inert = false;
  flags.hidden = alerts.length === 0;
  choose(index);
}
const board = document.querySelector<HTMLElement>("[data-scenes]");
if (board) mountBoard(board);
