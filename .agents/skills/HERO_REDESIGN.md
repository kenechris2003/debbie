# Hero Redesign — Inspiration & Direction

**Source:** Supahero.io gallery (screensdesign.com)  
**Brief:** Deborah Ifeoluwa — Brand & Content Marketing Strategist  
**Goal:** Replace the current split-panel hero (text left / photo right) with something that feels editorial, confident, and distinctive — not templated.

---

## What Supahero Showed

Patterns observed across ~20 hero sections in the gallery:

| Pattern | Example seen | Takeaway |
|---|---|---|
| **Full-bleed portrait + oversized editorial type overlaid** | Lando Norris (athletics), Casa Limura (sunglasses) | Person as the canvas. Type runs across or under the face — raw and confident. |
| **Black canvas + stark white display type** | TIMELESS CRAFT, SHAGA, Studio KARO | Zero decoration. Typeface does all the work. Product/person isolated on black. |
| **Kinetic ticker / marquee trust strip** | Los Angeles / Tigran ticker, various SaaS logos | Movement in a contained band reads as alive without being distracting. |
| **Oversized wordmark as layout anchor** | Studio KARO, SHAGA | The brand name IS the hero. Scale communicates authority. |
| **Soft gradient / organic blob backgrounds** | Integradelle (aging medicine), "Activez votre marque" | Warm, premium, biological. Works for human-services or life industries. |
| **Stacked vertical type, full-height** | DID GLOBAL CINEMA, "WHAT IS NEXT" | Cinematic. Text climbs the full viewport. |
| **App/product screenshot as the visual hero** | Better Stack, nCluster, Framer | For SaaS — UI is the product. |
| **Person cut-out on flat / editorial background** | Studio KARO (woman + horse), Lando Norris | Surreal juxtaposition. Memorable and human at the same time. |
| **Pill/badge eyebrow above headline** | Dribbble ("3M+ ready-to-work creatives"), ugraphic | Social proof in the first read. Warm pill on light background. |
| **Dense editorial column layout** | Spectrum.life, Red Antler | Business-of-design aesthetic. Tight type, clinical white space. |

---

## What the Current Hero Does

```
[ text panel 52% ]  |  [ photo 48% ]
  eyebrow
  3-line headline
  sub-copy
  2 CTAs
                     [ stat strip across full width ]
```

**Problems:**
- Split-panel text-left / photo-right is the most common portfolio layout on the web right now.
- The photo sits in its own column rather than being integrated with the type.
- Stat strip feels like a footer appended to the hero rather than part of it.
- No motion. No tension. Nothing surprising in the first scroll.

---

## Three Redesign Directions

---

### Direction A — Editorial Overlay
*Inspired by: Lando Norris, Casa Limura*

The photo goes **full-bleed behind everything**. Type overlays directly on the image — large, confident, left-aligned. A dark gradient vignette left-to-right ensures readability without boxing the photo in.

```
┌─────────────────────────────────────────────┐
│  [full-bleed portrait photograph]           │
│                                             │
│  Brand & Content                            │  ← DM Serif, ~6vw
│  Marketing Strategist                       │
│                                             │
│  I turn ideas into brands                   │  ← sub-headline
│  people connect with.                       │
│                                             │
│  [ Explore Work → ]  [ Download CV ]        │
│                                             │
│  ░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░  │  ← stat strip
│  3+ yrs  ·  7+ sectors  ·  4 markets       │
└─────────────────────────────────────────────┘
```

**How it's different from current:**
- Photo is the canvas, not a column. Type lives on the image.
- Gradient wash bleeds from the left into the photo — maroon-tinted, not generic black.
- Stat strip is part of the photo, overlaid at the bottom edge.

**Token decisions:**
- Background: none (photo fills viewport)
- Overlay gradient: `linear-gradient(to right, rgba(28,8,10,0.82) 0%, rgba(28,8,10,0.4) 55%, transparent 100%)`
- Headline colour: `var(--cream)` on dark left zone
- CTA primary: `var(--gold)` text on `var(--maroon)` pill — reversed from current for contrast against the dark overlay

---

### Direction B — Oversized Type / Kinetic
*Inspired by: SHAGA, TIMELESS CRAFT, DID GLOBAL CINEMA*

Espresso-black background. The name **DEBORAH** runs at display scale (~14vw), breaking across two lines with a maroon rule between them. A single tight headshot sits as a cut-out inside the letterforms or beside them. A slow-moving marquee ticker runs below with services listed.

```
┌─────────────────────────────────────────────┐
│                                             │
│  DEBORAH                   [headshot oval]  │  ← ~14vw, cream
│  ────────────────────────────────────────   │  ← 1px maroon rule
│  IFEOLUWA                                   │
│                                             │
│  Brand & Content Marketing Strategist       │  ← 14px sans, gold
│  Strategic marketing · Storytelling ·       │
│  Content systems that convert               │
│                                             │
│  ◀ Social Media · Content Marketing · Brand Strategy · Community · ▶  │
│    (slow scrolling ticker, maroon bg strip)                            │
└─────────────────────────────────────────────┘
```

**How it's different from current:**
- Name as the visual anchor — not a headline *about* her but *of* her.
- Dark-ground inverts the current light palette — creates contrast between Hero and the cream About section below.
- Kinetic ticker replaces the static stat strip with something alive.

**Token decisions:**
- Background: `var(--espresso)`
- Headline: DM Serif Display at `clamp(10vw, 14vw, 180px)`, colour `var(--cream)`
- Rule: `2px solid var(--maroon)`
- Ticker background: `var(--maroon)`, text `var(--cream)`, separator `var(--gold)`
- Headshot treatment: oval crop, `border: 2px solid var(--gold)`

---

### Direction C — Asymmetric Editorial Grid
*Inspired by: Dribbble homepage, Red Antler, "The world's destination for design"*

A clean, structured editorial layout. Left column holds a **tall running eyebrow + headline stacked vertically** in the left ~40% of the grid. Right column holds the portrait in an asymmetric crop (taller-than-wide, slight rotation or offset). Stats run as a **vertical list** beside the portrait, not a horizontal strip.

```
┌─────────────────────────────────────────────┐
│                                             │
│  Brand · Content · Strategy    ┌──────────┐ │  ← 10px eyebrow
│                                │          │ │
│  I turn ideas                  │  Photo   │ │  ← headline: serif
│  into brands                   │  portrait│ │    ~5vw
│  people                        │          │ │
│  connect with.                 └──────────┘ │
│                                3+   7+   4  │  ← vertical stats
│  Strategic marketing for       yrs  sec  mkt│
│  brands that want results.                  │
│                                             │
│  [ Explore Work → ]  [ Download CV ]        │
└─────────────────────────────────────────────┘
```

**How it's different from current:**
- Stats become a cluster beside the photo, not a strip below — they anchor the portrait rather than hanging loose.
- Headline breaks across four lines, each left-ragged — editorial rather than centered/balanced.
- No border between text and photo columns: they overlap slightly, creating depth.

**Token decisions:**
- Background: `var(--cream)`
- Photo container: slight `rotate(-1.5deg)` transform for tension
- Stats: DM Serif numerals, very small sans labels, stacked vertically
- Eyebrow: no uppercase — sentence case, `var(--maroon)`, thin tracking

---

## Recommendation

**Direction B** is the boldest departure and the most memorable. The name-as-hero is rare in marketing portfolios — most play it safe with a split layout. It immediately signals someone who thinks about brand identity, because the hero *is* a brand identity move.

**Direction A** is the safest upgrade that still feels fresh — full-bleed portrait with type overlay is a proven editorial pattern and significantly more distinctive than the current split layout.

If the goal is to stand out in a category where most portfolios look the same, **B first, A as fallback.**

---

## Shared Implementation Notes

Whichever direction is chosen, these mechanics apply:

1. **Scroll-triggered entrance** — a single orchestrated sequence on load: photo fades in first (600ms), then headline line by line (staggered 120ms each), then CTAs. One sequence, then done.
2. **Kinetic ticker** (Directions B, optional in A) — CSS `animation: marquee linear infinite` on a `<ul>` duplicated twice for seamless loop. No JS needed.
3. **Photo treatment** — `object-fit: cover`, `object-position: center top`. On mobile, photo drops below the headline stack rather than overlapping.
4. **Reduced motion** — all entrance animations respect `prefers-reduced-motion: reduce` via a `@media` check. Ticker pauses on `prefers-reduced-motion`.
5. **Mobile** — headline scales to `clamp(2.4rem, 8vw, 5rem)`. Full-bleed photo becomes 60vw tall, portrait-cropped. Stats compress to 2-col grid.

---

## Files to Touch

| File | Change |
|---|---|
| `app/components/Hero.tsx` | Full rewrite per chosen direction |
| `app/globals.css` | Add `@keyframes marquee` if ticker used |
| No new dependencies needed | Motion primitives already installed |

---

*Last updated: based on Supahero.io gallery review, December 2026.*
