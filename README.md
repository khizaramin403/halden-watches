<div align="center">

# HALDEN

**A luxury watch store with a real watch taken apart in 3D, a configurator and a full checkout.**

React · Three.js · Framer Motion · Tailwind CSS

![Halden preview](public/thumbnail.png)

</div>

---

## Overview

Halden is a portfolio concept for an independent Swiss watchmaker. The centrepiece is **a real watch photo taken apart in 3D**: straps and buckle, case, crown, dial, hands and crystal are cut from one top-down photo and separate on scroll over a real calibre. The dial is retouched with the Halden mark, and its hands show **your real local time**, with a sweeping seconds hand.

> Frontend only. Catalogue data is in `src/data/watches.js`. The bag is stored in `localStorage`. Ready to connect to Shopify or a custom backend.

## 3D

| Scene | Where | What it does |
|---|---|---|
| **Hero watch** | Home | Real photo with live hands. Scrolling dives the camera into the dial |
| **Exploded watch** | Home "Inside" | Scroll tears the real photo into straps, case, crown, dial, hands and crystal, revealing the movement |
| **Product viewer** | Product page | Drag to rotate. Strap and size changes update the model live |
| **Configurator** | `/configure` | Model, case metal, dial, hands, strap and engraving, all rendered instantly |

Every watch variant (Meridian dress, Tide diver with bezel, Atlas GMT with a 24h ring, Lune with a moonphase window) comes from one parametric model. Collection cards, the product gallery, family tiles, the bag and checkout use **real watch photos**. A parametric 3D model drives the product page's 3D tab and the configurator, where a photo cannot show your build.

## Features

- **Collection:** family tabs (synced to the URL), case and size filters, price range slider, sort, wishlist, quick add, mobile filter drawer
- **Product:** photo and detail shots plus a live 3D tab, size, strap swatches with price changes, optional engraving (24 characters), specs, also-like
- **Configurator:** 6 steps, live price breakdown, shareable build links (`?line=lune&case=gold…`), reset
- **Bag drawer, then a 4-step checkout:** details, delivery (courier, express or boutique pickup), payment (card formatting, demo only), review, confirmation
- **Craft:** scroll-drawn timeline, count-up stats. **Boutiques:** appointment booking with date and time slots and a confirmation code
- Smooth scroll, split-text reveals, parallax, image reveals, magnetic buttons, fully responsive

## Quality pass

- Real product photography (Unsplash, checked for visible third-party logos) with responsive `srcset`, lazy loading and a skeleton fade-in
- Every 3D canvas sits in an error boundary: if WebGL or a texture fails, the page falls back to photos instead of going blank
- `prefers-reduced-motion` turns off smooth scroll and renders 3D on demand instead of every frame
- Vendor code split into cached `react`, `motion` and `three` chunks (entry bundle ~25 kB)
- Open Graph and Twitter card tags, mobile layouts checked at 375px for horizontal overflow

## Tech stack

| Layer | Tools |
|---|---|
| Framework | React 19, Vite 8, React Router 7 |
| 3D | Three.js, @react-three/fiber, @react-three/drei (local lightformer studio, no HDR download) |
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

**Done:** complete responsive storefront with 3D product, configurator, bag, checkout UI and appointments.
**If a client needs it:** Stripe or Shopify checkout, inventory and order backend, CMS, real booking calendar.

---

<div align="center">

Designed and developed by **Khizar Amin**, portfolio project. Halden is a fictional brand. Photos from Unsplash.

</div>
