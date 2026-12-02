# AgriNexus AI

**From a leaf photo to a loan-ready farm record.**
A Bangla-first platform for smallholder rice farmers in Bangladesh — Aethermind 2026 · Agritech · SDG 2.3.

<p>
  <img src="public/photos/transplanting-sm.jpg" width="24%" alt="Farmer transplanting rice" />
  <img src="public/photos/harvest-sm.jpg" width="24%" alt="Rice harvest beside a wetland" />
  <img src="public/photos/brownSpot-sm.jpg" width="24%" alt="Brown spot on a rice leaf" />
  <img src="public/photos/potato-sm.jpg" width="24%" alt="Woman harvesting potatoes" />
</p>

<p>
  <img src="public/screens/dashboard.png" width="24%" alt="Dashboard screen" />
  <img src="public/screens/crop-doctor.png" width="24%" alt="Crop Doctor screen" />
</p>

> **Round 1 static prototype.** Frontend only — no backend, database, API or AI code yet (allowed before 11 Dec 2026, 12:00 PM). All data is simulated (`src/data/sample.ts`).

## Features

Crop Doctor · Satellite field health · Crop Planner (water + cost) · Marketplace · Agri news · Digital Farm Passport — in **Bangla and English** (switch in the top bar).

## Run

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # static site in ./out
```

## Stack

Now: Next.js 16, TypeScript, Tailwind CSS v4.
Planned (11–20 Dec): FastAPI, Supabase, PyTorch MobileNetV3, Sentinel Hub, Open-Meteo, NASA POWER, Leaflet.

## AI & third-party disclosure

- Code and UI built with help from **Claude (Anthropic)**, reviewed by the team.
- Satellite maps, charts and illustrated leaves/produce are AI-assisted SVG illustrations, labelled "simulated" in the app.
- Fonts: Google Fonts (OFL). Planned data sources: Copernicus Sentinel-2, Open-Meteo, NASA POWER, OpenStreetMap.

## Photo credits

Real photos from [Wikimedia Commons](https://commons.wikimedia.org), cropped only. Each keeps its own licence (MIT covers the code only).
Md. Alamgir Kobir (CC BY-SA 4.0) · A S M Jobaer (CC BY-SA 4.0) · Tanvir Rahat (CC BY-SA 4.0) · Zaheed Sarwer Khan (CC BY 4.0, 2 photos) · Donald Groth, LSU AgCenter (CC BY 3.0 US; public domain) · NagaBazarRajshahi (CC BY-SA 4.0) · Hridoye Mati O Manush (CC BY 2.0). Links to each original are in `src/data/photos.ts` and on the photos in the app.

## Team

| Member | Role |
|---|---|
| _Name_ | Frontend / UX |
| _Name_ | Backend |
| _Name_ | AI / geospatial |
| _Name_ | Research / business |

## License

[MIT](./LICENSE)
