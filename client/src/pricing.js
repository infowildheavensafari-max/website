// For DISPLAY only. The server recalculates the real price, so keep both in sync (server/server.js).
export const STAY = {
  room: { label: 'Room', price: 5500, perGuest: true },
  dorm: { label: 'Group dorm', price: 1500, perGuest: true },
  hall: { label: 'Seminar hall', price: 25000, perGuest: false },
};
export const ACTIVITIES = { 'Jungle safari': 3500, 'Karnali rafting': 4500, 'Hattisar sunset': 1500, 'Walking safari': 3000, 'Camping': 2500, 'Trekking': 2800 };
export const TAX = 0.13;

export const nightsBetween = (a, b) => {
  const n = Math.round((new Date(b) - new Date(a)) / 864e5);
  return Number.isNaN(n) || n < 1 ? 0 : n;
};

export function quote(f) {
  const n = nightsBetween(f.checkin, f.checkout);
  const rows = [];
  let total = 0;
  if (n) {
    const s = STAY[f.stay];
    const amt = s.price * n * (s.perGuest ? f.guests : 1);
    rows.push([`${s.label}, ${n} ${f.stay === 'hall' ? 'day(s)' : 'night(s)'}`, amt]);
    total += amt;
  }
  const acts = f.activities.reduce((t, a) => t + ACTIVITIES[a], 0) * f.guests;
  if (acts) { rows.push([`Experiences × ${f.guests}`, acts]); total += acts; }
  if (total) { const tax = Math.round(total * TAX); rows.push(['Tax and service', tax]); total += tax; }
  return { rows, total, nights: n };
}
