import assert from "node:assert/strict";
import { chromium } from "playwright";

const baseUrl = process.env.AUDIT_BASE_URL || "http://127.0.0.1:3101";
const forbidden = new RegExp(
  String.raw`\b(warran` + String.raw`ty|warran` + String.raw`ties|guaran` + String.raw`tee|guaran` + String.raw`teed|ca` + String.raw`rt|check` + String.raw`out|online pay` + String.raw`ment|add to ca` + String.raw`rt)\b|质` + String.raw`保|保` + String.raw`修|质量` + String.raw`保证`,
  "i",
);

const routes = [
  "/",
  "/products",
  "/products/drying-equipment",
  "/products/powder-separation-equipment",
  "/products/dust-collection-equipment",
  "/products/ceramic-heater-band",
  "/products/cast-aluminum-heater",
  "/products/electric-heater",
  "/products/air-duct-heater",
  "/products/pipeline-air-heater",
  "/products/thermal-oil-furnace-heater",
  "/applications",
  "/manufacturing",
  "/quality",
  "/projects",
  "/news",
  "/about",
  "/faq",
  "/contact",
];

const browser = await chromium.launch({ headless: true });

try {
  for (const viewport of [
    { width: 1440, height: 1000 },
    { width: 390, height: 844 },
  ]) {
    const page = await browser.newPage({ viewport });
    const consoleErrors = [];
    page.on("console", (message) => {
      if (message.type() === "error") consoleErrors.push(message.text());
    });

    for (const route of routes) {
      const response = await page.goto(`${baseUrl}${route}`, { waitUntil: "networkidle" });
      assert.ok(response?.ok(), `${route} returned ${response?.status()}`);

      await page.evaluate(async () => {
        for (let y = 0; y < document.body.scrollHeight; y += 650) {
          window.scrollTo(0, y);
          await new Promise((resolve) => setTimeout(resolve, 40));
        }
        window.scrollTo(0, 0);
      });

      const bodyText = await page.locator("body").innerText();
      assert.equal(forbidden.test(bodyText), false, `forbidden wording on ${route}`);

      const h1Count = await page.locator("h1").count();
      assert.equal(h1Count, 1, `${route} should have exactly one h1`);

      const brokenImages = await page.locator("img").evaluateAll((images) =>
        images
          .map((image) => ({ alt: image.alt, complete: image.complete, width: image.naturalWidth, height: image.naturalHeight }))
          .filter((image) => !image.complete || image.width < 1 || image.height < 1),
      );
      assert.deepEqual(brokenImages, [], `${route} has broken images`);
    }

    assert.deepEqual(consoleErrors, [], `browser console errors at ${viewport.width}px`);
    await page.close();
  }

  const mobile = await browser.newPage({ viewport: { width: 390, height: 844 } });
  await mobile.goto(`${baseUrl}/`, { waitUntil: "networkidle" });
  await mobile.getByLabel("Toggle navigation").click();
  await mobile.getByRole("navigation").getByRole("link", { name: "News" }).click();
  await mobile.waitForURL("**/news");
  await mobile.close();

  const apiPage = await browser.newPage();
  const robots = await apiPage.goto(`${baseUrl}/robots.txt`);
  assert.ok(robots?.ok(), "robots.txt must return 200");
  const robotsText = await apiPage.locator("body").innerText();
  assert.match(robotsText, /Disallow: \/admin\//, "robots must disallow admin");

  const sitemap = await apiPage.goto(`${baseUrl}/sitemap.xml`);
  assert.ok(sitemap?.ok(), "sitemap.xml must return 200");
  const sitemapText = await apiPage.locator("body").innerText();
  assert.match(sitemapText, /\/products\/thermal-oil-furnace-heater/, "sitemap must include product details");
  assert.match(sitemapText, /\/news/, "sitemap must include news empty-state list");
  await apiPage.close();
} finally {
  await browser.close();
}
