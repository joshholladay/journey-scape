#!/usr/bin/env node
/**
 * journey-scape asset generator: kie.ai unified jobs API.
 *
 *   POST https://api.kie.ai/api/v1/jobs/createTask   { model, input }
 *   GET  https://api.kie.ai/api/v1/jobs/recordInfo?taskId=...
 *
 * COMMANDS
 *   still  <prompt> <out.png> [--ar 16:9] [--ref a.png]
 *          seedream/5-pro-text-to-image (or -image-to-image with --ref).
 *          Photoreal by default. Stills are cheap; generate, look, reroll.
 *
 *   shot   <prompt> <in.png> <out.mp4> [--tail b.png] [--dur 5]
 *          kling/v2-1-pro image-to-video. --tail pins the LAST frame, which is
 *          the whole trick behind a seamless chain: leg N's tail is leg N+1's
 *          head, so the cut between them is frame-identical and invisible.
 *
 *   batch  <jobs.json> [--max 6]
 *          Runs MANY still/shot jobs at once. Every job is submitted immediately
 *          and polled together, so six stills take about as long as one. A shot
 *          whose head image is another job's output waits for that still, then
 *          starts on its own, so video generation overlaps the remaining stills.
 *          jobs.json: [
 *            {"type":"still","prompt":"...","out":"out/01.png","ar":"16:9","ref":["brand.png"]},
 *            {"type":"shot","prompt":"camera move","head":"out/01.png","out":"out/01.mp4","dur":5}
 *          ]
 *          Or {"preamble":"<style preamble>","jobs":[...]}: the preamble is prefixed
 *          to every still prompt. Existing outputs are skipped (resume); --force
 *          redoes all, --only 03,05 redoes just those outputs.
 *          Add --draft (or "draft":true on a job) for cheap review stills.
 *
 *   probe  print account credit and exit.
 *
 * Env: KIE_AI_API_KEY, read from the project-root .env if not already set.
 */

import fs from "node:fs";
import path from "node:path";

const API = "https://api.kie.ai";
const UPLOAD = "https://kieai.redpandaai.co/api/file-base64-upload";

const MODELS = {
  still:     "seedream/5-pro-text-to-image",
  stillEdit: "seedream/5-pro-image-to-image",
  shot:      "kling/v2-1-pro",
};

// ---------------------------------------------------------------- key ----
function findEnv(start) {
  let dir = path.resolve(start);
  for (let i = 0; i < 8; i++) {
    const p = path.join(dir, ".env");
    if (fs.existsSync(p)) return p;
    const up = path.dirname(dir);
    if (up === dir) break;
    dir = up;
  }
  return null;
}
function loadKey() {
  if (process.env.KIE_AI_API_KEY) return process.env.KIE_AI_API_KEY;
  const envPath = findEnv(process.cwd());
  if (!envPath) throw new Error("KIE_AI_API_KEY not set and no .env found walking up from " + process.cwd());
  for (const line of fs.readFileSync(envPath, "utf8").split(/\r?\n/)) {
    const m = line.match(/^\s*KIE_AI_API_KEY\s*=\s*(.+?)\s*$/);
    if (m) return m[1].replace(/^["']|["']$/g, "");
  }
  throw new Error("KIE_AI_API_KEY not found in " + envPath);
}
const KEY = loadKey();
const H = { "Content-Type": "application/json", Authorization: `Bearer ${KEY}` };

// ------------------------------------------------------------- helpers ----
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

async function uploadLocal(file) {
  const abs = path.resolve(file);
  if (!fs.existsSync(abs)) throw new Error("input not found: " + abs);
  const ext = path.extname(abs).slice(1).toLowerCase();
  const mime = ext === "jpg" ? "image/jpeg" : `image/${ext}`;
  const dataUrl = `data:${mime};base64,${fs.readFileSync(abs).toString("base64")}`;
  const res = await fetch(UPLOAD, {
    method: "POST", headers: H,
    body: JSON.stringify({ base64Data: dataUrl, uploadPath: "journey-scape", fileName: path.basename(abs) }),
  });
  const j = await res.json();
  const url = j?.data?.downloadUrl || j?.data?.fileUrl || j?.data?.url;
  if (!url) throw new Error("upload failed: " + JSON.stringify(j));
  return url;
}

// A local path becomes a hosted URL; an http(s) string passes straight through.
const asUrl = (v) => (/^https?:\/\//i.test(v) ? Promise.resolve(v) : uploadLocal(v));

async function createTask(model, input) {
  const res = await fetch(`${API}/api/v1/jobs/createTask`, {
    method: "POST", headers: H, body: JSON.stringify({ model, input }),
  });
  const j = await res.json();
  if (j.code !== 200 || !j?.data?.taskId) throw new Error(`createTask ${model}: ${JSON.stringify(j)}`);
  return j.data.taskId;
}

async function waitTask(taskId, { label = "job", timeoutMs = 15 * 60 * 1000 } = {}) {
  const t0 = Date.now();
  let delay = 4000;
  for (;;) {
    if (Date.now() - t0 > timeoutMs) throw new Error(`${label}: timed out after ${Math.round((Date.now() - t0) / 1000)}s`);
    const res = await fetch(`${API}/api/v1/jobs/recordInfo?taskId=${encodeURIComponent(taskId)}`, { headers: H });
    const j = await res.json();
    const d = j?.data || {};
    const state = d.state || d.status;
    if (state === "success") {
      let out = d.resultJson;
      if (typeof out === "string") { try { out = JSON.parse(out); } catch {} }
      const urls = out?.resultUrls || out?.result_urls || out?.urls || [];
      if (!urls.length) throw new Error(`${label}: success with no result url: ${JSON.stringify(d)}`);
      return urls;
    }
    if (state === "fail" || state === "failed") {
      throw new Error(`${label} failed: ${d.failMsg || d.failCode || JSON.stringify(d)}`);
    }
    process.stderr.write(`  ${label}: ${state || "queued"} (${Math.round((Date.now() - t0) / 1000)}s)\n`);
    await sleep(delay);
    delay = Math.min(delay * 1.25, 15000);
  }
}

async function download(url, out) {
  fs.mkdirSync(path.dirname(path.resolve(out)), { recursive: true });
  const res = await fetch(url);
  if (!res.ok) throw new Error(`download ${res.status} ${url}`);
  fs.writeFileSync(path.resolve(out), Buffer.from(await res.arrayBuffer()));
  return out;
}

function flag(argv, name, dflt = null) {
  const i = argv.indexOf(name);
  return i > -1 && argv[i + 1] ? argv[i + 1] : dflt;
}
function flags(argv, name) {
  const out = [];
  argv.forEach((a, i) => { if (a === name && argv[i + 1]) out.push(argv[i + 1]); });
  return out;
}


// ------------------------------------------------------------ job runners ----
// --draft asks for the cheaper still tier. If the API rejects that value, fall
// back to "high" once so a draft flag can never block a build.
async function runStill({ prompt, out, ar = "16:9", ref = [], quality = "high", draft = false }) {
  const refs = [].concat(ref || []);
  const model = refs.length ? MODELS.stillEdit : MODELS.still;
  const mk = async (q) => {
    // aspect_ratio, quality and output_format are all required by seedream;
    // omitting any one returns a bare "This field is required" that does not
    // name the field, so keep them explicit rather than relying on defaults.
    const input = { prompt, aspect_ratio: ar, quality: q, output_format: "png", nsfw_checker: false };
    if (refs.length) input.image_urls = await Promise.all(refs.map(asUrl));
    return createTask(model, input);
  };
  let id;
  if (draft) {
    try { id = await mk("basic"); }
    catch (e) { process.stderr.write(`  ${path.basename(out)}: draft tier rejected, using high\n`); id = await mk(quality); }
  } else {
    id = await mk(quality);
  }
  const urls = await waitTask(id, { label: path.basename(out) });
  await download(urls[0], out);
  return out;
}

async function runShot({ prompt, head, out, dur = 5, tail = null }) {
  const input = {
    prompt,
    image_url: await asUrl(head),
    duration: String(dur),
    // Camera-move clips are graded on smoothness, so the negative prompt
    // targets exactly what breaks a scrub: judder, warping, cuts.
    negative_prompt: "blur, distortion, low quality, warping, morphing, jitter, flicker, text, watermark, cut, scene change",
    cfg_scale: 0.5,
  };
  if (tail) input.tail_image_url = await asUrl(tail);
  const id = await createTask(MODELS.shot, input);
  const urls = await waitTask(id, { label: path.basename(out), timeoutMs: 20 * 60 * 1000 });
  await download(urls[0], out);
  return out;
}

// Small pool so a 20-job batch does not trip rate limits.
function pool(max) {
  let active = 0; const q = [];
  const next = () => { while (active < max && q.length) { active++; const { fn, res, rej } = q.shift(); fn().then(res, rej).finally(() => { active--; next(); }); } };
  return (fn) => new Promise((res, rej) => { q.push({ fn, res, rej }); next(); });
}

async function runBatch(file, max, draftAll, { force = false, only = null } = {}) {
  // jobs.json is either an array of jobs, or {"preamble": "...", "jobs": [...]}.
  // A preamble is prefixed verbatim to every still prompt, which is what keeps
  // six images looking like one shoot and stops it drifting between prompts.
  const raw = JSON.parse(fs.readFileSync(file, "utf8"));
  const preamble = Array.isArray(raw) ? "" : (raw.preamble || "");
  let jobs = (Array.isArray(raw) ? raw : raw.jobs || []).map((j) =>
    j.type === "shot" || !preamble ? j : { ...j, prompt: preamble + "\n\n" + j.prompt });
  // Rerolls: --only 03,05 keeps jobs whose output name contains any token.
  if (only) {
    const toks = only.split(",").map((t) => t.trim()).filter(Boolean);
    jobs = jobs.filter((j) => toks.some((t) => path.basename(j.out).includes(t)));
  }
  const run = pool(max);
  const byOut = new Map();
  const results = jobs.map((job, i) => {
    const p = (async () => {
      // Resume: an output that already exists is not paid for twice. A crashed
      // batch re-runs only what is missing. --force or --only re-does jobs.
      if (!force && !only && fs.existsSync(job.out) && fs.statSync(job.out).size > 0) return job.out + " (kept)";
      // A shot whose head is another job's output waits for exactly that job.
      if (job.type === "shot") {
        const dep = byOut.get(path.resolve(job.head));
        if (dep) await dep.catch(() => { throw new Error(`head ${job.head} failed`); });
        if (job.tail) { const d2 = byOut.get(path.resolve(job.tail)); if (d2) await d2; }
      }
      return run(() => job.type === "shot" ? runShot(job) : runStill({ ...job, draft: draftAll || job.draft }));
    })();
    byOut.set(path.resolve(job.out), p);
    return p.then((o) => ({ ok: true, out: o }), (e) => ({ ok: false, out: job.out, err: e.message }));
  });
  const done = await Promise.all(results);
  done.forEach((r) => console.log(r.ok ? `ok    ${r.out}` : `FAIL  ${r.out}  ${r.err}`));
  const bad = done.filter((r) => !r.ok).length;
  console.log(`\n${done.length - bad}/${done.length} jobs succeeded`);
  if (bad) process.exit(1);
}

// ---------------------------------------------------------------- main ----
const [cmd, ...rest] = process.argv.slice(2);

try {
  if (cmd === "probe") {
    const r = await fetch(`${API}/api/v1/chat/credit`, { headers: H });
    const j = await r.json();
    console.log("credit:", j.data);

  } else if (cmd === "still") {
    const [prompt, out] = rest;
    if (!prompt || !out) throw new Error('usage: kie.mjs still "<prompt>" <out.png> [--ar 16:9] [--ref a.png] [--draft]');
    console.log(await runStill({
      prompt, out, ar: flag(rest, "--ar", "16:9"), ref: flags(rest, "--ref"),
      quality: flag(rest, "--quality", "high"), draft: rest.includes("--draft"),
    }));

  } else if (cmd === "shot") {
    const [prompt, head, out] = rest;
    if (!prompt || !head || !out) {
      throw new Error('usage: kie.mjs shot "<prompt>" <head.png> <out.mp4> [--tail b.png] [--dur 5]');
    }
    console.log(await runShot({ prompt, head, out, dur: flag(rest, "--dur", "5"), tail: flag(rest, "--tail") }));

  } else if (cmd === "batch") {
    const [file] = rest;
    if (!file) throw new Error("usage: kie.mjs batch <jobs.json> [--max 6] [--draft]");
    await runBatch(file, parseInt(flag(rest, "--max", "6"), 10), rest.includes("--draft"), { force: rest.includes("--force"), only: flag(rest, "--only") });

  } else {
    console.error(`journey-scape asset generator

  node kie.mjs probe
  node kie.mjs still "<prompt>" <out.png> [--ar 16:9] [--ref ref.png] [--draft]
  node kie.mjs shot  "<prompt>" <head.png> <out.mp4> [--tail tail.png] [--dur 5]
  node kie.mjs batch <jobs.json> [--max 6] [--draft] [--force] [--only 03,05]   many jobs in parallel
`);
    process.exit(1);
  }
} catch (err) {
  console.error("ERROR:", err.message);
  process.exit(1);
}
