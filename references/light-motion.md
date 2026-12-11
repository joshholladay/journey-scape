# Light-motion mode

A page with no video, no generated images and no API key. Type, one recurring
object, a few real photos, and good motion. This is the default for small client
builds and demos, and it is how Eszter Bial's site, Micro1's lower half and
Uncommon's services section work.

Pick it when the interview says: no footage, small budget, a fast turnaround, or
a brand whose strength is voice rather than pictures.

## What it uses

Only what the engine already has, plus the page-local devices:

| Job | Device |
|---|---|
| Headline lands | `data-sc-kinetic="lines"` with a cue |
| Copy changes while the frame holds | `pin` with 3 to 5 cues |
| Sections slide in | `flow` + `data-sc-in` |
| Colour of the ground shifts | `data-sc-drift` |
| Sideways travel | `pan` or the `marquee` device |
| Presence | `mascot`, `frame`, `promptbar` from [devices-plus.md](devices-plus.md) |
| The ending | `bigletter` |
| The offer | `offercard` |
| Look | `drawing` mode, or poster type |

No `scrub`. No video. The page has no heavy asset, so it loads fast and passes
the verify harness on the first run.

## The score

Five to seven acts, two of them type-only. One shape that fits most brands:

```
1  Open       frame + big headline + mascot        pin, kinetic
2  Say        one plain statement, huge             flow, in
3  Show       device hero or collage of their work  pin, parallax or scatter
4  Offer      the offercard, with real terms        flow, in
5  Voice      marquee of the brand's one word       drift to a light ground
6  Close      bigletter + one action                pin, short span
```

Rules that still apply from SKILL.md:

- Four or more device families, never the same twice in a row.
- One peak, and it gets the most scroll room. In this mode the peak is usually
  act 3 or act 6.
- One signature move, coded in the page. In this mode the recurring object is a
  strong candidate: the way the mascot behaves is the move.
- Run the fingerprint gate.

## Budget

Nothing to generate. Total page weight target: **under 1.5 MB** without fonts.
Fonts: two families, `font-display: swap`, subset if you can.

## When it is wrong

When the brand's whole value is something you have to see moving (a drink poured,
a place walked through). Then use the assets route in
[client-assets.md](client-assets.md), or a signature world with ambient loops.
