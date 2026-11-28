# Discover Tump — The Heart of Makran

A premium regional portal for **Tump, Balochistan, Pakistan** and its surrounding villages. The application combines tourism storytelling, village profiles, heritage documentation, community directories, an interactive map, a moderation queue and a role-based administration dashboard.

> **Research date:** 27 November 2026. Every substantive claim on the site carries a source label and link. Where a fact could not be verified, the interface says **“Information not yet verified”** instead of guessing.

## Quick start

```bash
npm install
npm run dev          # frontend at http://localhost:5173
```

The frontend works without a backend using a reviewed local seed dataset (stored in browser `localStorage`). To run the API:

```bash
npm install --prefix server
npm run server       # http://localhost:4000
```

Copy `.env.example` to `.env` in `server/` and set secrets:

```bash
JWT_SECRET=replace-with-a-long-random-string
SUPER_ADMIN_PASSWORD_HASH=<bcrypt hash>
CORS_ORIGIN=http://localhost:5173
MONGODB_URI=mongodb://127.0.0.1:27017/discover-tump   # optional; in-memory fallback otherwise
```

Then run the frontend with `VITE_API_URL=http://localhost:4000` in `.env.local`.

To regenerate the API seed file after editing frontend seed data:

```bash
npm run seed:api
```

## Technology

- **Frontend:** React 18, TypeScript, Vite, Tailwind CSS, React Router, React Leaflet + OpenStreetMap, Lucide icons.
- **Backend:** Node.js, Express, MongoDB/Mongoose (with a seeded in-memory fallback for local development), JWT authentication, bcrypt password hashes, role-based access control, helmet, CORS and rate limiting.
- **SEO:** descriptive titles/meta, canonical URLs, JSON-LD, generated `sitemap.xml` and `robots.txt` at build time. Set `VITE_SITE_URL` for the production domain.
- **i18n:** English, Urdu and Balochi language selection; full RTL layout for Urdu/Balochi; translation-ready localised content fields. Local Balochi names are never machine-translated. Balochi interface labels remain English until native-speaker review is complete, and the UI says so openly.

## Build and checks

```bash
npm run build
npm run preview
npm run typecheck
```

## Site map

| Route | Purpose |
| --- | --- |
| `/` | Cinematic hero, introduction, region cards, categories, statistics, updates, map, community CTA |
| `/villages` | Searchable, sortable, filterable village directory with map |
| `/villages/:slug` | Detailed profiles: Tump, Balicha, Mand, Zamoran and reported localities |
| `/history` | Tump Qalat, ancient Makran context, timeline, heritage photographs |
| `/culture` | Language, clothing, embroidery, music, poetry, food, weddings, crafts |
| `/geography` | Makran location, Nihing Kaur reference, landscapes, climate questions |
| `/agriculture` | Date palms, smallholder farming, livestock, markets and local economy |
| `/education`, `/healthcare`, `/businesses` | Searchable directories with empty states and official verification links |
| `/tourism` | Documented places separated from suggested exploration |
| `/district` | 2026 district status, reported offices, development and announcements |
| `/news`, `/news/:slug` | Sourced articles with dates, authors, images and references |
| `/map` | Interactive Leaflet map, category filters, search, popups and profile links |
| `/gallery` | Categorised photography with lightbox, captions and credits |
| `/contribute` | Moderated community submission form |
| `/search` | Global search across villages, directories, articles, culture, photos and services |
| `/admin` | Authentication, role-based dashboard, review queue and record management |

## Research basis

Primary and secondary records used for verified facts:

1. Pakistan Bureau of Statistics — [Census 2023 detailed results](https://www.pbs.gov.pk/result-excel/) and [dashboard](https://census23.pbs.gov.pk/). Tump city **49,269** and Tump Tehsil **147,041** are 2023 census figures, not current-district estimates. Mother-tongue figure **146,567 Balochi** is for Tump Tehsil in 2023.
2. Department of Archaeology and Museums, Pakistan — [Tump Qalat record 8683](https://doam.gov.pk/public/sites/8683). Cemetery, 2nd century BCE–2nd century CE, right bank of Nihing Kaur, coordinates **26.125000, 62.379166667**, private ownership, not legally protected.
3. [Daily Times](https://dailytimes.com.pk/1462120/cm-bugti-announces-establishment-of-tump-district-to-boost-governance/) and [Balochistan 24](https://balochistan24.com/en/2026/03/09/notification-issued-for-creation-of-new-tump-district/) — March 2026 reporting on the district notification.
4. [Radio Pakistan](https://www.radio.gov.pk/12-05-2026/tump-enters-new-era-of-development-after-becoming-district) — 12 May 2026 report on the first Khuli Kachehri, DC/DPO participation and development initiatives.
5. OpenStreetMap — [Tump node](https://www.openstreetmap.org/node/2472261976), [Mand node](https://www.openstreetmap.org/node/2472238237). Map data © OpenStreetMap contributors, ODbL.
6. Local reporting on roads around Tump — used only as a lead for reported localities; no coordinates or facility claims were inferred.
7. Supplied community photograph collection — captions are deliberately cautious pending subject, photographer and permission confirmation.

## What remains unverified (intentionally)

- **Balicha:** no independently verified coordinates, population, history, schools, hospitals, landmarks or businesses. The profile is an open framework requesting these from residents.
- **Kolahoo, Meerabad, Nasirabad, Nizarabad:** named in local road reporting; exact geography and details require verification.
- **Zamoran:** listed in secondary administrative reporting; no coordinates or local facility records verified.
- **Schools, hospitals, clinics, pharmacies and businesses:** no fabricated listings. Directories work but start empty with clear empty states and official verification links.
- **Climate, rainfall, water resources, agriculture production, market prices, district boundaries, official contact details:** not published until sourced.
- **Photographs:** supplied images are labelled by source folder; exact subjects, photographers and permissions need confirmation.
- **Balochi interface text:** awaits native-speaker review; English labels are shown with RTL layout support rather than machine translation.

## Administration

- Local demo mode: no credentials are stored in the frontend; choose a demo role explicitly. Data stays in the browser.
- API mode: login posts to `/api/auth/login`; the JWT is kept in `sessionStorage`; all write endpoints require `super-admin` or `editor`; deletion requires `super-admin`; community submissions are public but always `pending` until a reviewer acts.
- Configure bcrypt hashes via environment variables. Never commit real passwords or JWT secrets.

## Photo credits and rights

All photographs in `public/photos/` were supplied with the project. They are treated as community-submitted material: captions do not claim specific locations or people until contributors confirm them and grant permission. Replace or remove any image if rights cannot be established.
