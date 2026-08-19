import assert from "node:assert/strict";
import { chromium } from "playwright";

const baseUrl = process.env.LIVE_BASE_URL;
if (!baseUrl) throw new Error("Set LIVE_BASE_URL before running live audit.");

const forbidden = new RegExp(
  String.raw`\b(warran` + String.raw`ty|warran` + String.raw`ties|guaran` + String.raw`tee|guaran` + String.raw`teed|ca` + String.raw`rt|check` + String.raw`out|online pay` + String.raw`ment|add to ca` + String.raw`rt)\b|质` + String.raw`保|保` + String.raw`修|质量` + String.raw`保证`,
  "i",
);
const routes = ["/", "/products", "/products/thermal-oil-furnace-heater", "/news", "/contact", "/robots.txt", "/sitemap.xml"];

const browser = await chromium.launch({ headless: true });
try {
  const page = await browser.newPage({ viewport: { width: 1440, height: 1000 } });
  for (const route of routes) {
    const response = await page.goto(`${baseUrl}${route}`, { waitUntil: "networkidle", timeout: 60_000 });
    assert.ok(response?.ok(), `${route} returned ${response?.status()}`);
    const text = await page.locator("body").innerText();
    assert.equal(forbidden.test(text), false, `forbidden wording on ${route}`);
    console.log(`${route} ${response.status()} ${(await page.title()).slice(0, 80)}`);
  }

  await page.goto(`${baseUrl}/`, { waitUntil: "networkidle" });
  const icons = await page.locator('link[rel~="icon"], link[rel="apple-touch-icon"]').evaluateAll((nodes) =>
    nodes.map((node) => ({ rel: node.rel, href: node.href })),
  );
  assert.ok(icons.some((icon) => icon.href.includes("/favicon.png")), "favicon should use Rongdali logo asset");
  console.log(JSON.stringify({ icons }, null, 2));
} finally {
  await browser.close();
}
