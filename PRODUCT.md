# Product

<!-- impeccable:product-schema 1 -->

Inferred from the repository and the rebrand brief. No structured question tool was available in this session, so nothing below was confirmed in a live interview.

## Platform

web

## Users

People deciding whether to talk to Colton Fouch about endpoint strategy, identity, or live production: infrastructure peers, hiring managers, and recruiters. They arrive with a name or a link and need the role, the proof, and a way to write.

## Product Purpose

coltonfouch.com is Colton Fouch's personal and professional site. It presents the work he already did, the decisions behind it, and how to reach him. Success is a visitor who can find the experience, the stack, and info@coltonfouch.com without a new claim being invented for them.

## Positioning

The site is the record of one person's path, from Guitar Center helpdesk through Patagonia platform management, told through his roles and the work he did in them.

## Capabilities and Constraints

- Astro 5, static output in `dist`. `site` is `https://coltonfouch.com`. Sitemap integration stays.
- Every page is a painting that moves: `src/layouts/Film.astro`, `src/scripts/film.js`, `src/styles/film.css`. `/` is about Colton as a person; the professional record (experience, about, stack, contact) is at `/work/`. Scrolling moves a camera around the painting, one shot per `data-shot` section. The case studies were retired in Dec 2026; `public/_redirects` sends `/case-studies/*` to `/work/`. Old `/#experience`-style links forward to `/work/`.
- The painting and its helpers are in `art/film/`: `art.webp` (the picture), `depth.png` (near is white, for parallax), `move.png` (red water, green sky, blue hair and leaves) and `tape.mp3` (an original loop, off until asked). New art means new helpers and re-aimed shots; both use pixels in a 1536 x 1024 picture.
- The opening plays once per visit (`public/film-init.js`), never with reduced motion, and any scroll, click or key ends it. Without WebGL or JavaScript the pages show the still painting and all the text.
- The song list is in `src/data/site.ts` and is updated by hand. Songs must link back to Spotify.
- `/` loads Ventura weather in the browser from `api.open-meteo.com` (no key, non-commercial, attribution link required beside the forecast). It is the only third-party host the CSP allows.
- Hosting is Cloudflare Pages (project `coltonfouch`). `.github/workflows/deploy.yml` deploys `main` to production and same-repo PRs to noindex previews; it needs the `CLOUDFLARE_API_TOKEN` repo secret. Response headers live in `public/_headers`.
- `npm ci && npm run build` must succeed on Node 22.
- Factual copy, metrics, roles, and the email stay. No new claims or metrics.
- Raw hex colors are allowed only in `src/styles/tokens.css`. The build fails otherwise.

## Brand Commitments

FOUCH brand system supplied with this rebrand (guide text is v2.3.0; the cream avatar is the v2.2 character). Dark is Night and Graphite with Sunset Orange as the accent. Light is Adobe Cream with the Low Sun family. Sunset Orange is never text or a text fill on cream. Type is Archivo 800 for display, Inter for body, JetBrains Mono for labels and codes. Use the wordmark and the cream clay avatar. WCAG AA. Since Dec 2026 the site has one palette, like a film, and no theme toggle.

## Evidence on Hand

Live copy is in `src/pages` and `src/components`. Brand marks and the cream avatar are in `public/brand/`. Do not invent customers, benchmarks, or resume claims that are not already in those files.

## Product Principles

- Keep the record. Presentation can tighten. Facts cannot grow.
- The offer and the email are visible without hunting.
- One accent does the work. Orange on Night, Low Sun on cream.
- The page is a site, not a terminal and not a personal dashboard.

## Accessibility & Inclusion

WCAG AA for text. Visible focus. Hit targets at least 44px. `prefers-reduced-motion` turns off the opening, the camera drift and all movement in the painting.
