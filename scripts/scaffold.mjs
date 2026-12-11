#!/usr/bin/env node
/**
 * Create a build folder in one command: the next build number, the engine, a
 * starter page, BRIEF.md / BRAND.md stubs, an empty jobs.json, and a background
 * `npm i playwright-core` so verification is ready when you get there.
 *
 *   node scaffold.mjs                 film template (scrub video)
 *   node scaffold.mjs --light         light-motion template (no video, no key)
 *   node scaffold.mjs --name perkform use a name instead of the next number
 *
 * Prints the build folder path. Never overwrites an existing folder.
 */
import fs from "node:fs";
import path from "node:path";
import { spawn } from "node:child_process";
import { fileURLToPath } from "node:url";
import { paths } from "./workspace.mjs";

const HERE = path.dirname(fileURLToPath(import.meta.url));
const SKILL = path.resolve(HERE, "..");
const argv = process.argv.slice(2);
const arg = (n, d) => { const i = argv.indexOf(n); return i > -1 && argv[i + 1] ? argv[i + 1] : d; };
const LIGHT = argv.includes("--light");

const ws = paths();
const buildsDir = path.join(ws.builds ?? path.join(ws.root, "builds"));
fs.mkdirSync(buildsDir, { recursive: true });

let name = arg("--name", null);
if (!name) {
  const nums = fs.readdirSync(buildsDir).map((d) => parseInt(d, 10)).filter((n) => !isNaN(n));
  name = String((nums.length ? Math.max(...nums) : 0) + 1);
}
const dir = path.join(buildsDir, name);
if (fs.existsSync(dir)) { console.error(`build already exists: ${dir}`); process.exit(1); }
fs.mkdirSync(path.join(dir, "assets"), { recursive: true });
fs.mkdirSync(path.join(dir, "out"), { recursive: true });

for (const f of ["journey-scape.js", "journey-scape.css"]) {
  fs.copyFileSync(path.join(SKILL, "engine", f), path.join(dir, f));
}
fs.copyFileSync(path.join(SKILL, "references", LIGHT ? "template-light.html" : "template.html"), path.join(dir, "index.html"));

fs.writeFileSync(path.join(dir, "BRIEF.md"), `# BRIEF

(Self-authored, not interviewed: delete this line if the human answered.)

## Interview answers, verbatim
1. Vibe + references:
2. What it is, who for:
3. Scroll journey:
4. Must believe / next action / label:
5. Energy curve:
6. Feeling stage by stage + the ONE moment:
7. The thing no site does:
8. Range from premium-minimal:
9. One unbroken world or distinct scenes:
10. Assets they own:

## Route
(collage / device hero + tiles / typographic light-motion / generated world, and why the others lost)

## Feeling curve
(one line per act: emotion, then what on screen causes it)

## Peak
(the sentence a visitor would say to a friend, and which act)

## It's the site where ___

## Authored silence
`);
fs.writeFileSync(path.join(dir, "BRAND.md"), `# BRAND

- Mark:
- Type pair (display / text):
- Palette (canvas, surface, ink, ink-soft, accent, accent-ink):
- Voice:
- One recurring object:

Given by client vs proposed:
`);
fs.writeFileSync(path.join(dir, "jobs.json"), JSON.stringify({ preamble: "<one style preamble, reused verbatim>", jobs: [] }, null, 2) + "\n");

// Playwright install in the background; do not wait for it.
try {
  fs.writeFileSync(path.join(dir, "package.json"), JSON.stringify({ name: `journey-scape-build-${name}`, private: true }, null, 2));
  const child = spawn(process.platform === "win32" ? "npm.cmd" : "npm", ["i", "playwright-core", "--silent"], { cwd: dir, detached: true, stdio: "ignore" });
  child.on("error", () => {});
  child.unref();
} catch {}

console.log(dir);
