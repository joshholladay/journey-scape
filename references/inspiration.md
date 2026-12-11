# Inspiration library

Fifteen sites studied on 2026-11-17, plus AppLovin and Bevado (added 2026-11-18). Use it in the interview:
ask "closest to which of these?" instead of letting the client describe a vibe in
the abstract. The goal is to borrow a move, never a look.

**Seen** means the page was scrolled and its frames were read. **Code only** means
only the page source was read: what it is built from is known, how it looks and
moves is not. Do not claim a move from a code-only site.

## Camp 1: Light motion, little media

| Site | Seen | The move worth taking |
|---|---|---|
| eszterbial.com | yes | Poster type, one smiley that follows the pointer and sits in the headline, a sideways marquee, a dark close. Whole page is type + character |
| micro1.ai | yes | Dark product page; one tilted dashboard card drifting over a gradient band; very little media |
| uncommondesign.group | yes | One lit device per screen on black; fixed corner frame with live clock and place; hard light-to-dark swap; huge logo curve as the finale. Uses about 50 loops and 15 Lottie files |
| unbland.studio | yes | Construction-grid look with crosshair corners; offer as a designed card with price and guarantee; 3D ribbon letter behind case cards; floating menu card |
| bevado.com | yes | Calm white product page, not a film. Full-bleed city video behind a headline whose phrase swaps in place; a floating pill nav that stays on every screen; the product itself is the imagery (tabbed leasing/maintenance panels, a card diagram of linked data objects, a live-looking table with moving chips, a 26-cell simulation counter); one blue accent word in each heading; a navy case-study card with a real photo and two big numbers; a full-bleed photo close. No pinned sections found (no sticky elements). Take the product-UI-as-imagery and the single accent word |
| twinbru.com | code only | Swiper carousels, GSAP |
| rive.app | code only | Built on its own interactive animation files (about 250 on one page) |

## Camp 2: One illustrated world, video loops

| Site | Seen | The move worth taking |
|---|---|---|
| wishlabs.ai | yes | One painted world (sky, hills, a path to a door) as full-bleed layers with calm cream sections between. Short copy, real numbers |
| contralabs.com (report 2026) | yes | One illustrated fantasy world as full-screen looping video; charts and chat bubbles float over it. About 60 clips on one page |
| eightsleep.com/pod-cover | top only | Over 100 video references; scroll did not run in the test |

## Camp 3: Real-time graphics (WebGL)

| Site | Seen | The move worth taking |
|---|---|---|
| activetheory.net | no, would not run headless | Everything drawn in a custom engine. Page source is 6 KB |
| lusion.co | code only | WebGL canvas |
| kubrick.life | code only | OGL/WebGL |
| prevint.pt | code only | three.js |
| epic.net | no, cookie wall and blocked video | OGL/WebGL |
| tryaura.dev | code only | Next.js + one canvas |

## Camp 4: Branding as the imagery

| Site | Seen | The move worth taking |
|---|---|---|
| applovin.com | yes | The hero is a collage of customers' real ads; headline with a picture inside the sentence; the collage scatters on scroll; customer ad tiles as quotes; pinned prompt bar |

## How to use it

1. Show the client four or five rows, one per camp.
2. Ask: "Which move do you want, and which do you not?"
3. Write the answer into the BRIEF under question 1. Name the move, not the site.
4. Never copy a site's layout, colours or copy. Take the mechanism.

## Re-studying

To look properly at the sites marked "code only", use Claude in Chrome with the
user's real browser. A headless browser fails on WebGL and cookie walls.
