<div align="center">

# HALDEN

**A luxury watch store with a live 3D watch, a configurator and a full checkout.**

React · Three.js · Framer Motion · Tailwind CSS

![Halden preview](public/thumbnail.png)

</div>

---

## Overview

Halden is a portfolio concept for an independent Swiss watchmaker. The centrepiece is a **procedural 3D watch built entirely in code**: lathe-turned case, applied indices, sunburst dial, bracelet links, a moving movement inside. Its hands show **your real local time**, with a smooth sweeping seconds hand.

> Frontend only. Catalogue data is in `src/data/watches.js`. The bag is stored in `localStorage`. Ready to connect to Shopify or a custom backend.

## 3D

| Scene | Where | What it does |
|---|---|---|
| **Hero watch** | Home | Real-time hands. Turns and slides as you scroll, leans toward the cursor |
| **Exploded movement** | Home "Inside" | Scroll pulls the crystal, hands, dial and bezel apart to reveal spinning gears, the balance wheel and jewels |
| **Product viewer** | Product page | Drag to rotate. Strap and size changes update the model live |
| **Configurator** | `/configure` | Model, case metal, dial, hands, strap and engraving, all rendered instantly |

Every watch variant (Meridian dress, Tide diver with bezel, Atlas GMT with a 24h ring, Lune with a moonphase window) comes from one parametric model. Collection cards use a matching generated SVG.

## Features

- **Collection:** family tabs (synced to the URL), case and size filters, price range slider, sort, wishlist, quick add, mobile filter drawer
- **Product:** 3D viewer, size, strap swatches with price changes, optional engraving (24 characters), specs, also-like
- **Configurator:** 6 steps, live price breakdown, shareable build links (`?line=lune&case=gold…`), reset
- **Bag drawer, then a 4-step checkout:** details, delivery (courier, express or boutique pickup), payment (card formatting, demo only), review, confirmation
- **Craft:** scroll-drawn timeline, count-up stats. **Boutiques:** appointment booking with date and time slots and a confirmation code
- Smooth scroll, split-text reveals, parallax, image reveals, magnetic buttons, fully responsive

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

Designed and developed by **Khizar Amin**, portfolio project. Halden is a fictional brand. Lifestyle photos from Unsplash.

</div>
