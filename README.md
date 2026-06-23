# Texas Premier Roofing — Premium AI Demo Site

> A premier-standard, AI-media-rich rebuild of Texas Premier Roofing & General Contractors — a veteran-owned, Dallas-headquartered roofer serving the whole state of Texas.

**Live demo:** https://texas-premier-roofing.vercel.app _(goes live after deploy)_

---

## What this is

This is a **premium demo concept rebuild** of Texas Premier Roofing's website — an editorial, whitespace-led reimagining built to show what the brand could look like with modern AI media, 3D tooling, and answer-engine-ready content. It is **not** the company's live site. Imagery generated for the concept is labeled as AI-generated; the real Google reviews link out to the company's actual profile so anything can be verified.

The design language is deliberately minimal: black and white with a single restrained bronze accent, a serif display face, and motion that stays out of the way — fitting a "premier service across the state of Texas," quality-over-quantity brand.

## Features

| Area | What it does |
|------|--------------|
| Multi-page site | Home, About, Services (+ Commercial, Restoration, Contracting), Projects, Videos, Team, Reviews, Areas, Contact |
| Google Reviews widget | Live-look 5.0 / 137 rating carousel, real review text, linked to the company's Google profile |
| Certifications marquee | Veteran-Owned, BBB A, RCAT Member, RRL, TX License #01-0695, Licensed & Insured |
| AI inspection assistant | Modal flow: issue → address → urgency → insurance → photo → contact, with an urgent-storm flag |
| Instant estimate | Roof size × material → ballpark range → book a free inspection |
| 3D roof & damage map | Interactive hotspots plus a shingle-color selector |
| Storm / hail / insurance funnel | Four-step restoration process built around the insurance claim |
| Before / after slider | Drag-to-compare real job results, plus a tagged project gallery |
| Real YouTube videos | Three real videos from @TxPremierRoofing via a click-to-load privacy facade |
| Responsive | Mobile-first; iOS/Android safe-area, 44px tap targets, no horizontal overflow |
| SEO + AEO | Per-page titles/descriptions, canonical, Open Graph + Twitter, JSON-LD (RoofingContractor, FAQPage, BreadcrumbList, VideoObject), robots.txt, sitemap.xml, favicon |

## Tech

- Static **HTML / CSS / JS** — no framework, no build step
- **Google Fonts** (Spectral, Manrope)
- Deploys to **Vercel** as a zero-config static site (`index.html` at the repo root)

## Project structure

```
.
├── index.html                  # Home
├── about.html
├── services.html               # Services hub
├── services-commercial.html
├── services-restoration.html
├── services-contracting.html
├── projects.html
├── videos.html
├── team.html
├── reviews.html
├── areas.html
├── contact.html
├── assets/
│   ├── site.css                # Shared styles
│   └── site.js                 # Modals, estimate, slider, hotspots, reveal, YouTube facade
├── media/                      # Images + video (real brand assets + AI-generated media)
├── favicon.png
├── apple-touch-icon.png
├── robots.txt
└── sitemap.xml
```

## Run locally

Open `index.html` by double-click, or serve the folder:

```bash
npx serve .
```

## Deploy

Zero-config static deploy on Vercel — point Vercel at this repo, no build command, output is the repo root. The canonical URLs and sitemap use `https://texas-premier-roofing.vercel.app`; rewrite them if the production domain changes.

## Brand

- **Palette:** near-black `#121212` / true black `#000000`, single bronze accent `#B68A4E` (deep `#8C6A3F`), warm off-white surface `#F4F2EF`, white `#FFFFFF`
- **Type:** Spectral (serif display) + Manrope (body)
- **Radius scale:** `0` · `8px` · `14px` · `999px`

## Integrity / demo disclaimer

This is a **demo concept, not the company's live site.** AI-generated imagery (team portraits, some renders) is labeled as such and should be replaced with real photography before any production use. Certifications shown are verified from authoritative sources (BBB, RCAT, RCAT license listing) — no manufacturer badges are fabricated. The Google review text is the company's real published reviews, and the widget links to the live Google profile for verification.
