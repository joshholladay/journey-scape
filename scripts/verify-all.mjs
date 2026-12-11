#!/usr/bin/env node
/**
 * Run the three verification passes (desktop, mobile, reduced-motion) at the
 * same time instead of one after another.
 *
 *   node verify-all.mjs --url http://localhost:4500            iteration (fast)
 *   node verify-all.mjs --url http://localhost:4500 --final    sign-off (2x, 6 per act, contrast)
 *
 * Output: lab/shots, lab/mobile, lab/reduced (override the parent with --out).
 * Each pass runs in its own browser process, so wall time is the slowest pass,
 * not the sum of all three. Run from the build project (playwright-core lives there).
 */
import path from "node:path";
import { spawn } from "node:child_process";
import { fileURLToPath } from "node:url";

const HERE = path.dirname(fileURLToPath(import.meta.url));
const argv = process.argv.slice(2);
const arg = (n, d) => { const i = argv.indexOf(n); return i > -1 && argv[i + 1] ? argv[i + 1] : d; };
const FINAL = argv.includes("--final");
const url = arg("--url", "http://localhost:4500");
const out = arg("--out", "lab");

const base = FINAL ? ["--dpr", "2", "--per-act", "6"] : ["--fast"];
const passes = [
  { name: "desktop", args: ["--out", path.join(out, "shots")] },
  { name: "mobile",  args: ["--out", path.join(out, "mobile"), "--width", "390", "--height", "844"] },
  { name: "reduced", args: ["--out", path.join(out, "reduced"), "--reduced-motion"] },
];

const t0 = Date.now();
const results = await Promise.all(passes.map((p) => new Promise((resolve) => {
  const child = spawn(process.execPath, [path.join(HERE, "shoot.mjs"), "--url", url, ...base, ...p.args], { stdio: ["ignore", "pipe", "pipe"] });
  let buf = "";
  child.stdout.on("data", (d) => (buf += d));
  child.stderr.on("data", (d) => (buf += d));
  child.on("close", (code) => resolve({ ...p, code, buf }));
})));

for (const r of results) {
  console.log(`\n===== ${r.name} (exit ${r.code}) =====\n${r.buf.trim()}`);
}
console.log(`\nall passes done in ${((Date.now() - t0) / 1000).toFixed(1)}s (${FINAL ? "final" : "fast"} mode)`);
process.exit(results.some((r) => r.code !== 0) ? 1 : 0);
