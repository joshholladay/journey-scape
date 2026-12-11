# Client assets are the world

AppLovin's page has no generated scenery. The hero is a collage of its customers'
real ads and photos. The quotes are customer ad tiles. The brand is the imagery.
That is the cheapest route this skill has and often the best one: no generation
spend, nothing that looks synthetic, and the proof is on screen instead of
claimed.

**Try this route before generating anything.** Generate only to fill gaps.

## 1. Audit what exists

Ask for, or find, in this order:

1. Customer ads, case-study images, screenshots of the product in use
2. Photos of their people, place and product
3. Logos of customers they may show (with permission)
4. Their own footage, however rough
5. Quotes, with names

Put the list in BRAND.md under "Their own assets". Count the usable images.

| Usable images | Route |
|---|---|
| 12 or more | **Collage world.** Section 2 |
| 5 to 11 | **Device hero + tiles.** One product shot lit on black, the rest as tiles |
| 1 to 4 | **Typographic.** Poster type, the recurring object, light-motion mode |
| 0 | Generate a single world. See [worlds.md](worlds.md) and [assets.md](assets.md) |

## 2. The collage world

One surface made of many of their images in a loose grid, with the headline
sitting on a calm card in the middle. On scroll the collage **scatters**: tiles
drift out and away, each at its own rate, and the page resolves to a clean
section.

Prepare each tile once:

```bash
# Square-ish crop, web size, small. 24 tiles at ~40 KB each is a light page.
ffmpeg -i in.jpg -vf "scale=640:-2" -c:v libwebp -quality 78 assets/tiles/t01.webp
```

Rules that keep it from reading as a mood board:

- **Real images only.** Never put generated images beside real ones. The seam is
  obvious.
- **Rounded or square, not both.** One corner radius for every tile.
- **Bleed past the edges.** Tiles cut off by the frame read as "there is more".
- **A calm card in the middle** holds the headline. Quiet centre, busy edge.
- **Credit the work.** A tile that shows a client's ad names the client in the
  alt text.
- **Permission first.** If the images are another company's, say so in the
  report and get the client to confirm the right to show them.

The `scatter` and `inline-image` devices in [devices-plus.md](devices-plus.md)
build this.

## 3. Proof as the quote

Use a customer's ad or photo as the backdrop of their quote, as AppLovin does.
The tile is the proof and the quote is the caption. One per beat, not a wall.

## 4. When it is the wrong route

- The client's images are weak or inconsistent. A collage amplifies that.
- There are no rights to show them.
- The brand's value is a feeling, not a product. Use a signature world instead.

Say which route you took, and why the others lost, in the final report.
