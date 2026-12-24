# Product

<!-- impeccable:product-schema 1 -->

Inferred from the repository and the rebrand brief. No structured question tool was available in this session, so nothing below was confirmed in a live interview.

## Platform

web

## Users

People deciding whether to talk to Colton Fouch about endpoint strategy, identity, or live production: infrastructure peers, hiring managers, and recruiters. They arrive with a name or a link and need the role, the proof, and a way to write.

## Product Purpose

coltonfouch.com is Colton Fouch's personal home on the web, about him as a whole person. Work is one part of it. Success is a visitor who comes away knowing who he is and how to write to him, without a new claim being invented.

## Positioning

The site is the record of one person's path, from Guitar Center helpdesk through Patagonia platform management, told through his roles and the work he did in them.

## Capabilities and Constraints

- Astro 5, static output in `dist`. `site` is `https://coltonfouch.com`. Sitemap integration stays.
- One white page, `src/pages/index.astro`, about Colton as a person: who he is, what he does with his days, a short work list, songs and Ventura's weather. Copy is in `src/data/site.ts`. The work page was retired in Dec 2026; `public/_redirects` sends `/work/` and `/case-studies/*` to `/#work`.
- Weather (`src/components/Sky.astro`, `src/scripts/sky.js`): the browser asks `api.open-meteo.com` (no key, non-commercial, attribution link required beside the forecast). Sunrise and sunset are worked out in the page. Dragging the sun shows the forecast for that hour of today.
- Songs (`src/components/Songs.astro`, `src/data/songs.json`): the last four played. `.github/workflows/songs.yml` asks Spotify every three hours, commits the file when it changes and redeploys. Setup is in `docs/spotify.md`. Every song links back to Spotify, and covers are shown whole, with nothing on top of them.
- The CSP allows two third-party hosts: `api.open-meteo.com` for weather and `i.scdn.co` for album covers.
- Hosting is Cloudflare Pages (project `coltonfouch`). `.github/workflows/deploy.yml` deploys `main` to production and same-repo PRs to noindex previews; it needs the `CLOUDFLARE_API_TOKEN` repo secret. Response headers live in `public/_headers`.
- `npm ci && npm run build` must succeed on Node 22.
- Factual copy, metrics, roles, and the email stay. No new claims or metrics.
- Raw hex colors are allowed only in `src/styles/tokens.css`. The build fails otherwise.

## Brand Commitments

FOUCH brand system supplied with this rebrand (guide text is v2.3.0; the cream avatar is the v2.2 character). Dark is Night and Graphite with Sunset Orange as the accent. Light is Adobe Cream with the Low Sun family. Sunset Orange is never text or a text fill on cream. Type is Archivo 800 for display, Inter for body, JetBrains Mono for labels and codes. Use the wordmark and the cream clay avatar. WCAG AA. Since Dec 2026 the site doesn't use this system: it is white, ink and one blue, in Schibsted Grotesk, with no theme toggle.

## Evidence on Hand

Live copy is in `src/pages` and `src/components`. Brand marks and the cream avatar are in `public/brand/`. Do not invent customers, benchmarks, or resume claims that are not already in those files.

## Product Principles

- Keep the record. Presentation can tighten. Facts cannot grow.
- The offer and the email are visible without hunting.
- One accent does the work. Orange on Night, Low Sun on cream.
- The page is a site, not a terminal and not a personal dashboard.

## Accessibility & Inclusion

WCAG AA for text. Visible focus. Hit targets at least 44px. Motion only answers a touch or a pointer, and `prefers-reduced-motion` turns off the records' turn.
