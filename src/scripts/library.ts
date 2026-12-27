// All the text in this example ships with the page. Searching never contacts a library.
function initLibrary(root: HTMLElement) {
  const folders = root.querySelector<HTMLElement>("#folders");
  const grid = root.querySelector<HTMLElement>(".results-grid");
  const heading = root.querySelector<HTMLElement>(".results-head h2");
  const search = root.querySelector<HTMLInputElement>('input[type="search"]');
  const all = root.querySelector<HTMLButtonElement>("[data-collections]");
  const refs = root.querySelector<HTMLButtonElement>("[data-references]");
  const back = root.querySelector<HTMLButtonElement>("[data-back]");
  const empty = root.querySelector<HTMLElement>(".door-empty");
  const status = root.querySelector<HTMLElement>('[role="status"]');
  if (!folders || !grid || !heading || !search || !all || !refs || !back || !empty || !status)
    return;

  const en = document.documentElement.lang === "en";
  const title = heading.textContent ?? "";
  const normalize = (text: string) => text.normalize("NFC").toLowerCase().trim();
  const cards = Array.from(grid.querySelectorAll<HTMLElement>(".library-ref"), (el) => ({
    el,
    folder: el.dataset.in,
    text: normalize([el.dataset.in, el.dataset.about, el.textContent].join(" ")),
  }));
  // Clearing a search returns to the same collection or tab.
  let origin = all;
  const show = () => {
    const query = normalize(search.value);
    const home = !query && origin === all;
    folders.inert = !home;
    all.setAttribute("aria-pressed", String(home));
    refs.setAttribute("aria-pressed", String(!home));
    grid.scrollTop = 0;
    if (home) {
      status.textContent = "";
      return;
    }
    const words = query.split(/\s+/);
    const folder = origin.dataset.folder;
    let matches = 0;
    for (const card of cards) {
      card.el.hidden = query
        ? !words.every((word) => card.text.includes(word))
        : !!folder && folder !== card.folder;
      if (!card.el.hidden) matches++;
    }
    const count = en
      ? `${matches} ${matches === 1 ? "result" : "results"}`
      : `검색 결과 ${matches}개`;
    heading.textContent = query ? count : folder || title;
    status.textContent = query ? count : heading.textContent;
    grid.toggleAttribute("data-single", matches === 1);
    empty.hidden = matches !== 0;
  };

  const open = (button: HTMLButtonElement) => {
    search.value = "";
    origin = button;
    show();
  };
  const reset = () => {
    const previous = origin.dataset.folder ? origin : all;
    open(all);
    previous.focus({ preventScroll: true });
    previous.scrollIntoView({ block: "nearest", behavior: "instant" });
  };
  for (const button of folders.querySelectorAll<HTMLButtonElement>("[data-folder]")) {
    button.addEventListener("click", () => {
      open(button);
      back.focus({ preventScroll: true });
      if (root.getBoundingClientRect().top < 0) root.scrollIntoView({ behavior: "instant" });
    });
  }
  all.addEventListener("click", () => open(all));
  refs.addEventListener("click", () => open(refs));
  back.addEventListener("click", reset);
  empty.querySelector("button")?.addEventListener("click", reset);
  search.addEventListener("input", show);
  root.addEventListener("keydown", (event) => {
    if (event.key !== "Escape" || event.isComposing) return;
    event.preventDefault();
    if (search.value) {
      open(origin);
      search.focus();
    } else if (folders.inert) reset();
    else search.blur();
  });
  document.addEventListener("keydown", (event) => {
    if (
      event.key.toLowerCase() !== "k" ||
      !(event.metaKey || event.ctrlKey) ||
      document.querySelector("dialog[open]")
    )
      return;
    const { top, bottom } = root.getBoundingClientRect();
    if (bottom <= 0 || top >= innerHeight) return;
    event.preventDefault();
    if (top < 0 || top > innerHeight / 2) root.scrollIntoView({ behavior: "instant" });
    search.focus({ preventScroll: true });
    search.select();
  });
}

const library = document.querySelector<HTMLElement>(".library-preview");
if (library) initLibrary(library);
