// Рендер постов в PNG 1080×1350.
// Запуск: NODE_PATH=$(npm root -g) node marketing/instagram/render.cjs [папка] [пост]
//   папка — куда класть картинки (по умолчанию marketing/instagram/out), внутри — по папке на пост;
//   пост  — только один пост, например p03.
const { chromium } = require("playwright");
const { mkdirSync } = require("node:fs");
const { join, resolve } = require("node:path");

const out = resolve(process.argv[2] ?? join(__dirname, "out"));
const only = process.argv[3];

(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 2400, height: 1600 }, deviceScaleFactor: 1 });
  await page.goto("file://" + join(__dirname, "posts.html"), { waitUntil: "networkidle" });
  await page.evaluate(() => document.fonts.ready);

  const ids = await page.$$eval("section.slide[id]", (els) => els.map((e) => e.id));
  for (const id of ids) {
    const [post, n] = id.split("-");
    if (only && post !== only) continue;
    mkdirSync(join(out, post), { recursive: true });
    const el = page.locator(`#${id}`);
    await el.scrollIntoViewIfNeeded();
    await el.screenshot({ path: join(out, post, `${n}.png`) });
  }
  console.log(`готово: ${ids.length} слайдов → ${out}`);
  await browser.close();
})();
