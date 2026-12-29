import assert from "node:assert/strict";
import { preview } from "astro";
import { chromium } from "playwright-core";

const server = await preview({ server: { host: "127.0.0.1", port: 0 }, logLevel: "error" });
const origin = `http://127.0.0.1:${server.server.address().port}`;

async function checkHidden(page) {
  const path = new URL(page.url()).pathname;
  const link = page.locator('a[href="#content"]');
  assert.equal(await link.count(), 1, path);
  assert.equal(await page.locator("main#content").count(), 1, path);

  // During a back swipe the viewport can expose the area above the document.
  const exposed = await link.evaluate((element) => {
    for (const offset of [0, 70, 130]) {
      document.body.style.transform = `translateY(${offset}px)`;
      const { x, y, width, height } = element.getBoundingClientRect();
      const hit = document.elementFromPoint(x + width / 2, y + height / 2);
      document.body.style.removeProperty("transform");
      if (element.contains(hit)) return true;
    }
    return false;
  });
  assert.equal(exposed, false, `${path} exposes the skip link on overscroll`);
  return link;
}

async function checkKeyboard(page, path) {
  await page.goto(path, { waitUntil: "domcontentloaded" });
  const link = await checkHidden(page);
  await page.keyboard.press("Tab");
  assert.ok(await link.evaluate((el) => el.matches(":focus-visible")), path);
  await link.click({ trial: true });
  await page.keyboard.press("Enter");
  await page.waitForURL("**/#content");
  assert.ok(await link.evaluate((el) => !el.matches(":focus")), path);
}

async function checkReaderBar(page) {
  await page.locator(".essay .prose").evaluate(async (article) => {
    await document.fonts.ready;
    article.scrollIntoView({ block: "end", behavior: "instant" });
  });
  const bounds = await page.locator(".reader-bar.stuck").evaluate((bar) => {
    const edges = (element) => {
      const { left, right } = element.getBoundingClientRect();
      return [Math.round(left), Math.round(right)];
    };
    return {
      // A stable scrollbar gutter can count toward clientWidth even when scrollbars are hidden.
      page: edges(document.documentElement),
      bar: edges(bar),
      progress: edges(bar.querySelector(".read-distance")),
      controls: edges(bar.querySelector(".reading-controls")),
      text: edges(document.querySelector(".essay .prose")),
    };
  });
  assert.deepEqual(bounds.bar, bounds.page, "The sticky bar must cover wide media");
  assert.deepEqual(bounds.progress, bounds.page, "Reading progress must reach both edges");
  assert.deepEqual(bounds.controls, bounds.text, "Reading controls must align with the text");
}

try {
  const browser = await chromium.launch({ channel: "chrome" });
  try {
    const page = await browser.newPage({ baseURL: origin });
    page.setDefaultTimeout(5000);
    await page.route("**/*", (route) =>
      new URL(route.request().url()).origin === origin ? route.continue() : route.abort(),
    );
    for (const width of [390, 1440]) {
      await page.setViewportSize({ width, height: 844 });
      await page.goto("/posts/taste-and-optimism/");
      await page.locator("header .signature").click();
      await page.waitForURL("/");
      await checkHidden(page);
      await page.goBack();
      await checkHidden(page);
      await checkReaderBar(page);
      for (const path of ["/", "/posts/taste-and-optimism/", "/portfolio/", "/en/projects/xref/"]) {
        await checkKeyboard(page, path);
      }
      console.log(`Skip links and reader bar OK at ${width}px`);
    }
  } finally {
    await browser.close();
  }
} finally {
  await server.stop();
}
