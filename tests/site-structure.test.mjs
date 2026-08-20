import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import path from "node:path";

const root = path.resolve(import.meta.dirname, "..");

const requiredRoutes = [
  "app/page.tsx",
  "app/products/page.tsx",
  "app/products/[slug]/page.tsx",
  "app/applications/page.tsx",
  "app/manufacturing/page.tsx",
  "app/quality/page.tsx",
  "app/about/page.tsx",
  "app/faq/page.tsx",
  "app/news/page.tsx",
  "app/news/[slug]/page.tsx",
  "app/contact/page.tsx",
  "app/not-found.tsx",
  "app/api/inquiries/route.ts",
];

for (const route of requiredRoutes) {
  assert.equal(existsSync(path.join(root, route)), true, `missing route ${route}`);
}

const dataPath = path.join(root, "lib/site-data.ts");
assert.equal(existsSync(dataPath), true, "missing site data");

const data = readFileSync(dataPath, "utf8");
assert.match(data, /label:\s*"Home"/, "navigation must include explicit Home label");
assert.match(data, /Jiangsu Rongdali Machinery Co\., Ltd\./, "company name must be Rongdali");
assert.match(data, /ceramic-heater-band/, "product detail slug missing");
assert.match(data, /thermal-oil-furnace-heater/, "thermal oil product missing");
assert.match(data, /supportedLocales\s*=\s*\["en"\]/, "English single-language launch expected");

const imageMatches = [...data.matchAll(/image:\s*"([^"]+)"/g)].map((match) => match[1]);
const uniqueImages = new Set(imageMatches);
assert.ok(imageMatches.length >= 9, "all product families should define a primary image");
assert.ok(uniqueImages.size >= 8, "product primary images should come from distinct customer assets");
assert.equal(
  imageMatches.filter((image) => image === "/assets/heater-products.jpg").length,
  0,
  "heater products must not all reuse the old generic catalog image",
);
