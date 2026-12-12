require('dotenv').config();
const express = require('express');
const rateLimit = require('express-rate-limit');
const fs = require('fs');
const path = require('path');
const crypto = require('crypto');
const Stripe = require('stripe');

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY);
const BASE_URL = process.env.BASE_URL || 'http://localhost:3000';
const NPR_PER_USD = Number(process.env.NPR_PER_USD || 133);
const DB_FILE = path.join(__dirname, 'bookings.json'); // replace with a real database in production

// Prices live ONLY on the server, so a guest cannot change what they pay.
const STAY = { room: { label: 'Room', price: 5500, perGuest: true }, dorm: { label: 'Group dorm', price: 1500, perGuest: true }, hall: { label: 'Seminar hall', price: 25000, perGuest: false } };
const ACTIVITIES = { 'Jungle safari': 3500, 'Karnali rafting': 4500, 'Hattisar sunset': 1500, 'Walking safari': 3000, 'Camping': 2500, 'Trekking': 2800 };
const TAX = 0.13;

const readDb = () => (fs.existsSync(DB_FILE) ? JSON.parse(fs.readFileSync(DB_FILE, 'utf8')) : {});
const writeDb = (db) => fs.writeFileSync(DB_FILE, JSON.stringify(db, null, 2));
const saveBooking = (b) => { const db = readDb(); db[b.id] = { ...(db[b.id] || {}), ...b }; writeDb(db); };

function validate(b) {
  const today = new Date().toISOString().slice(0, 10);
  const nights = Math.round((new Date(b.checkout) - new Date(b.checkin)) / 864e5);
  if (!/^\d{4}-\d{2}-\d{2}$/.test(b.checkin) || !/^\d{4}-\d{2}-\d{2}$/.test(b.checkout)) return 'Invalid dates.';
  if (b.checkin < today) return 'Check-in cannot be in the past.';
  if (!(nights >= 1 && nights <= 60)) return 'Check-out must be after check-in.';
  if (!Number.isInteger(b.guests) || b.guests < 1 || b.guests > 50) return 'Invalid number of guests.';
  if (!STAY[b.stay]) return 'Invalid stay type.';
  if (!Array.isArray(b.activities) || b.activities.some((a) => !(a in ACTIVITIES))) return 'Invalid experience.';
  if (typeof b.name !== 'string' || b.name.trim().length < 2 || b.name.length > 100) return 'Enter your name.';
  if (typeof b.email !== 'string' || !/^\S+@\S+\.\S+$/.test(b.email) || b.email.length > 200) return 'Enter a valid email.';
  if (typeof b.phone !== 'string' || b.phone.trim().length < 6 || b.phone.length > 30) return 'Enter a valid phone number.';
  return null;
}

function price(b) {
  const nights = Math.round((new Date(b.checkout) - new Date(b.checkin)) / 864e5);
  const s = STAY[b.stay];
  const stay = s.price * nights * (s.perGuest ? b.guests : 1);
  const acts = b.activities.reduce((sum, a) => sum + ACTIVITIES[a], 0) * b.guests;
  const subtotal = stay + acts;
  const totalNpr = subtotal + Math.round(subtotal * TAX);
  return { nights, totalNpr, usdCents: Math.round((totalNpr / NPR_PER_USD) * 100) };
}

// --- Payment provider. To use a Nepali bank gateway instead, replace ONLY this function:
// create the order on your server, return the bank's hosted payment page URL.
async function createPaymentSession(booking) {
  const s = await stripe.checkout.sessions.create({
    mode: 'payment',
    customer_email: booking.email,
    line_items: [{
      quantity: 1,
      price_data: {
        currency: 'usd',
        unit_amount: booking.usdCents,
        product_data: { name: `Wild Heaven Safari: ${STAY[booking.stay].label}, ${booking.nights} night(s)`, description: `${booking.checkin} to ${booking.checkout}, ${booking.guests} guest(s)` },
      },
    }],
    metadata: { bookingId: booking.id },
    success_url: `${BASE_URL}/?paid=1`,
    cancel_url: `${BASE_URL}/?paid=0#book`,
  });
  return { url: s.url, sessionId: s.id };
}

const app = express();

// Stripe webhook: needs the RAW body, so it is registered before express.json().
app.post('/api/webhook', express.raw({ type: 'application/json' }), (req, res) => {
  let event;
  try {
    event = stripe.webhooks.constructEvent(req.body, req.headers['stripe-signature'], process.env.STRIPE_WEBHOOK_SECRET);
  } catch (err) {
    return res.status(400).send('Invalid signature');
  }
  const obj = event.data.object;
  if (['checkout.session.completed', 'checkout.session.async_payment_succeeded'].includes(event.type) && obj.payment_status === 'paid') {
    const id = obj.metadata && obj.metadata.bookingId;
    if (id) {
      saveBooking({ id, status: 'paid', paidAt: new Date().toISOString(), amountUsd: obj.amount_total / 100 });
      console.log('PAID booking', id); // TODO: email the guest and the hotel here (e.g. nodemailer or Resend)
    }
  }
  if (event.type === 'checkout.session.async_payment_failed' || event.type === 'checkout.session.expired') {
    const id = obj.metadata && obj.metadata.bookingId;
    if (id) saveBooking({ id, status: 'failed' });
  }
  res.json({ received: true });
});

app.use(express.json({ limit: '20kb' }));
const DIST = path.join(__dirname, '..', 'client', 'dist'); // built React app
app.use(express.static(DIST));

app.post('/api/checkout', rateLimit({ windowMs: 60_000, max: 10 }), async (req, res) => {
  try {
    const b = req.body || {};
    const problem = validate(b);
    if (problem) return res.status(400).json({ error: problem });
    const { nights, totalNpr, usdCents } = price(b);
    const booking = {
      id: crypto.randomUUID(), status: 'pending', createdAt: new Date().toISOString(),
      checkin: b.checkin, checkout: b.checkout, nights, guests: b.guests, stay: b.stay, activities: b.activities,
      name: b.name.trim(), email: b.email.trim(), phone: b.phone.trim(), notes: String(b.notes || '').slice(0, 500),
      totalNpr, usdCents,
    };
    const session = await createPaymentSession(booking);
    saveBooking({ ...booking, sessionId: session.sessionId });
    res.json({ url: session.url });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Payment could not start. Please try again or contact us.' });
  }
});

// Any other URL returns the React app
app.get('*', (req, res) => res.sendFile(path.join(DIST, 'index.html')));

app.listen(process.env.PORT || 3000, () => console.log('Running on', BASE_URL));
