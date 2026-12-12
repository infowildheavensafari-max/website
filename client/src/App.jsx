import { useEffect, useState } from 'react';
import HeroScene from './HeroScene.jsx';
import Booking from './Booking.jsx';
import { IMAGES } from './images.js';

const AMENITIES = [['Swimming pool', 'For all staying guests'], ['Meeting hall', 'Seminars and events'], ['Group dorm', 'For larger parties'], ['Restaurant', 'Local and continental'], ['Safari guides', 'Park and river'], ['Camping', 'Under the stars']];

const STAYS = [
  { k: 'room', g: 'g1', t: 'Rooms', p: 'Light, airy rooms with comfortable beds and private bathrooms, made for rest after a day in the park.', f: ['Private bathroom', 'Natural light and fresh air'], cta: ['RESERVE', '#book'] },
  { k: 'dorm', g: 'g2', t: 'Group dormitory', p: 'A shared space for school groups, trekkers and friends, with clean beds at a friendly price.', f: ['Beds for large groups', 'Shared facilities'], cta: ['RESERVE', '#book'] },
  { k: 'hall', g: 'g3', t: 'Seminar and event hall', p: 'A large hall for seminars, training, weddings and retreats, set up to suit your event.', f: ['Large capacity', 'Flexible seating'], cta: ['ENQUIRE', '#contact'] },
  { k: 'pool', g: 'g4', t: 'Swimming pool', p: 'A fully equipped pool to cool off after safari and trekking days. Free for staying guests.', f: [], cta: ['STAY WITH US', '#book'] },
];

const TILES = [
  ['safari', 'g6', 'Jungle safari', 'Jeep safaris in Bardiya National Park'],
  ['rafting', 'g4', 'Karnali rafting', 'Drift down Nepal’s longest river'],
  ['sunset', 'g5', 'Hattisar sunset', 'Golden hour over the forest'],
  ['walking', 'g1', 'Walking safari', 'On foot with a trained guide'],
  ['camping', 'g2', 'Camping', 'Tents, campfire and night sky'],
  ['trekking', 'g3', 'Trekking', 'Villages, riverbanks and viewpoints'],
];

const Ph = ({ k, g, label, style }) => (
  <div className={`ph ${g}`} style={style}>{IMAGES[k] ? <img src={IMAGES[k]} alt={label} /> : label}</div>
);

const today = new Date().toISOString().slice(0, 10);

export default function App() {
  const [solid, setSolid] = useState(false);
  const [form, setForm] = useState({ checkin: '', checkout: '', guests: 2, stay: 'room', activities: [], name: '', email: '', phone: '', notes: '' });
  const set = (patch) => setForm((f) => ({ ...f, ...patch }));

  useEffect(() => {
    const on = () => setSolid(window.scrollY > 60);
    window.addEventListener('scroll', on);
    return () => window.removeEventListener('scroll', on);
  }, []);

  return (
    <>
      <header className={solid ? 's' : ''}>
        <div className="wrap">
          <div className="nl"><a href="#rooms">Stay</a><a href="#experiences">Experiences</a></div>
          <a className="logo" href="#top">Wild Heaven<small>SAFARI BARDIYA</small></a>
          <div className="nr"><a href="#dining">Dining</a><a href="#contact">Contact</a><a className="btn" href="#book">BOOK NOW</a></div>
        </div>
      </header>

      <main id="top">
        <div className="hero">
          {IMAGES.hero ? <img src={IMAGES.hero} alt="" style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover' }} /> : <HeroScene />}
          <div className="in"><h1>Wild Heaven Safari</h1><p>BARDIYA NATIONAL PARK, NEPAL</p></div>
          <form className="bar" onSubmit={(e) => { e.preventDefault(); document.getElementById('book').scrollIntoView(); }}>
            <div><label htmlFor="q-in">Check-in</label><input id="q-in" type="date" min={today} required value={form.checkin} onChange={(e) => set({ checkin: e.target.value })} /></div>
            <div><label htmlFor="q-out">Check-out</label><input id="q-out" type="date" min={form.checkin || today} required value={form.checkout} onChange={(e) => set({ checkout: e.target.value })} /></div>
            <div><label htmlFor="q-g">Guests</label>
              <select id="q-g" value={form.guests} onChange={(e) => set({ guests: +e.target.value })}>{[1, 2, 3, 4, 5, 6].map((n) => <option key={n}>{n}</option>)}</select></div>
            <div><label htmlFor="q-r">Stay</label>
              <select id="q-r" value={form.stay} onChange={(e) => set({ stay: e.target.value })}><option value="room">Room</option><option value="dorm">Group dorm</option><option value="hall">Seminar hall</option></select></div>
            <button className="btn" type="submit">CHECK AVAILABILITY</button>
          </form>
        </div>

        <section className="c" style={{ paddingTop: 150 }}>
          <div className="wrap" style={{ maxWidth: 760 }}>
            <h2>A lodge at the edge of the wild</h2><div className="rule" />
            <p className="mute">Wild Heaven Safari sits beside Bardiya National Park, home to tigers, rhinos and elephants. Stay in comfort, swim in our pool, then head into the jungle with experienced local guides.</p>
          </div>
        </section>

        <div className="wrap" style={{ paddingBottom: 96 }}>
          <div className="am">{AMENITIES.map(([t, s]) => <div key={t}>{t}<small>{s}</small></div>)}</div>
        </div>

        <section id="rooms" style={{ background: 'var(--alt)' }}>
          <div className="wrap">
            <div className="c" style={{ marginBottom: 72 }}><h2>Stay and gather</h2><div className="rule" /></div>
            {STAYS.map((s, i) => (
              <div key={s.k} className={`row${i % 2 ? ' r' : ''}`} style={i === STAYS.length - 1 ? { marginBottom: 0 } : undefined}>
                <Ph k={s.k} g={s.g} label={`PHOTO: ${s.t.toUpperCase()}`} />
                <div>
                  <h3>{s.t}</h3><div className="rule" /><p>{s.p}</p>
                  {s.f.length > 0 && <ul className="feat">{s.f.map((x) => <li key={x}>{x}</li>)}</ul>}
                  <a className="lnk" href={s.cta[1]}>{s.cta[0]}</a>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section id="experiences" className="dk">
          <div className="wrap c">
            <h2>Experiences</h2><div className="rule" />
            <p className="mute" style={{ maxWidth: 600, margin: '0 auto' }}>Led by local guides who know every trail and river bend.</p>
            <div className="tiles" style={{ textAlign: 'left' }}>
              {TILES.map(([k, g, t, d]) => (
                <a key={k} className={`tile ${g}`} href="#book" style={IMAGES[k] ? { background: `center/cover url(${IMAGES[k]})` } : undefined}>
                  <div><h3>{t}</h3><p>{d}</p></div>
                </a>
              ))}
            </div>
          </div>
        </section>

        <section id="dining">
          <div className="wrap">
            <div className="row r" style={{ marginBottom: 0 }}>
              <Ph k="dining" g="g5" label="PHOTO: DINING" />
              <div>
                <h2 style={{ fontSize: 46 }}>Dining</h2><div className="rule" />
                <p>Nepali, Tharu and continental cooking with local ingredients. Dine at the restaurant, take a packed lunch on safari, or eat by the campfire. Ask us about today’s menu and special diets.</p>
                <a className="lnk" href="#contact">ASK ABOUT DINING</a>
              </div>
            </div>
          </div>
        </section>

        <Booking form={form} set={set} />

        <section id="location">
          <div className="wrap loc">
            <div>
              <h2 style={{ fontSize: 46 }}>Getting here</h2><div className="rule" />
              <p className="mute">We are in Bardiya, Nepal, beside Bardiya National Park. Tell us how you are travelling and we will help with transfers, directions and the best time to visit.</p>
              <a className="lnk" href="#contact">CONTACT US</a>
            </div>
            <Ph k="location" g="g6" label="MAP OR PHOTO" style={{ aspectRatio: '16/10' }} />
          </div>
        </section>

        <section style={{ paddingTop: 0 }}>
          <div className="wrap c">
            <h2>Gallery</h2><div className="rule" />
            <div className="gal">{IMAGES.gallery.map((src, i) => <Ph key={i} k="x" g={['g1', 'g2', 'g3', 'g4', 'g5', 'g6', 'g1', 'g3'][i]} label={src ? '' : 'PHOTO'} style={src ? { background: `center/cover url(${src})` } : undefined} />)}</div>
          </div>
        </section>
      </main>

      <footer id="contact">
        <div className="wrap">
          <div className="g">
            <div><h3>Wild Heaven Safari</h3><p>Bardiya, Nepal<br />Beside Bardiya National Park</p></div>
            <div><h3>Contact</h3><p>+977 98XXXXXXXX<br />info@wildheavensafari.com</p></div>
            <div><h3>Stay</h3><a href="#rooms">Rooms and hall</a><a href="#dining">Dining</a><a href="#book">Reserve</a></div>
            <div><h3>Explore</h3><a href="#experiences">Safari</a><a href="#experiences">Rafting</a><a href="#experiences">Trekking</a></div>
          </div>
          <p style={{ marginTop: 44, fontSize: 13, opacity: 0.6 }}>© 2026 Wild Heaven Safari. All rights reserved.</p>
        </div>
      </footer>
      <a className="stk" href="#book">RESERVE</a>
    </>
  );
}
