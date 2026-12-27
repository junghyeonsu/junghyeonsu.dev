import { still } from "./still";

function initCut(cut: HTMLElement) {
  const stage = cut.querySelector<HTMLElement>(".cut-stage")!;
  const portrait = cut.querySelector<HTMLButtonElement>("button[data-portrait]")!;
  const hint = stage.querySelector<HTMLElement>(".cut-hint")!;
  const cards = [...stage.querySelectorAll("button")];
  const titles = cards.map((card) => card.querySelector("img")!.alt);
  const list = cut.querySelector("ol")!;
  const original = [...list.querySelectorAll("li")];
  const order = [...original];
  const status = cut.querySelector<HTMLElement>('[role="status"]')!;
  const track = cut.querySelector<HTMLElement>(".cut-track")!;
  const strips = [...track.querySelectorAll("span")];
  const slider = track.querySelector("input")!;
  const clock = cut.querySelector<HTMLElement>(".cut-time span")!;
  const play = cut.querySelector<HTMLButtonElement>("[data-play]")!;
  const reset = cut.querySelector<HTMLButtonElement>("[data-revert]")!;
  const pace = cut.querySelector<HTMLLabelElement>(".cut-length")!;
  const hold = pace.querySelector("input")!;
  const value = pace.querySelector("b")!;
  const total = cut.querySelector<HTMLElement>(".cut-time span + span")!;
  const fps = Number(cut.dataset.fps);
  const sources = cut.querySelectorAll<HTMLAnchorElement>("[data-credit]");
  const number = cut.querySelector<HTMLElement>("[data-clip-number]")!;
  const originalFrames = (row: HTMLLIElement) => Number(row.dataset.frames);
  const lengths = new Map(original.map((row) => [row, originalFrames(row)]));
  const starts = new Map<HTMLLIElement, number>();
  let duration = 0;
  const time = (f: number) =>
    `${Math.floor(f / fps / 60)}:${String(Math.floor(f / fps) % 60).padStart(2, "0")}`;
  const seconds = (f: number) => `${(f / fps).toFixed(2)}${hold.dataset.unit}`;
  let frame = 0;
  let elapsed = 0;
  let current: HTMLLIElement | undefined;

  // Reordering keeps each clip's own hold. The handles, filmstrip and seek control
  // all use this table, including when an edit lands exactly on a cut.
  function retime() {
    let offset = 0;
    order.forEach((row, i) => {
      starts.set(row, offset);
      const length = lengths.get(row)!;
      row.querySelector("small")!.textContent = `${time(offset)} · ${seconds(length)}`;
      const strip = strips[Number(row.dataset.shot)];
      strip.style.flexGrow = String(length);
      strip.style.order = String(i);
      offset += length;
    });
    duration = offset;
    total.textContent = ` / ${time(duration)}`;
    slider.max = String(duration);
    reset.disabled = order.every(
      (row, i) => row === original[i] && lengths.get(row) === originalFrames(row),
    );
  }

  function describe() {
    const shot = Number(stage.dataset.active);
    hint.dataset.state = play.dataset.state;
    cards.forEach((card, i) => {
      const action = i === shot ? play.ariaLabel : time(starts.get(original[i])!);
      card.ariaLabel = `${titles[i]} · ${action}`;
    });
  }

  function seek(position: number) {
    elapsed = Math.min(duration, position);
    slider.valueAsNumber = elapsed;
    track.style.setProperty("--cursor", `${(elapsed / duration) * 100}%`);
    const timestamp = time(elapsed);
    const index = order.findLastIndex((row) => starts.get(row)! <= elapsed);
    const shot = order[index];
    const changed = current !== shot;
    // Let the last part of each shot play without a caption.
    const remaining = starts.get(shot)! + lengths.get(shot)! - elapsed;
    stage.toggleAttribute("data-rest", remaining <= Math.min(fps * 0.8, lengths.get(shot)! * 0.25));
    if (changed) {
      current = shot;
      stage.dataset.active = shot.dataset.shot;
      hold.valueAsNumber = lengths.get(shot)!;
      value.textContent = seconds(hold.valueAsNumber);
      number.textContent = String(index + 1).padStart(2, "0");
      // Scroll only this list. Playback must never move the surrounding page.
      const y = shot.offsetTop - list.scrollTop;
      if (y < 0 || y + shot.offsetHeight > list.clientHeight) {
        list.scrollTop = shot.offsetTop - (list.clientHeight - shot.offsetHeight) / 2;
      }
      hold.setAttribute(
        "aria-valuetext",
        `${titles[Number(shot.dataset.shot)]} · ${value.textContent}`,
      );
      order.forEach((row, i) => {
        if (row === shot) row.setAttribute("aria-current", "true");
        else row.removeAttribute("aria-current");
        const card = cards[Number(row.dataset.shot)];
        const distance = (i - index + order.length) % order.length;
        card.dataset.place = String(distance === order.length - 1 ? -1 : distance);
        sources[Number(row.dataset.shot)].hidden = row !== shot;
        strips[Number(row.dataset.shot)].toggleAttribute("data-on", row === shot);
      });
    }
    if (changed || clock.textContent !== timestamp) {
      clock.textContent = timestamp;
      const title = titles[Number(shot.dataset.shot)];
      slider.ariaValueText = `${timestamp} / ${time(duration)} · ${title}`;
    }
    if (!frame) {
      const ended = elapsed >= duration;
      play.dataset.state = ended ? "ended" : "paused";
      play.ariaLabel = ended ? play.dataset.replay! : play.dataset.play!;
    }
    if (changed || !frame) describe();
  }

  function pause(position = elapsed) {
    cancelAnimationFrame(frame);
    frame = 0;
    seek(position);
  }

  portrait.addEventListener("click", () => {
    const active = !stage.hasAttribute("data-portrait");
    stage.toggleAttribute("data-portrait", active);
    portrait.setAttribute("aria-pressed", String(active));
    const transport = portrait.getBoundingClientRect();
    if (transport.bottom > window.innerHeight || stage.getBoundingClientRect().top < 0) {
      stage.scrollIntoView({ block: "center", behavior: "instant" });
    }
  });

  play.addEventListener("click", () => {
    if (frame) return pause();
    if (elapsed === duration) seek(0);
    play.ariaLabel = play.dataset.pause!;
    play.dataset.state = "playing";
    describe();
    const start = performance.now() - (elapsed * 1000) / fps;
    function tick(now: number) {
      const next = Math.floor(((now - start) * fps) / 1000);
      if (next >= duration) return pause(duration);
      seek(Math.max(0, next));
      frame = requestAnimationFrame(tick);
    }
    frame = requestAnimationFrame(tick);
  });
  slider.addEventListener("input", () => pause(slider.valueAsNumber));
  slider.addEventListener("pointerdown", () => pause());
  hold.addEventListener("pointerdown", () => pause());
  hold.addEventListener("input", () => {
    if (!current) return;
    const shot = current;
    lengths.set(shot, hold.valueAsNumber);
    retime();
    current = undefined;
    pause(starts.get(shot)!);
  });

  document.querySelector("[data-scene-next]")?.addEventListener("click", (event) => {
    const link = event.currentTarget as HTMLAnchorElement;
    const row = original[Number(link.dataset.clip)];
    if (row) pause(starts.get(row)!);
  });

  // Tap a side shot to cue it, or tap the center to play the current cut.
  let start: PointerEvent | undefined;
  let swiped = false;
  stage.addEventListener("pointerdown", (event) => {
    if (!event.isPrimary || event.button !== 0) return;
    start = event;
    swiped = false;
  });
  stage.addEventListener("pointercancel", () => {
    start = undefined;
  });
  stage.addEventListener("pointerup", (event) => {
    if (!start || start.pointerId !== event.pointerId) return;
    const dx = event.clientX - start.clientX;
    const dy = event.clientY - start.clientY;
    start = undefined;
    if (!current || Math.abs(dx) < 44 || Math.abs(dx) < Math.abs(dy) * 1.5) return;
    swiped = true;
    const index = (order.indexOf(current) + (dx < 0 ? 1 : -1) + order.length) % order.length;
    pause(starts.get(order[index])!);
  });
  cards.forEach((card, index) => {
    card.addEventListener("click", (event) => {
      if (swiped && event.detail) return;
      if (original[index] === current) play.click();
      else pause(starts.get(original[index])!);
    });
  });

  // Keep DOM, reading order, filmstrip, and playback in the same sequence.
  const positions = () => order.map((row) => row.getBoundingClientRect().top);
  function settle(before: number[]) {
    if (still.matches) return;
    for (const row of order) {
      for (const animation of row.getAnimations()) {
        if (animation.id === "move-shot") animation.cancel();
      }
    }
    const after = positions();
    order.forEach((row, i) => {
      const top = before[i] - after[i];
      if (top) {
        row.animate([{ transform: `translateY(${top}px)` }, { transform: "none" }], {
          id: "move-shot",
          duration: 275,
          easing: "cubic-bezier(.22,1,.36,1)",
        });
      }
    });
  }
  function reorder(focus: HTMLButtonElement, before = positions()) {
    const targetRow = focus.closest("li") ?? order[0];
    list.append(...order);
    settle(before);
    retime();
    order.forEach((row, i) => {
      for (const move of row.querySelectorAll<HTMLButtonElement>("[data-move]")) {
        move.disabled = !order[i + Number(move.dataset.move)];
      }
    });
    current = undefined;
    pause(starts.get(targetRow)!);
    const target = focus.disabled
      ? (focus.closest("li") ?? order[0]).querySelector<HTMLButtonElement>(".shot-skip")!
      : focus;
    target.focus({ preventScroll: true });
    status.textContent = `${order.indexOf(targetRow) + 1} / ${order.length} · ${titles[Number(targetRow.dataset.shot)]}`;
  }

  // Move only the visual rows while dragging. Dropping commits the same edit as
  // the arrow buttons, so an interrupted touch never changes the cut.
  for (const row of order) {
    const skip = row.querySelector<HTMLButtonElement>(".shot-skip")!;
    const handle = row.querySelector<HTMLElement>(".shot-handle")!;
    let dragged = false;
    skip.addEventListener("click", (event) => {
      if (!dragged || !event.detail) pause(starts.get(row)!);
    });
    skip.addEventListener("pointerdown", (event) => {
      if (!event.isPrimary || event.button !== 0) return;
      dragged = false;
      if (!(event.target instanceof Node && handle.contains(event.target))) return;
      const from = order.indexOf(row);
      const tops = positions();
      const events = new AbortController();
      const { signal } = events;
      let to = from;
      skip.setPointerCapture(event.pointerId);
      skip.addEventListener(
        "pointermove",
        (move) => {
          if (move.pointerId !== event.pointerId) return;
          const delta = move.clientY - event.clientY;
          if (!dragged) {
            if (Math.abs(delta) < 5) return;
            dragged = true;
            pause();
            row.classList.add("dragging");
          }
          const top = Math.max(tops[0], Math.min(tops[tops.length - 1], tops[from] + delta));
          to = tops.reduce(
            (best, y, i) => (Math.abs(y - top) < Math.abs(tops[best] - top) ? i : best),
            from,
          );
          order.forEach((item, i) => {
            const slot = i > from && i <= to ? i - 1 : i < from && i >= to ? i + 1 : i;
            item.style.translate = `0 ${(i === from ? top : tops[slot]) - tops[i]}px`;
          });
        },
        { signal },
      );
      const finish = (commit: boolean) => {
        events.abort();
        if (!dragged) return;
        if (commit) {
          order.splice(from, 1);
          order.splice(to, 0, row);
        }
        const before = positions();
        row.classList.remove("dragging");
        for (const item of order) item.style.removeProperty("translate");
        if (commit && from !== to) reorder(skip, before);
        else settle(before);
      };
      skip.addEventListener("pointerup", () => finish(true), { signal });
      skip.addEventListener("pointercancel", () => finish(false), { signal });
      skip.addEventListener("lostpointercapture", () => finish(false), { signal });
      window.addEventListener("blur", () => finish(false), { signal });
      window.addEventListener(
        "keydown",
        (key) => {
          if (key.key === "Escape") finish(false);
        },
        { signal },
      );
    });
    for (const move of row.querySelectorAll<HTMLButtonElement>("[data-move]")) {
      move.addEventListener("click", () => {
        const i = order.indexOf(row);
        const j = i + Number(move.dataset.move);
        [order[i], order[j]] = [order[j], order[i]];
        reorder(move);
      });
    }
  }
  reset.addEventListener("click", () => {
    order.splice(0, order.length, ...original);
    for (const row of order) lengths.set(row, originalFrames(row));
    list.scrollTop = 0;
    reorder(reset);
  });
  new IntersectionObserver(([entry]) => {
    if (!entry.isIntersecting && frame) pause();
  }).observe(stage);
  document.addEventListener("visibilitychange", () => {
    if (document.hidden) pause();
  });
  for (const part of cut.querySelectorAll<HTMLElement>("[inert]")) part.inert = false;
  pace.hidden = false;
  retime();
  seek(0);
}

const room = document.querySelector<HTMLElement>("[data-cut]");
if (room) initCut(room);
