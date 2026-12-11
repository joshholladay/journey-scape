# Devices plus

Eleven devices found in the reference sites. They are **page-local snippets**:
copy the CSS and JS into the build, restyle with your brand tokens, delete what
you do not use. The engine stays untouched. Each one either reads `--sc-p` from
its act, or runs its own small listener.

Same variety law as [devices.md](devices.md): four or more families on a page,
never the same one twice in a row. These count as families of their own.

| # | Device | Seen on | Needs media? |
|---|---|---|---|
| 1 | `frame` persistent corner kit | Uncommon | no |
| 2 | `devicehero` lit product on black | Uncommon, Micro1 | one still |
| 3 | `floatcard` tilted card that drifts | Micro1 | one still or UI |
| 4 | `mascot` object that follows the pointer | Eszter Bial | no |
| 5 | `marquee` sideways poster type | Eszter Bial | no |
| 6 | `inline-image` picture inside a headline | AppLovin | their images |
| 7 | `scatter` collage that flies apart | AppLovin | their images |
| 8 | `offercard` the offer as a designed object | Unbland | no |
| 9 | `drawing` grid and crosshair mode | Unbland | no |
| 10 | `bigletter` giant brand shape as the finale | Uncommon, Wish Labs | no |
| 11 | `promptbar` pinned input bar | AppLovin | no |

---

## 1. `frame`: the persistent corner kit

A thin fixed frame that never moves while content changes: logo top left, a live
local clock and place label, a link, a Menu pill. It makes a long page feel like
one object.

```html
<div class="frame" aria-label="Site">
  <a class="frame__logo" href="#top">BRAND</a>
  <span class="frame__meta"><span data-frame-place>MEL</span> <time data-frame-clock></time></span>
  <a class="frame__link" href="#join">Work with us</a>
  <a class="frame__menu" href="#menu">Menu</a>
</div>
```

```css
.frame { position: fixed; inset: 0; pointer-events: none; z-index: 60;
  font: 500 var(--sc-t-xs)/1 var(--sc-font-mono); letter-spacing: .06em; text-transform: uppercase; }
.frame > * { position: absolute; pointer-events: auto; color: var(--sc-ink); text-decoration: none; }
.frame__logo { top: 20px; left: 24px; }
.frame__meta { top: 20px; right: 24px; color: var(--sc-ink-soft); }
.frame__link { bottom: 22px; left: 24px; text-decoration: underline; text-underline-offset: 3px; }
.frame__menu { bottom: 16px; right: 20px; padding: 10px 16px; border-radius: 999px;
  background: var(--sc-ink); color: var(--sc-canvas); }
@media (max-width: 640px) { .frame__meta { display: none; } }
```

```js
(function () {
  var el = document.querySelector('[data-frame-clock]'); if (!el) return;
  var tz = el.getAttribute('data-tz') || undefined;
  function tick() { el.textContent = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', timeZone: tz }); }
  tick(); setInterval(tick, 20000);
})();
```

Use it with a **mix-blend-mode** only if you test it on every ground. The safer
route is `color: var(--sc-ink)` and a `drift` that keeps the ground inside one
family so the ink always has contrast. The clock is real time; never fake it.

## 2. `devicehero`: one lit product shot on black

The opener when the brand has a product, app or work to show. One still, dark
ground, a soft light from one side, a slight tilt. It reads as premium with zero
video.

```html
<section class="dh" data-sc-act="pin" data-sc-span="1.8">
  <div data-sc-stage>
    <h1 class="sc-display sc-display--lg" data-sc-cue="0 0.7 0" data-sc-kinetic="lines">One line promise.</h1>
    <img class="dh__shot" src="assets/product.webp" alt="" data-sc-parallax="0.8">
  </div>
</section>
```

```css
.dh__shot { position: absolute; right: 6vw; bottom: -4vh; width: min(62vw, 980px);
  transform: perspective(1400px) rotateX(calc(14deg - var(--sc-p, 0) * 10deg)) rotateY(-10deg);
  filter: drop-shadow(0 40px 60px rgb(0 0 0 / .55)); border-radius: 14px; }
```

Light it in the image, not with CSS glow. A laptop or phone mock on a dark cloth
works. If the client has no product shot, render a screenshot of their real site
in a plain device frame.

## 3. `floatcard`: a tilted card that drifts

A UI card or panel at an angle that rises and rotates a few degrees as the act
progresses.

```css
.fc { transform: perspective(1200px) translateY(calc(40px - var(--sc-p,0)*120px))
  rotateX(calc(52deg - var(--sc-p,0)*30deg)) rotateZ(-14deg); transform-origin: 50% 100%;
  box-shadow: 0 30px 60px rgb(0 0 0 / .45); }
```

Total rotation change under 35 degrees. More than that and it reads as a bug.

## 4. `mascot`: the recurring object follows the pointer

One small shape or character that eases toward the pointer and can sit inside a
headline. It gives the page a presence and makes the pointer matter.

```html
<svg class="mascot" data-mascot width="56" height="56" viewBox="0 0 56 56" aria-hidden="true">
  <circle cx="28" cy="28" r="26" fill="var(--sc-accent)"/>
  <path d="M18 30q10 10 20 0" stroke="var(--sc-accent-ink)" stroke-width="3" fill="none" stroke-linecap="round"/>
</svg>
```

```css
.mascot { position: fixed; left: 0; top: 0; z-index: 55; pointer-events: none;
  will-change: transform; mix-blend-mode: normal; }
@media (hover: none), (prefers-reduced-motion: reduce) { .mascot { display: none; } }
```

```js
(function () {
  var m = document.querySelector('[data-mascot]');
  if (!m || !matchMedia('(hover:hover) and (pointer:fine)').matches
      || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  var tx = innerWidth / 2, ty = innerHeight / 2, x = tx, y = ty, raf;
  addEventListener('pointermove', function (e) { tx = e.clientX; ty = e.clientY; if (!raf) raf = requestAnimationFrame(loop); });
  function loop() {
    x += (tx - x) * 0.14; y += (ty - y) * 0.14;
    var tilt = Math.max(-18, Math.min(18, (tx - x) * 0.4));
    m.style.transform = 'translate(' + (x - 28) + 'px,' + (y - 28) + 'px) rotate(' + tilt + 'deg)';
    raf = (Math.abs(tx - x) + Math.abs(ty - y) > 0.3) ? requestAnimationFrame(loop) : 0;
  }
})();
```

Hide it over links with a hover state, or it covers the thing being clicked.
Never the only way to see something.

## 5. `marquee`: sideways poster type

A strip of huge type that scrolls sideways forever, or in step with scroll. Needs
no media and fills a quiet act with the brand's voice.

```html
<div class="mq" aria-hidden="true"><div class="mq__track">
  <span>contact</span><i></i><span>contact</span><i></i><span>contact</span><i></i><span>contact</span><i></i>
</div></div>
```

```css
.mq { overflow: hidden; }
.mq__track { display: flex; gap: 3vw; width: max-content; align-items: center;
  font: italic 400 clamp(4rem, 14vw, 12rem)/1 var(--sc-font-display);
  animation: mq 28s linear infinite; }
.mq__track i { width: .7em; height: .7em; border-radius: 50%; background: var(--sc-accent); }
@keyframes mq { to { transform: translateX(-50%); } }
@media (prefers-reduced-motion: reduce) { .mq__track { animation: none; } }
```

Duplicate the content so the second half matches the first: the track moves -50%.
Decorative, so `aria-hidden`, and say the real thing once in real text nearby.

## 6. `inline-image`: a picture inside a headline

One small image sits in the sentence as if it were a word, and **swaps** as you
scroll. "Transforming [ ] businesses for over a decade."

```html
<h2 class="ii sc-display sc-display--lg">Transforming
  <span class="ii__box" data-ii><img src="assets/tiles/t01.webp" alt="Client: Dose"><img src="assets/tiles/t02.webp" alt="" ></span>
  businesses for over a decade.</h2>
```

```css
.ii__box { display: inline-block; position: relative; width: 1.7em; height: .95em;
  vertical-align: -.12em; margin: 0 .12em; border-radius: .16em; overflow: hidden; }
.ii__box img { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover;
  opacity: 0; transition: opacity .45s; }
.ii__box img.on { opacity: 1; }
```

```js
document.querySelectorAll('[data-ii]').forEach(function (box) {
  var imgs = box.querySelectorAll('img'); if (!imgs.length) return;
  var act = box.closest('[data-sc-act]') || box, n = 0;
  imgs[0].classList.add('on');
  function step() {
    var p = parseFloat(getComputedStyle(act).getPropertyValue('--sc-p')) || 0;
    var i = Math.min(imgs.length - 1, Math.floor(p * imgs.length));
    if (i !== n) { imgs[n].classList.remove('on'); imgs[i].classList.add('on'); n = i; }
    requestAnimationFrame(step);
  }
  requestAnimationFrame(step);
});
```

The headline must still read in full with the image removed. The `alt` carries
what the image says.

## 7. `scatter`: the collage that flies apart

Tiles around a calm centre card; as the act progresses each tile drifts outward
at its own rate and fades, revealing the section.

```html
<section data-sc-act="pin" data-sc-span="2.2"><div data-sc-stage class="sc-scatter">
  <div class="sc-scatter__tile" style="--x:-34vw;--y:-22vh;--r:-4deg;--d:1.0"><img src="assets/tiles/t01.webp" alt=""></div>
  <div class="sc-scatter__tile" style="--x:30vw;--y:-26vh;--r:5deg;--d:1.3"><img src="assets/tiles/t02.webp" alt=""></div>
  <!-- 12 to 24 tiles, hand-placed around the edge, centre kept clear -->
  <div class="sc-scatter__card"><h1 class="sc-display sc-display--lg">Grow your business</h1></div>
</div></section>
```

```css
.sc-scatter { position: relative; overflow: hidden; }
.sc-scatter__tile { position: absolute; left: 50%; top: 50%; width: clamp(110px, 16vw, 240px);
  aspect-ratio: 4 / 5; border-radius: 14px; overflow: hidden;
  transform: translate(calc(-50% + var(--x) * (1 + var(--sc-p,0) * var(--d))),
                       calc(-50% + var(--y) * (1 + var(--sc-p,0) * var(--d)))) rotate(var(--r));
  opacity: calc(1 - var(--sc-p,0) * 1.25); }
.sc-scatter__tile img { width: 100%; height: 100%; object-fit: cover; }
.sc-scatter__card { position: absolute; inset: 50% auto auto 50%; transform: translate(-50%, -50%);
  background: var(--sc-ink); color: var(--sc-canvas); padding: 3rem 4rem; border-radius: 22px; text-align: center; }
```

`--d` is a per-tile speed (0.8 to 1.6) so they separate rather than move as a
sheet. Hand-place around the edges; random scatter looks random.

## 8. `offercard`: the offer as an object

Price, time and guarantee on one designed card, as Unbland does. It turns a
pricing table into a thing with weight.

```html
<aside class="oc" data-sc-in>
  <p class="oc__tag">02 · The launch</p>
  <h3>Launch Build</h3>
  <p class="oc__price">$15,000</p>
  <dl><div><dt>Timeline</dt><dd>6 to 8 weeks</dd></div><div><dt>Payment</dt><dd>3 instalments</dd></div></dl>
  <ul><li>Miss the launch date? You skip the final invoice.</li></ul>
</aside>
```

```css
.oc { max-width: 420px; padding: 28px; border-radius: 10px; background: var(--sc-ink); color: var(--sc-canvas);
  box-shadow: 8px 8px 0 var(--sc-accent); font-family: var(--sc-font-text); }
.oc__price { font: 700 3rem/1 var(--sc-font-display); margin: .4rem 0 1rem; }
.oc ul { margin: 1rem 0 0; padding-left: 1.1em; }
```

**Real numbers only.** An invented price is a lie with a shadow. If the client
has no published price, make the card about the guarantee or the timeline.

## 9. `drawing`: the construction-grid mode

An aesthetic option, not a device: dark ground, a faint grid, small crosshairs at
section corners, mono labels like `/SERVICES`. Fits technical and studio brands.

```css
.dr { background:
  linear-gradient(var(--sc-hairline) 1px, transparent 1px) 0 0 / 64px 64px,
  linear-gradient(90deg, var(--sc-hairline) 1px, transparent 1px) 0 0 / 64px 64px,
  var(--sc-canvas); }
.dr__box { position: relative; border: 1px solid var(--sc-hairline-strong); padding: 1.2rem 1.6rem; }
.dr__box::before, .dr__box::after { content: ""; position: absolute; width: 7px; height: 7px; background: var(--sc-ink); }
.dr__box::before { top: -4px; left: -4px; } .dr__box::after { bottom: -4px; right: -4px; }
.dr__label { font: 500 var(--sc-t-sm)/1 var(--sc-font-mono); letter-spacing: .04em; }
```

A pixel-dot shape that builds itself (Unbland's plus sign) is a grid of small
squares whose opacity is keyed to `--sc-p` by index.

## 10. `bigletter`: the giant brand shape as the finale

On the last screen, an oversized slice of the logo or recurring object sits at the
edge of the frame, partly off-screen. The page ends on the brand, not a footer.

```html
<section id="join" data-sc-act="pin" data-sc-span="1.15"><div data-sc-stage class="bl">
  <svg class="bl__shape" viewBox="0 0 400 400" aria-hidden="true"><path d="M360 40A180 180 0 1 0 360 360" fill="none" stroke="currentColor" stroke-width="56"/></svg>
  <div class="bl__copy"><h2 class="sc-display sc-display--lg">One line to carry.</h2><a class="cta" href="#">Same label as the nav</a></div>
</div></section>
```

```css
.bl { position: relative; overflow: hidden; }
.bl__shape { position: absolute; right: -8vw; top: 50%; width: min(70vw, 900px);
  color: var(--sc-ink-soft); opacity: .55;
  transform: translateY(-50%) translateX(calc((1 - var(--sc-p,1)) * 18vw)) rotate(calc((1 - var(--sc-p,1)) * 20deg)); }
```

The last screen resolves and holds. Do not fade it out.

## 11. `promptbar`: a pinned input bar

A rounded bar fixed at the bottom with a rotating placeholder. It is the product
cue that never leaves, and a real link to the one action.

```html
<a class="pb" href="#join"><span data-pb>How do I get started?</span><b aria-hidden="true">↑</b></a>
```

```css
.pb { position: fixed; left: 50%; bottom: 20px; transform: translateX(-50%); z-index: 58;
  display: flex; align-items: center; gap: 1rem; width: min(560px, 88vw); padding: 12px 14px 12px 20px;
  border-radius: 999px; background: var(--sc-ink); color: var(--sc-canvas); text-decoration: none; box-shadow: 0 10px 30px rgb(0 0 0 / .25); }
.pb b { margin-left: auto; width: 32px; height: 32px; display: grid; place-items: center; border-radius: 50%; background: var(--sc-canvas); color: var(--sc-ink); }
```

```js
(function () {
  var el = document.querySelector('[data-pb]'); if (!el) return;
  var q = ['How do I get started?', 'What does it cost?', 'Can you show me an example?'], i = 0;
  setInterval(function () { i = (i + 1) % q.length; el.textContent = q[i]; }, 3200);
})();
```

It is a link, not a fake chat. A fake input that does nothing when typed into is
a trap; make it a link or make it work.
