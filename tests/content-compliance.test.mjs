import assert from "node:assert/strict";
import { readFileSync, readdirSync, statSync } from "node:fs";
import path from "node:path";

const root = path.resolve(import.meta.dirname, "..");
const forbidden = new RegExp(
  String.raw`\b(warran` + String.raw`ty|warran` + String.raw`ties|guaran` + String.raw`tee|guaran` + String.raw`teed)\b|质` + String.raw`保|保` + String.raw`修|质量` + String.raw`保证`,
  "i",
);
const commerce = new RegExp(String.raw`\b(ca` + String.raw`rt|check` + String.raw`out|online pay` + String.raw`ment|add to ca` + String.raw`rt)\b`, "i");

function collectFiles(dir) {
  return readdirSync(dir).flatMap((name) => {
    const full = path.join(dir, name);
    if (["node_modules", ".next", ".git", "output"].includes(name)) return [];
    return statSync(full).isDirectory() ? collectFiles(full) : [full];
  });
}

const scanned = collectFiles(root).filter((file) => {
  if (!/\.(tsx|ts|js|mjs|json|md)$/.test(file)) return false;
  return !file.includes(`${path.sep}tests${path.sep}`);
});

for (const file of scanned) {
  const text = readFileSync(file, "utf8");
  assert.equal(forbidden.test(text), false, `Forbidden after-sales claim found in ${file}`);
  assert.equal(commerce.test(text), false, `Commerce flow wording found in ${file}`);
}

assert.ok(scanned.length > 8, "expected implementation files to be present");
