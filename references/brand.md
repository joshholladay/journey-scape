# Brand first

journey-scape starts from the brand, not from the scroll. The page is a stage for
one brand. If the brand is thin, no device rescues it. If the brand is strong,
a plain page already works. Eszter Bial's page is poster type, one mascot and a
marquee. AppLovin's is the customers' own ads. Neither needs generated video.

This step runs **before the interview's journey questions** and writes
`BRAND.md` into the build folder. Everything downstream reads it: tokens, copy
voice, asset choices, the closing screen.

## 1. The five things a brand needs

Ask for them in this order. If the client has them, take them as given and do not
redesign them. If they do not, propose one answer for each and get a yes.

| Piece | What to get | If they have nothing |
|---|---|---|
| **Mark** | Logo as SVG, plus a one-colour version | Set the name in the display face. Never invent a logo |
| **Type pair** | One display face, one text face | Pick from the shortlist below and say why |
| **Palette** | Ground, ink, one accent, one soft ink | Take it from their logo and best photo |
| **Voice** | Three words, and one line they would never say | Read their site and their emails |
| **One object** | A mascot, a shape or a letterform that can recur | The first letter of the name, drawn huge |

The fifth one is the unusual one and the most useful. A recurring object is what
makes a plain page feel designed: Eszter's smiley follows the pointer and sits in
the headline; Uncommon's curve closes the page; Wish Labs' door ends it. It gives
the pointer something to move and the last screen something to resolve to.

### Type shortlist (all free on Google Fonts)

| Mood | Display | Text |
|---|---|---|
| Poster, loud | Anton, Bebas Neue | Inter |
| Editorial | Instrument Serif, Playfair Display | Inter |
| Product, calm | Instrument Sans, Outfit | Geist |
| Technical | Space Grotesk, JetBrains Mono for data | Inter |
| Warm, human | Fraunces | Outfit |

Pair a **voice** face with a **prose** face. Never two display faces.

## 2. BRAND.md

Write it short. Fill every line or write "none, proposed: ...".

```
# BRAND: <name>
Source of each piece: given / proposed / pulled from <where>

Mark: <path to svg>   one-colour: <path>
Type: display <face> · text <face>
Palette: ground #… · ink #… · soft ink #… · accent #…
Colour-blind check: does any meaning rely on colour alone? <no / fixed how>
Voice: <three words>   Never says: <line>
Recurring object: <what>   Where it appears: hero, pointer, close
Their own assets: <list, from client-assets.md audit>
Hard rules from their brand folder: <e.g. no invented numbers>
```

Then map it straight onto the engine tokens, six values and two fonts:

```css
:root {
  --sc-canvas: <ground>;  --sc-surface: <ground lifted 4%>;
  --sc-ink: <ink>;        --sc-ink-soft: <soft ink>;
  --sc-accent: <accent>;  --sc-accent-ink: <ink on accent>;
  --sc-font-display: "<display>", system-ui, sans-serif;
  --sc-font-text:    "<text>", system-ui, sans-serif;
}
```

## 3. Colour is feeling, not information

A brand's accent can carry mood. It must never be the only thing that says
something is selected, on, or wrong. Use a word, a glyph or a shape as well. If
the owner is colour-blind, check every state in a greyscale screenshot
before shipping.

## 4. The gate

Do not move to the interview's journey questions until BRAND.md has all five
pieces filled, even if the filled piece is "proposed". A page built before the
brand exists gets a brand pasted on afterwards, and it shows.
