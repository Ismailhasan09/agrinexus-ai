# AgriNexus AI

**From a leaf photo to a loan-ready farm record.**
A Bangla-first agricultural intelligence platform for smallholder rice farmers in Bangladesh — Aethermind 2026 · Category: Agriculture (Agritech) · Primary SDG target **2.3** (supporting 2.4, 8.10).

> ⚠️ **Round 1 static prototype.** This repository currently contains only a static, frontend-only mockup and documentation, as allowed before 11 December 2026, 12:00 PM.
> There is **no backend, database schema, API integration or AI/ML implementation** in this codebase yet. Every number, name, price, satellite image and news headline in the UI is **simulated sample data** (`src/data/sample.ts`).

---

## What the prototype shows

| Route | Screen | Purpose |
|---|---|---|
| `/` | Landing page | Problem, farmer journey, features, SDG impact, business model, 10-day build plan |
| `/app/` | Dashboard | Field health, weather & stress alerts, services, season ledger, prices, news |
| `/app/crop-doctor/` | Crop Doctor | Leaf-photo disease check with confidence, alternatives and expert-reviewed steps (3 sample results) |
| `/app/satellite/` | Satellite view | Field NDVI / true-colour layer, image quality, stressed area, season-vs-usual trend |
| `/app/planner/` | Crop Planner | Season irrigation need, pump hours, full cost breakdown, monthly cash plan, expected profit |
| `/app/market/` | Marketplace | Buy / sell / orders, price guide, passport trust badges |
| `/app/news/` | Agri news | Personalised headlines with short Bangla summaries and source links |
| `/app/passport/` | Digital Farm Passport | Timeline, ledger, consent-based sharing, financial readiness (not a credit score) |

Interactive elements (tabs, filters, layer switch, sample picker) only switch between pre-written sample states in the browser.

### বাংলা / English

Every page is fully bilingual. Use the **বাংলা | English** switch in the top bar (or the sidebar on desktop). Bangla is the default.
Both languages are written into the static HTML and CSS shows the chosen one (`html[data-lang]`), so the site needs no server. The choice is remembered in the visitor's browser (`localStorage`). Text pairs live next to each component and in `src/data/sample.ts`; the `<T bn="…" en="…" />` helper is in `src/components/T.tsx`.

## Run locally

```bash
npm install
npm run dev        # http://localhost:3000
```

## Build & deploy (static)

```bash
npm run build      # writes a static site to ./out
```

`next.config.ts` uses `output: "export"`, so `out/` can be hosted on **Vercel**, **Netlify** or **GitHub Pages**.
For GitHub Pages under a project path (`https://<user>.github.io/<repo>/`) add `basePath: "/<repo>"` to `next.config.ts` before building.

## Tech stack

- **Now (Round 1):** Next.js 16 (App Router, static export), TypeScript, Tailwind CSS v4, hand-written SVG charts and illustrations.
- **Planned (build phase, 11–20 Dec 2026):** FastAPI, Supabase (PostgreSQL, Auth, Storage, row-level security), PyTorch MobileNetV3 rice-leaf classifier, Copernicus Sentinel Hub (Sentinel-2 L2A), Open-Meteo, NASA POWER, Leaflet + OpenStreetMap.

## Project structure

```
src/
  app/
    page.tsx              # landing page
    app/                  # farmer app (dashboard + 7 feature screens)
  components/             # UI kit, icons, SVG charts, generated field mosaic, illustrations
  data/sample.ts          # ALL sample data (simulated)
  lib/bn.ts               # Bangla digit + taka formatting helpers
public/screens/           # screenshots of this prototype used on the landing page
```

## Secrets

Never commit API keys, database URLs or tokens. Put them in `.env.local` (already git-ignored by `.env*`) during the build phase, and use server-side environment variables on the host.

## AI assistance & third-party disclosure

As required by the Aethermind 2026 rulebook (§7.2):

- **AI coding assistance:** UI design, page layout and frontend code in this repository were produced with the help of **Claude (Anthropic)**, then reviewed by the team.
- **AI-generated visuals:** the satellite field mosaics, the blurry "unable to identify" leaf and the remaining produce thumbnails are original programmatic SVG illustrations, created with AI assistance and labelled in the UI as simulated/illustrations. No real satellite imagery is used yet.
- **Real photographs:** a few real photos from Wikimedia Commons are shown (stored in `public/photos/`, credited on each image). They are reference photos, not data from our users or fields. See *Photo credits* below.
- **Open-source packages:** Next.js, React, Tailwind CSS, TypeScript, ESLint (see `package.json`).
- **Fonts (Google Fonts, SIL Open Font License):** Bricolage Grotesque, Inter, Anek Bangla, Hind Siliguri, JetBrains Mono.
- **Design research:** public agritech websites were reviewed for general layout patterns only; no code, text, logos or images were copied.
- **Planned external data/APIs** (to be integrated from 11 Dec and credited in-app): Copernicus Sentinel-2 / Sentinel Hub, Open-Meteo, NASA POWER, OpenStreetMap, RiceLeafDiseaseBD dataset (license to be confirmed before training).

## Photo credits

All from [Wikimedia Commons](https://commons.wikimedia.org), used under their open licences. The list is also in `src/data/photos.ts`.

| Photo | Author | Licence |
|---|---|---|
| [Farmer working in a field, Bangladesh](https://commons.wikimedia.org/wiki/File:Farmer_working_in_a_field,_Bangladesh.jpg) | Md. Alamgir Kobir | CC BY-SA 4.0 |
| [Rice harvesting by farmers in a wetland field, Bangladesh 2026 02](https://commons.wikimedia.org/wiki/File:Rice_harvesting_by_farmers_in_a_wetland_field,_Bangladesh_2026_02.jpg) | A S M Jobaer | CC BY-SA 4.0 |
| [Rice field scene, Kurigram, Bangladesh](https://commons.wikimedia.org/wiki/File:Rice_field_scene,_Kurigram,_Bangladesh.jpg) | Tanvir Rahat | CC BY-SA 4.0 |
| [Paddy Harvest 01](https://commons.wikimedia.org/wiki/File:Paddy_Harvest_01.jpg) | Zaheed Sarwer Khan | CC BY 4.0 |
| [Carrying paddy bales 01](https://commons.wikimedia.org/wiki/File:Carrying_paddy_bales_01.jpg) | Zaheed Sarwer Khan | CC BY 4.0 |
| [Cochliobolus miyabeanus (rice brown spot)](https://commons.wikimedia.org/wiki/File:Cochliobolus_miyabeanus.jpg) | Donald Groth, LSU AgCenter | CC BY 3.0 US |
| [Rice blast symptoms](https://commons.wikimedia.org/wiki/File:Rice_blast_symptoms.jpg) | Donald Groth, LSU AgCenter | Public domain |
| [Naga Bazar vegetables morning](https://commons.wikimedia.org/wiki/File:Naga_Bazar_vegetables_morning.jpg) | NagaBazarRajshahi | CC BY-SA 4.0 |
| [A Bangladeshi woman works on a potato field](https://commons.wikimedia.org/wiki/File:A_Bangladeshi_woman_works_on_a_potato_field.jpg) | Hridoye Mati O Manush | CC BY 2.0 |

Files in `public/photos/` are Wikimedia's 1280 px versions plus 480 px thumbnails (`-sm`); on screen they are only cropped, otherwise unmodified. Each photo keeps its own licence — the MIT licence covers the code, not these photos.

## Team

| Member | University | Role |
|---|---|---|
| _Name_ | _University_ | Frontend / UX |
| _Name_ | _University_ | Backend / security |
| _Name_ | _University_ | AI / geospatial |
| _Name_ | _University_ | Research / business / QA |

## License

[MIT](./LICENSE) — the team keeps full ownership of the product.
