# Wild Heaven Safari Bardiya Resort: Website

React 18 + Vite frontend with a small Express API for enquiries and a staff dashboard.
Built to the *Website Improvement & Redevelopment Report*: WhatsApp-first, manual confirmation, no online payments in release one.

## Quick start
```bash
npm install
cp .env.example .env        # edit values
npm run dev                 # frontend on http://localhost:5173
npm run server:dev          # API on http://localhost:8080 (separate terminal)
```
Without `VITE_API_URL` the site still works: enquiries open WhatsApp with a prefilled message (not stored).

## Before launch: confirm with management (all in `src/data/site.js`)
- Final domain, email address, which phone number is WhatsApp-enabled
- Room types, capacities, and **prices** (`rate: null` means "quoted on enquiry")
- Check-in/out times, dining details, real room and food photos
- Genuine guest reviews (`TESTIMONIALS`)
- Privacy / terms / cancellation text (`src/pages/Legal.jsx`) reviewed locally
- Update domain in `public/sitemap.xml`, `public/robots.txt`, `index.html`

## Deploy
**Frontend, Vercel** (dev/preview): import the repo; framework Vite; build `npm run build`; output `dist`.
Env: `VITE_API_URL`, `VITE_WHATSAPP_NUMBER`, `VITE_GA_ID`. `vercel.json` handles SPA routing.

**Frontend + API, Render**: `render.yaml` is a Blueprint (static site + Node web service).
API env: `ADMIN_TOKEN` (long random string), `ALLOWED_ORIGINS` (your site URLs, comma-separated), `DATABASE_URL` (Render PostgreSQL).
Without `DATABASE_URL` the API uses a JSON file, which is for testing only and is wiped on Render redeploys.

## Staff dashboard
Open `/admin`, enter `ADMIN_TOKEN`. Search, filter, change status, export CSV.
(Single shared token for release one. Move to individual staff logins with roles when more staff need access.)

## Structure
```
src/data/site.js      business facts, rooms, experiences, images
src/pages/            one file per route
src/components/       Layout, forms, shared bits
server/               Express API (Zod validation, rate limit, Helmet, CORS, Postgres/JSON store)
```

## Notes
- Analytics events: whatsapp_click, enquiry_form_start, enquiry_submit_success, travel_partner_submit, phone_click, email_click, brochure_download.
- Trade brochure link points to `/wild-heaven-travel-trade-brochure.pdf`. Add the PDF to `public/` when ready.
- Pages are client-rendered. For stronger SEO later, add pre-rendering or move to a framework with SSR.
