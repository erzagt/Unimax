// Рендер шаблонов постов в PNG.
// Запуск: NODE_PATH=$(npm root -g) node marketing/instagram/render.cjs [папка-для-картинок]
// Нужен Playwright (в облачной среде уже стоит: NODE_PATH=$(npm root -g)).
const { chromium } = require("playwright");
const { mkdirSync } = require("node:fs");
const { join, resolve } = require("node:path");

const here = __dirname;
const out = resolve(process.argv[2] ?? join(here, "out"));
mkdirSync(out, { recursive: true });

(async () => {
const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 2400, height: 1600 }, deviceScaleFactor: 1 });
await page.goto("file://" + join(here, "templates.html"), { waitUntil: "networkidle" });
await page.evaluate(() => document.fonts.ready);

const ids = await page.$$eval("section[id]", (els) => els.map((e) => e.id));
for (const id of ids) {
  await page.locator(`#${id}`).screenshot({ path: join(out, `${id}.png`) });
  console.log("✓", id);
}
await browser.close();
})();
