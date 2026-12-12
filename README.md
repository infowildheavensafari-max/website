# Wild Heaven Safari: React website + payment backend

    wild-heaven-resort/
      client/   React (Vite) website
      server/   Node + Express API: price check, payment session, payment webhook

## Run on your computer
1. Install Node.js 18+.
2. `npm run install:all`
3. `cp server/.env.example server/.env` and fill in the keys.
4. Terminal 1: `npm run dev:server` (port 3000)
5. Terminal 2: `npm run dev:client`, then open http://localhost:5173

## Deploy (one server runs everything)
`npm run install:all && npm run build`, then `npm start`.
On Render or Railway use that install/build command and `npm start` as the start command.
Set the variables from `server/.env.example` on the host, and set BASE_URL to your real https address.

## Add your photos
Copy photos into `client/public/images/` and list them in `client/src/images.js` (for example `hero: '/images/hero.jpg'`).

## Change prices or text
Prices: `server/server.js` (the real prices) and `client/src/pricing.js` (what guests see). Keep both the same.
Text: `client/src/App.jsx`.

## Payments
Card numbers never touch your site. The guest is sent to the payment provider's hosted page; the server marks the
booking paid only when the provider's webhook confirms it. The code uses Stripe as a working example. For Global IME
Bank's CyberSource-based gateway, replace only `createPaymentSession()` and the webhook route in `server/server.js`
using the integration document and test credentials the bank gives you.

Not done yet: confirmation emails, a real database (bookings.json is only for testing), and Terms, Refund and Privacy pages.
