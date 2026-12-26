function initMode() {
  const button = document.querySelector<HTMLButtonElement>("[data-color-mode]");
  if (!button) return;
  const root = document.documentElement;
  const sync = () => button.setAttribute("aria-pressed", String(root.classList.contains("dark")));
  button.hidden = false;
  sync();
  button.addEventListener("click", () => {
    const dark = root.classList.toggle("dark");
    sync();
    try {
      localStorage.setItem("theme", dark ? "dark" : "light");
    } catch {
      /* Transient mode in private windows. */
    }
  });
}

type Entry = { title: string; href: string; tags: string; year: string };

function initSearch() {
  const dialog = document.querySelector<HTMLDialogElement>("#post-search");
  const input = dialog?.querySelector<HTMLInputElement>("input");
  const status = dialog?.querySelector('[role="status"]');
  const matches = dialog?.querySelector<HTMLElement>(".search-matches");
  const open = document.querySelector<HTMLButtonElement>("[data-open-search]");
  if (!dialog || !input || !matches || !status || !open) return;
  const entries: Entry[] = JSON.parse(dialog.dataset.posts ?? "[]");
  const en = document.documentElement.lang === "en";
  const normalize = (text: string) => text.toLowerCase().normalize("NFC").replace(/\s/g, "");
  function draw() {
    if (!input || !status || !matches) return;
    const words = input.value.trim().split(/\s+/).map(normalize);
    const results = entries.filter(({ title, tags, year }) =>
      words.every((w) => normalize(title + tags + year).includes(w)),
    );
    status.textContent = results.length
      ? en
        ? `${results.length} posts`
        : `글 ${results.length}편`
      : en
        ? "No posts found. Try another word."
        : "일치하는 글이 없어요. 다른 단어로 찾아보세요.";
    matches.replaceChildren(
      ...results.map(({ href, title, year }) => {
        const link = document.createElement("a");
        const time = document.createElement("time");
        link.href = href;
        time.textContent = year;
        link.append(title, time);
        return link;
      }),
    );
    matches.scrollTop = 0;
  }
  const show = () => {
    dialog.showModal();
    draw();
    input.focus();
    input.select();
  };
  open.hidden = false;
  open.addEventListener("click", show);
  input.addEventListener("input", draw);
  input.addEventListener("keydown", (event) => {
    if (event.isComposing) return;
    if (event.key === "Enter" || event.key === "ArrowDown") {
      event.preventDefault();
      const first = matches.querySelector("a");
      if (event.key === "Enter") first?.click();
      else first?.focus();
    }
  });
  matches.addEventListener("keydown", (e) => {
    if (!(e.target instanceof HTMLAnchorElement)) return;
    const next =
      e.key === "ArrowDown"
        ? e.target.nextElementSibling
        : e.key === "ArrowUp"
          ? (e.target.previousElementSibling ?? input)
          : null;
    if (next instanceof HTMLElement) {
      e.preventDefault();
      next.focus();
    }
  });
  dialog.addEventListener("click", (e) => {
    if (
      e.target === dialog ||
      (e.target instanceof Element && e.target.closest(".search-matches a"))
    )
      dialog.close();
  });
  document.addEventListener("keydown", (e) => {
    if (
      e.key !== "/" ||
      e.metaKey ||
      e.ctrlKey ||
      e.altKey ||
      e.isComposing ||
      document.querySelector("dialog[open]")
    )
      return;
    if (e.target instanceof Element && e.target.closest("input,textarea,select,[contenteditable]"))
      return;
    e.preventDefault();
    show();
  });
}

initMode();
initSearch();
