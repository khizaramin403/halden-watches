<div align="center">

# HALDEN

**A luxury watch store with a real watch taken apart in 3D, a configurator and a full checkout.**

React · Framer Motion · Tailwind CSS

![Halden preview](public/thumbnail.png)

</div>

---

## Overview

Halden is a portfolio concept for an independent Swiss watchmaker. The centrepiece is **a real watch photo taken apart in 3D**: straps and buckle, case, crown, dial, hands and crystal are cut from one top-down photo and separate on scroll over a real calibre. The dial is retouched with the Halden mark, and its hands show **your real local time**, with a sweeping seconds hand.

> Frontend only. Catalogue data is in `src/data/watches.js`. The bag is stored in `localStorage`. Ready to connect to Shopify or a custom backend.

## The watch, from one real photo

| Scene | Where | What it does |
|---|---|---|
| **Hero watch** | Home | Real photo with live hands. Scrolling dives the camera into the dial |
| **Exploded watch** | Home "Inside" | Scroll tears the real photo into straps, case, crown, dial, hands and crystal, revealing the movement |
| **Live view** | Product page | The real watch in this model's case, dial, hands and strap. Tilts with the cursor; strap and size changes apply live |
| **Configurator** | `/configure` | Model, case metal, dial, hands, strap and engraving, applied to the real photo instantly. "Take it apart" explodes your build |

Every build is the same real photo, re-finished in the browser: the case is toned to steel, 18k gold or black DLC, the dial is recoloured with its grain and sunburst kept, hands are redrawn in gold, silver or blued steel, and the black leather strap is lifted to cognac, navy rubber or a steel bracelet. Tide adds a diver bezel, Atlas a two-tone GMT bezel and a red GMT hand on Geneva time, and Lune a moonphase window that shows tonight's real moon. No WebGL, so it loads fast and works everywhere.

## Features

- **Collection:** family tabs (synced to the URL), case and size filters, price range slider, sort, wishlist, quick add, mobile filter drawer
- **Product:** photo and detail shots plus a live view of the real watch, size, strap swatches with price changes, optional engraving (24 characters), specs, also-like
- **Configurator:** 6 steps, live price breakdown, shareable build links (`?line=lune&case=gold…`), reset
- **Bag drawer, then a 4-step checkout:** details, delivery (courier, express or boutique pickup), payment (card formatting, demo only), review, confirmation
- **Craft:** scroll-drawn timeline, count-up stats. **Boutiques:** appointment booking with date and time slots and a confirmation code
- Smooth scroll, split-text reveals, parallax, image reveals, magnetic buttons, fully responsive

## Quality pass

- Real product photography (Unsplash, checked for visible third-party logos) with responsive `srcset`, lazy loading and a skeleton fade-in
- `prefers-reduced-motion` turns off smooth scroll
- No 3D library: the watch is CSS 3D transforms over one progressively loaded photo. Vendor code split into cached `react` and `motion` chunks (entry bundle ~28 kB)
- Open Graph and Twitter card tags, mobile layouts checked at 375px for horizontal overflow

## Tech stack

| Layer | Tools |
|---|---|
| Framework | React 19, Vite 8, React Router 7 |
| Motion | Framer Motion, Lenis |
| Styling | Tailwind CSS v4 (black and champagne gold) |
| Fonts and icons | Cormorant Garamond, Manrope, Lucide |

## Pages

`/` · `/collection` · `/watch/:id` · `/configure` · `/craft` · `/boutiques` · `/checkout` · `404` · `/showcase` (thumbnail layout)

## Run

```bash
npm install
npm run dev     # http://localhost:5173
npm run build
```

Deploys to Vercel or Netlify as-is (SPA rewrites included).

## Scope and next steps

**Done:** complete responsive storefront with the real-photo watch, configurator, bag, checkout UI and appointments.
**If a client needs it:** Stripe or Shopify checkout, inventory and order backend, CMS, real booking calendar.

---

<div align="center">

Designed and developed by **Khizar Amin**, portfolio project. Halden is a fictional brand. Photos from Unsplash.

</div>
