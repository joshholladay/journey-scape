---
name: journey-scape
description: >
  Brand first. Builds a premium, scroll-driven interactive landing page for any
  business (a service company, a physical product, a food brand, a drink brand)
  starting from the brand and the client's own assets. Scroll becomes the
  timeline: video scrubs frame by frame under the wheel, sections pin and
  advance, rails pan sideways, headlines assemble line by line, the page ground
  shifts colour as you travel, and the pointer moves things that are not
  scrolling. Interviews the human once (vibe, journey, one unbroken world or
  distinct scenes, assets they own), picks a page grammar and a signature move so
  no two builds share a skeleton, uses the client's footage and photos or
  generates photoreal assets through kie.ai in parallel, writes real semantic
  HTML on a design-system floor, and verifies the result by screenshotting its
  own scroll. Use for "scrollytelling", "scroll animation site", "a site where
  scrolling plays a video", "Apple-style landing page", "3D scroll world",
  "interactive landing page", "make my brand a scroll experience", "make it feel
  different", "this looks like a template", "a unique scroll site", or any
  request for a site that should feel like an experience rather than a document.
allowed-tools: Bash, Read, Write, Edit, Glob, Grep, AskUserQuestion
---

# journey-scape

Scroll is the only input every visitor already knows how to use. This skill
treats it as a timeline: the wheel is a scrubber, the page is a film with real
text on top, and each section behaves differently enough that the visitor keeps
going to find out what the next one does.

**What you produce:** an interview brief, a brand sheet, a page grammar, a
journey map, a feeling curve with one engineered peak, a scroll score, one
signature move, assets, one real HTML page on a token-driven design floor, and a
strip of screenshots proving it holds up at every scroll position.

## How to run this fast

Speed comes from three habits. They are defaults, not options.

1. **Draft, then final.** Every build has two passes. The **draft pass** uses
   `--draft` stills, `JOURNEYSCAPE_DRAFT=1` encodes, and `verify-all.mjs` (fast).
   The human approves the draft. Only then run the **final pass**: high-quality
   stills for the keepers, the slow encode, `verify-all.mjs --final`. Never
   spend final-quality time on a direction that has not been approved.
2. **Everything independent runs at once.** Generate all stills and clips in one
   `kie.mjs batch`. Encode desktop and mobile with `encode-all.sh`. Verify
   desktop, mobile and reduced-motion with `verify-all.mjs`. Run `doctor.mjs` in
   the background while the interview happens. Do not run these one by one.
3. **Read only what the route needs.** The reference files are large. Load the
   core set, then only the files your route and grammar call for (table below).
   Do not read a file "to be safe".

### What to read, by route

Always read: this file. Then:

| When | Read |
|---|---|
| Always, before planning | [uniqueness.md](references/uniqueness.md) sections 1 to 5 only (grammars, gate, signature move, range) |
| Always, before markup | [taste.md](references/taste.md) |
| Always, at the peak/curve step | [feel.md](references/feel.md) |
| Interview step | [inspiration.md](references/inspiration.md), [brand.md](references/brand.md) |
| Auditing client assets | [client-assets.md](references/client-assets.md) |
| Any scrub, pin, pan, reveal act | [devices.md](references/devices.md) |
| Collage, mascot, marquee, floatcard, devicehero, frame, drawing, bigletter, promptbar, offercard | [devices-plus.md](references/devices-plus.md) |
| Generating or encoding any asset | [assets.md](references/assets.md) |
| Choosing an art direction / world | [worlds.md](references/worlds.md) |
| Light-motion route (0 to 4 usable images, no video) | [light-motion.md](references/light-motion.md), and skip assets.md, worlds.md, worldflight.md |
| The human chose one unbroken world | [worldflight.md](references/worldflight.md). Otherwise never open it |
| Verification | [verify.md](references/verify.md), only when a report line needs explaining |

`docs/CHANGELOG.md` is project history. Never load it while building.

## What this is not

It is not "generate a flythrough and drop text on it." That approach produces
one device applied to a whole page, and every site built that way is
recognisable at a glance: same claymation diorama, same centred copy, same
`01 / 06` counter, same "scroll to explore" nudge. Five sections that behave
identically are one section shown five times.

Six rules are the spine of this skill:

1. **Variety is the product.** A page uses at least four device families and
   never the same device twice in a row. See [devices.md](references/devices.md).
2. **The world is photographic unless the brand is genuinely illustrated.**
   Soft matte low-poly clay diorama is banned as a default.
3. **No continuous chain.** A single unbroken camera flight is the most
   expensive and most fragile thing you can build. Chain only when the human
   chooses "one unbroken world" in the interview.
4. **A different world is not a different page.** The device kit varies how a
   page looks. Structure is a separate axis and has to be decided deliberately.
5. **Brand first, assets second, generation last.** Every build starts from a
   written brand (mark, type pair, palette, voice, one recurring object). The
   client's own images come first; generated ones fill gaps.
6. **Pick the weight to fit the brief.** Light-motion mode (no video, no key),
   client-asset collage, ambient loops, or the full scrub film. The heaviest is
   not the best, and it is always the slowest to build.

## Step 0: Preflight and interview, in parallel

**Start the preflight immediately, in the background**, then interview while it
runs:

```bash
node <skill>/scripts/doctor.mjs > /tmp/doctor.txt 2>&1 &
node <skill>/scripts/workspace.mjs --ensure
```

Read `/tmp/doctor.txt` when the interview ends. Say plainly which required items
are missing rather than working around them silently.

**Always interview the human before generating anything.** Not a brief inferred
from the brand name, not a plan presented for approval. Actual questions, asked,
answered, written down. Ask them **all in one pass**: one message, one reply.
That includes everything Step 1 used to ask separately.

**Before the questions, show the inspiration library.** Four or five rows from
[inspiration.md](references/inspiration.md), one per camp, and ask which move
they want and which they do not.

The questions:

1. **Vibe in three to five words**, plus up to three references from any medium
   (a film, an album cover, a shop, a magazine, a game). Not "sites you like".
2. **What is this, and who is it for?** One or two sentences in their words.
   Open prose, never a menu of industries.
3. **The scroll journey in their words.** What the visitor hits first, what
   comes next, what is last. Their sequence, not yours.
4. **What must the visitor believe by the end, and what do they do next?** One
   sentence, one action, one label used everywhere.
5. **The energy curve.** Where it feels calm, where it feels intense.
6. **How should someone feel, stage by stage, and what is the ONE moment they
   remember?** Emotion, not loudness. See [feel.md](references/feel.md).
7. **One thing this site does that no site they have seen does.** The seed of the
   signature move. Push for a real answer.
8. **How far from premium-minimal?** Offer the range in
   [uniqueness.md section 5](references/uniqueness.md). Their answer governs the
   aesthetic family.
9. **One unbroken world, or distinct scenes?** The single biggest structural
   fork. Offer both plainly; neither is the default.
10. **What assets do they already have?** Footage, photos, product shots, brand
    kit, logo, palette. "Nothing" is a fine answer.

Write the answers into `<workspace>/builds/<n>/BRIEF.md` in their words. It must
also contain: the **feeling curve** (one line per act: emotion, then what on
screen causes it), the **peak** (the sentence a visitor would say to a friend,
and which act it lives in), the completed **"It's the site where ___"**
sentence, and any authored silence.

**If the human is genuinely unreachable** and the run is fully autonomous, write
BRIEF.md yourself, answer every question in the brand's voice, mark the file
`Self-authored, not interviewed` at the top, and say so in the final report.

## Step 0.5: Brand first

Write `<build>/BRAND.md` before any journey or act planning: the mark, the type
pair, the palette, the voice, and **one recurring object** (a mascot, shape or
letterform that can follow the pointer and finish the page). Take what the client
has; propose the rest in one message and get a yes.

Then audit their assets and choose the **route**:

| Their usable images | Route |
|---|---|
| 12 or more | Collage world (`scatter`, `inline-image`) |
| 5 to 11 | Device hero + tiles |
| 1 to 4 | Typographic, light-motion mode |
| 0 | Signature illustrated world, generated |

Record the route in BRIEF.md and say why the others lost.

## Bootstrap (one command)

```bash
node <skill>/scripts/scaffold.mjs            # film template
node <skill>/scripts/scaffold.mjs --light    # light-motion template (no video, no key)
```

It creates `<workspace>/builds/<n>/` with the engine, the starter page,
`BRIEF.md` and `BRAND.md` stubs, an empty `jobs.json`, and starts
`npm i playwright-core` in the background. It prints the folder path. Never edit
the engine per project; theme it with tokens and write your own markup.

- `KIE_AI_API_KEY` is needed **only if you are generating**. Light-motion and
  client-asset routes need no key and no spend. Confirm balance with
  `node <skill>/scripts/kie.mjs probe`.
- If the brand has a folder in the repo, read it and obey its hard rules.

The workspace is resolved, never assumed (`JOURNEYSCAPE_HOME`, then the nearest
`.journey-scape.json`, then `<project root>/journey-scape`). Old
`BRANDSCAPE_*` variables, `.brand-scape.json` and an existing `brand-scape/`
workspace with a registry are still honoured.

## Step 1: The journey

Step 0 already collected what the page is, what the visitor must believe, the
next action and the sequence. Do not ask again. Write the **journey**: four to
seven beats, each a shift in what the visitor knows or feels.

```
1  Recognition   they see their own morning
2  Tension       the cost of it, named plainly
3  Turn          the thing that changes
4  Substance     why it holds up
5  Range         what they can choose
6  Commitment    the one action
```

Beats are the spine. A section that serves no beat is cut, however nice the shot
is. **Do not stop for approval here.** Fold the journey into the single draft
approval in Step 3, together with the score.

## Step 2: Grammar, gate, then score

Detail in [uniqueness.md](references/uniqueness.md).

**Pick a grammar.** Eight, mutually exclusive. Filmic one-shot is the one the
first four builds used, so choosing it again means saying in the report why the
other seven did not fit.

**Invent the signature move.** One bespoke interaction on this site alone, coded
in the page, not a parameter change to a kit device. Interview question 7 is the
seed. The engine stays untouched.

**Run the fingerprint gate.** Read `<workspace>/FINGERPRINTS.md`. The plan must
differ from **every** existing row on at least 4 of 6 dimensions: grammar, nav
treatment, hero device, act-sequence shape, close pattern, signature move. If it
fails, change the plan, not the log.

**Write the feeling curve before the score.** One line per act: emotion, then
cause. Name the peak in the same pass and give it the largest span on the page.
Two adjacent acts with the same feeling means one is filler; cut it now.

Then assign each beat a device (ten in [devices.md](references/devices.md), eleven
more in [devices-plus.md](references/devices-plus.md)) and write a table:

| Beat | Device | Why this one |
|---|---|---|
| Recognition | `scrub` | The camera moving under the reader's own hand is the strongest possible open |
| Tension | `pin` + kinetic | Copy assembles line by line while the frame holds still |
| Turn | `reveal` | A wipe is a change of state |
| Substance | `scrub` (macro) | Texture at a scale the eye cannot get otherwise |
| Range | `pan` | Lateral travel reads as "options" |
| Commitment | `pin` + pointer | The page stops moving and starts responding |

That table is a **filmic** score. Read your grammar's leans-on and bans list
before filling in a row.

Checks before you build:

- The grammar's bans hold.
- Four or more distinct device families, none twice in a row.
- At most two `scrub` acts. **Ambient loops are a separate budget**: up to about
  12 short muted clips under 1.5 MB each, encoded with `encode.sh ... loop`,
  lazy-loaded when below the fold.
- The recurring object appears in the hero, follows the pointer somewhere, and
  returns in the close.
- No two adjacent acts carry the same feeling.
- One peak, with the largest span by a visible margin; the act before it is
  quieter.
- Total length 8 to 14 viewport-heights. The 6-to-7 acts at 13.6 to 13.8vh band
  all four prior builds hit is a fingerprint dimension now; avoid it.

## Step 3: Draft pass, one approval

Show the human **one message**: journey, grammar, signature move, score table,
feeling curve and peak. Get one yes. Then build the draft.

### Assets, in parallel

Order of preference: the client's own images and footage, then code-drawn shapes
and type, then generation.

1. Write **one style preamble** and reuse it verbatim in every prompt. This is
   what makes six images look like one shoot.
2. Put the preamble and every job in the build's `jobs.json` and run it once.
   The preamble is prefixed verbatim to every still, so it cannot drift:

```json
{
  "preamble": "<style preamble>",
  "jobs": [
    {"type":"still","prompt":"<scene 1>","out":"out/01.png","ar":"16:9"},
    {"type":"still","prompt":"<scene 2>","out":"out/02.png","ar":"16:9"},
    {"type":"shot","prompt":"slow push in","head":"out/01.png","out":"out/01.mp4","dur":5}
  ]
}
```

```bash
node <skill>/scripts/kie.mjs batch jobs.json --draft
```

All jobs submit at once. A `shot` waits only for its own head still, so video
generation overlaps the stills still running. Outputs that already exist are
skipped, so a crashed batch resumes without paying twice. Reroll specific
images with `--only 03,05`; redo everything with `--force`. Single jobs still
work (`kie.mjs still`, `kie.mjs shot`).

3. Look at every still before using it. Reroll bad ones individually.
4. Encode all clips at once, in draft quality:

```bash
for f in out/*.mp4; do JOURNEYSCAPE_DRAFT=1 bash <skill>/scripts/encode-all.sh "$f" "assets/$(basename "$f" .mp4)" & done; wait
```

Encode for scrubbing, not playback: `encode.sh` sets a dense GOP because seeking
walks from the previous keyframe.

### Build and check

Write real HTML. Real `<h1>`, `<p>`, links, reading order. The engine reads
`data-sc-*` attributes off your markup and drives it; it never generates DOM.
Start from `references/template.html` (full film) or
`references/template-light.html` (light-motion). Spacing, type, depth and colour
rules are in [taste.md](references/taste.md); read it before writing markup.

Theme by overriding tokens:

```css
:root {
  --sc-canvas: #0A0806;  --sc-surface: #16110E;
  --sc-ink:    #F5EBDD;  --sc-ink-soft: #A2968A;
  --sc-accent: #FF5A3D;  --sc-accent-ink: #15110F;
  --sc-font-display: "Archivo", system-ui, sans-serif;
  --sc-font-text:    "Geist", system-ui, sans-serif;
}
```

Run the fast check and fix what it finds:

```bash
node <skill>/scripts/serve.mjs --root . --port 4500 &
node <skill>/scripts/verify-all.mjs --url http://localhost:4500
```

Then **read `lab/shots/sheet.png`**. The harness proves a clip advances; it
cannot tell you the composition is good. Show the human the draft and the URL.

## Step 4: Final pass, only after approval

1. Re-run **only the keepers** at full quality:
   `kie.mjs batch jobs.json --force --only <approved names>` without `--draft`.
2. Final encodes: `bash <skill>/scripts/encode-all.sh in.mp4 assets/NN` for
   scrub clips, `... loop` for ambient clips. No `JOURNEYSCAPE_DRAFT`.
3. Full verification:

```bash
node <skill>/scripts/verify-all.mjs --url http://localhost:4500 --final
```

4. Read `sheet.png`, tab through for focus order, and run the **feel check**
   ([feel.md section 6](references/feel.md)): scroll cold, write one word per
   act, then diff against BRIEF.md. Where they disagree the page is wrong, not
   the brief. Confirm the peak is the largest visual change and the last screen
   resolves instead of fading out.
5. Fix, shoot again with `--fast`, and report what you did and did not verify.

`shoot.mjs` flags for single runs: `--fast`, `--dpr 2`, `--per-act N`,
`--no-contrast`, `--width/--height`, `--reduced-motion`.

## Hard rules

Ship-blockers, not preferences. Each one is a thing that makes a page read as
machine-made.

| Never | Instead |
|---|---|
| Clay diorama / low-poly / claymation as the default world | Photographic. See worlds.md |
| A "scroll" cue, arrow, or animated mouse icon | Nothing. They are looking at the hero; they know |
| `01 / 06` section counters | Delete them. Sequence is not information here |
| An eyebrow above every section heading | At most one per three sections. The heading carries itself |
| Em dash anywhere visible | Period, comma, colon, or parentheses |
| Centred copy in every act | Vary the anchor: lead, trail, centre, split |
| The same device twice in a row | Score the journey properly in Step 2 |
| Generating anything before the human has been interviewed | Run Step 0. Write `BRIEF.md`, or mark it self-authored |
| A page with no engineered peak, or with three competing ones | One peak. It gets the asset budget, the silence before it, and the most scroll room. See feel.md §2 |
| An ending that trails off, fades out, or just becomes a footer | The close resolves and holds. The last feeling is the one they carry |
| Planning acts before the feeling curve exists | Curve first, devices second. See feel.md §1 |
| Shipping without one bespoke signature move | Invent one. A recoloured spotlight or a retuned tilt is not one. See uniqueness.md §3 |
| A build that clears fewer than 4 of 6 fingerprint dimensions against any existing row | Change the plan, not `FINGERPRINTS.md` |
| Editing the engine to get a bespoke behaviour | Bespoke JS in the page, driven off `--sc-p` and your own `data-sc-*` |
| Reaching for filmic one-shot because it is what the last build did | Pick from all eight grammars, and say why the other seven lost |
| A full-frame dark overlay to fix contrast | A scrim only where the text sits |
| Text baked into a generated image | Real markup, always. It is selectable, translatable and sharp |
| Invented statistics in a counter | Only real numbers. No number, no counter |
| `transition: all`, or animating width/height/top/left | `transform` and `opacity`; `clip-path` for wipes |
| Gradient text, neon glow, zero-offset coloured halo shadows | Weight and size for emphasis; shadows with offset and blur |
| Autoplaying audio, or any audio at all on a scrub clip | Strip the track. `encode.sh` already does |
| Shipping without running Step 5 | Run Step 5 (`verify-all.mjs --final`) |
| Starting the journey before BRAND.md exists | Write the five brand pieces first. Brand.md is a gate |
| Mixing generated images in with a client's real ones in one collage | One source per surface. The seam shows |
| A fake input or chat bar that does nothing | Make it a link or make it work |
| A decorative clock, count or price that is invented | Real time, real numbers, or remove it |
| Meaning carried by colour alone | A word, glyph or shape as well. Check a greyscale shot |

## Output

The build folder, including `BRIEF.md` and `BRAND.md`, then a short report: the
grammar and why the other seven lost, the signature move, the fingerprint gate
result against each existing row, the journey, the feeling curve and the peak,
the feel-check diff, the score table, the route taken and why the others lost,
which brand pieces were given vs proposed, what you generated, what you verified
and what you did not. Say if the brief was self-authored. Give the local URL.
Keep it brief; the page is the deliverable.

Then append the build's row to `<workspace>/FINGERPRINTS.md`.

Project history is in [docs/CHANGELOG.md](docs/CHANGELOG.md).
