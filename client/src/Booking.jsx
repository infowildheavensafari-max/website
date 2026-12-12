import { useEffect, useState } from 'react';
import { ACTIVITIES, quote, nightsBetween } from './pricing.js';

const today = new Date().toISOString().slice(0, 10);

export default function Booking({ form, set }) {
  const [err, setErr] = useState('');
  const [busy, setBusy] = useState(false);
  const [ok, setOk] = useState('');
  const q = quote(form);

  useEffect(() => {
    const p = new URLSearchParams(location.search).get('paid');
    if (p === '1') setOk('Thank you. Your payment was received and a confirmation will be sent to your email.');
    if (p === '0') setErr('Payment was cancelled. You have not been charged.');
  }, []);

  const toggle = (a) => set({ activities: form.activities.includes(a) ? form.activities.filter((x) => x !== a) : [...form.activities, a] });

  async function submit(e) {
    e.preventDefault();
    setErr('');
    if (!nightsBetween(form.checkin, form.checkout)) return setErr('Choose a check-out date after check-in.');
    if (!form.name.trim() || !/\S+@\S+\.\S+/.test(form.email) || !form.phone.trim()) return setErr('Enter your name, a valid email and your phone number.');
    setBusy(true);
    try {
      const r = await fetch('/api/checkout', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(form) });
      const d = await r.json();
      if (!r.ok || !d.url) throw new Error(d.error || 'Payment could not start.');
      window.location.href = d.url; // hosted card page of the payment provider
    } catch (x) {
      setErr(x.message);
      setBusy(false);
    }
  }

  return (
    <section id="book" style={{ background: 'var(--alt)' }}>
      <div className="wrap">
        <div className="c"><h2>Reserve your stay</h2><div className="rule" /></div>
        <form className="book" onSubmit={submit} noValidate>
          <div className="panel">
            <h3>Stay details</h3>
            <div className="f2">
              <div><label htmlFor="b-in">Check-in</label><input id="b-in" type="date" min={today} value={form.checkin} onChange={(e) => set({ checkin: e.target.value })} /></div>
              <div><label htmlFor="b-out">Check-out</label><input id="b-out" type="date" min={form.checkin || today} value={form.checkout} onChange={(e) => set({ checkout: e.target.value })} /></div>
            </div>
            <div className="f2">
              <div><label htmlFor="b-r">Stay</label>
                <select id="b-r" value={form.stay} onChange={(e) => set({ stay: e.target.value })}>
                  <option value="room">Room</option><option value="dorm">Group dorm</option><option value="hall">Seminar hall</option>
                </select></div>
              <div><label htmlFor="b-g">Guests</label>
                <select id="b-g" value={form.guests} onChange={(e) => set({ guests: +e.target.value })}>
                  {[1, 2, 3, 4, 5, 6, 8, 10, 15, 20, 30].map((n) => <option key={n}>{n}</option>)}
                </select></div>
            </div>
            <label>Experiences, per guest</label>
            <div className="f2" style={{ marginTop: 10 }}>
              {Object.keys(ACTIVITIES).map((a) => (
                <label key={a} className="ck"><input type="checkbox" className="act" style={{ width: 'auto' }} checked={form.activities.includes(a)} onChange={() => toggle(a)} /> {a}</label>
              ))}
            </div>
            <h3 style={{ marginTop: 28 }}>Guest</h3>
            <div className="f2">
              <div><label htmlFor="b-n">Full name</label><input id="b-n" autoComplete="name" value={form.name} onChange={(e) => set({ name: e.target.value })} /></div>
              <div><label htmlFor="b-e">Email</label><input id="b-e" type="email" autoComplete="email" value={form.email} onChange={(e) => set({ email: e.target.value })} /></div>
            </div>
            <div className="f2">
              <div><label htmlFor="b-p">Phone</label><input id="b-p" type="tel" autoComplete="tel" value={form.phone} onChange={(e) => set({ phone: e.target.value })} /></div>
              <div><label htmlFor="b-s">Special request</label><input id="b-s" value={form.notes} onChange={(e) => set({ notes: e.target.value })} /></div>
            </div>
            <div className="err" role="alert">{err}</div>
            <p className="note">You will be taken to our secure payment partner to enter your card. We never see or store your card number. Visa and Mastercard are accepted, including international and dollar cards.</p>
            <button className="btn" type="submit" disabled={busy}>{busy ? 'CONNECTING TO SECURE PAYMENT...' : 'PAY SECURELY BY CARD'}</button>
            {ok && <div className="msg" style={{ display: 'block' }} role="status">{ok}</div>}
          </div>
          <aside className="panel sum">
            <h3>Summary</h3>
            {q.rows.length ? q.rows.map(([l, v]) => <div key={l}><span>{l}</span><span>NPR {v.toLocaleString()}</span></div>) : <p className="note">Choose your dates to see the price.</p>}
            <div className="tot"><span>Total</span><span>NPR {q.total.toLocaleString()}</span></div>
            <p className="note" style={{ marginTop: 14 }}>Sample prices. Includes 13% tax and service.</p>
          </aside>
        </form>
      </div>
    </section>
  );
}
