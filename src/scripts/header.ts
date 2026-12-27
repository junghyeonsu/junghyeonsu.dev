import type { SearchEntry } from "@/pages/post-search.json";
import { still } from "./still";

function initMode() {
  const button = document.querySelector<HTMLButtonElement>("[data-color-mode]");
  if (!button) return;
  const root = document.documentElement;
  const sync = () => button.setAttribute("aria-pressed", String(root.classList.contains("dark")));
  button.hidden = false;
  sync();
  const toggle = () => {
    const dark = root.classList.toggle("dark");
    sync();
    try {
      localStorage.setItem("theme", dark ? "dark" : "light");
    } catch {
      /* Transient mode in private windows. */
    }
  };
  button.addEventListener("click", () => {
    if (still.matches || !document.startViewTransition) toggle();
    else document.startViewTransition(toggle);
  });
}

const normalize = (text: string) => text.toLowerCase().normalize("NFC").replace(/\s/g, "");

function matchRow({ title, href, image, year, tags }: SearchEntry, words: string[], en: boolean) {
  const link = document.createElement("a");
  link.href = href;
  link.lang = href.startsWith("/en/") ? "en" : "ko";
  if (image) {
    const cover = new Image(40, 30);
    cover.alt = "";
    cover.loading = "lazy";
    cover.src = image;
    link.append(cover);
  }
  const label = document.createElement("span");
  // Only mark literal matches. A search may also match a year or a topic.
  const ranges = words
    .map((word) => ({ start: title.toLowerCase().indexOf(word), length: word.length }))
    .filter((part) => part.start >= 0)
    .sort((a, b) => a.start - b.start || b.length - a.length);
  let cursor = 0;
  for (const { start, length } of ranges) {
    if (start < cursor) continue;
    const mark = document.createElement("mark");
    mark.textContent = title.slice(start, start + length);
    label.append(title.slice(cursor, start), mark);
    cursor = start + length;
  }
  label.append(title.slice(cursor));
  const tag = tags.find(([ko, slug]) =>
    words.some(
      (word) =>
        !normalize(title).includes(word) &&
        [ko, slug].some((value) => normalize(value).includes(word)),
    ),
  );
  if (tag) {
    const topic = document.createElement("small");
    topic.textContent = en ? tag[1].replaceAll("-", " ") : tag[0];
    label.append(topic);
  }
  const time = document.createElement("time");
  time.textContent = year;
  link.append(label, time);
  return link;
}

function initSearch() {
  const dialog = document.querySelector<HTMLDialogElement>("#post-search");
  const input = dialog?.querySelector<HTMLInputElement>("input");
  const status = dialog?.querySelector('[role="status"]');
  const matches = dialog?.querySelector<HTMLElement>(".search-matches");
  const open = document.querySelector<HTMLButtonElement>("[data-open-search]");
  if (!dialog || !input || !matches || !status || !open) return;
  const en = document.documentElement.lang === "en";
  let entries: (SearchEntry & { text: string })[] | undefined;
  let loading = false;
  const draw = () => {
    if (!entries) return;
    const words = input.value.toLowerCase().normalize("NFC").match(/\S+/g) ?? [];
    const results = entries.filter(({ text }) => words.every((word) => text.includes(word)));
    status.textContent = results.length
      ? en
        ? `${results.length} ${results.length === 1 ? "post" : "posts"}`
        : `글 ${results.length}편`
      : en
        ? "No posts found. Try another word."
        : "일치하는 글이 없어요. 다른 단어로 찾아보세요.";
    matches.replaceChildren(...results.map((entry) => matchRow(entry, words, en)));
    matches.scrollTop = 0;
  };
  // Prepare on intent, without shipping the entire archive inside every article.
  const prepare = async () => {
    if (entries || loading) return;
    loading = true;
    status.textContent = en ? "Loading posts…" : "글을 불러오고 있어요.";
    try {
      const response = await fetch("/post-search.json");
      if (!response.ok) throw new Error("Search index unavailable");
      const data: SearchEntry[] = await response.json();
      entries = data.map((post) => ({
        ...post,
        text: [post.title, ...post.tags.flat(), post.year].map(normalize).join(" "),
      }));
      if (en)
        entries.sort(
          (a, b) => Number(b.href.startsWith("/en/")) - Number(a.href.startsWith("/en/")),
        );
      if (dialog.open) draw();
    } catch {
      status.textContent = en
        ? "Couldn’t load posts. Reopen search to try again."
        : "글을 불러오지 못했어요. 검색을 다시 열어 주세요.";
    } finally {
      loading = false;
    }
  };
  // On mobile the keyboard can cover part of the layout viewport.
  const viewport = window.visualViewport;
  const fit = () => {
    if (viewport) dialog.style.setProperty("--available", `${viewport.height}px`);
  };
  dialog.addEventListener("close", () => viewport?.removeEventListener("resize", fit));
  const show = () => {
    fit();
    viewport?.addEventListener("resize", fit);
    dialog.showModal();
    if (entries) draw();
    else void prepare();
    input.focus();
    input.select();
  };
  open.hidden = false;
  open.addEventListener("pointerenter", prepare, { once: true });
  open.addEventListener("focus", prepare, { once: true });
  open.addEventListener("click", show);
  dialog.querySelector("[data-reset-query]")?.addEventListener("click", () => {
    input.value = "";
    input.focus();
    draw();
  });
  input.addEventListener("input", draw);
  input.addEventListener("keydown", (event) => {
    if (event.isComposing || event.keyCode === 229) return;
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
    const shortcut = e.metaKey || e.ctrlKey ? e.key.toLowerCase() === "k" : e.key === "/";
    if (
      !shortcut ||
      e.altKey ||
      e.shiftKey ||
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
