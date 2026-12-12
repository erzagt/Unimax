// Рендер слайдов коллабораций в PNG 1080×1350.
// Запуск: NODE_PATH=$(npm root -g) node marketing/instagram/collab/render.cjs [папка]
const { chromium } = require("playwright");
const { mkdirSync, readdirSync } = require("node:fs");
const { join, resolve } = require("node:path");

const out = resolve(process.argv[2] ?? join(__dirname, "out"));

(async () => {
  mkdirSync(out, { recursive: true });
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 1200, height: 2000 }, deviceScaleFactor: 1 });
  for (const file of readdirSync(__dirname).filter((f) => f.endsWith(".html"))) {
    await page.goto("file://" + join(__dirname, file), { waitUntil: "networkidle" });
    await page.evaluate(() => document.fonts.ready);
    for (const id of await page.$$eval("section.slide[id]", (els) => els.map((e) => e.id))) {
      await page.locator(`#${id}`).screenshot({ path: join(out, `${id}.png`) });
      console.log("→", join(out, `${id}.png`));
    }
  }
  await browser.close();
})();
