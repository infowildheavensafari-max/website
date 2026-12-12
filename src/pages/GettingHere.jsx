import { SITE, IMG } from "../data/site";
import { PageHero, Pic, CTA } from "../components/Bits";
import { openWhatsApp } from "../lib/whatsapp";
import { useSeo } from "../lib/seo";

export default function GettingHere() {
  useSeo("Getting Here", "Address, map and directions to Wild Heaven Safari Bardiya Resort, Thakurbaba-9, Betahani, Bardiya, Nepal.");
  const q = encodeURIComponent(SITE.mapQuery);
  return (
    <>
      <PageHero eyebrow="Location" title="Getting here" text={SITE.address} />
      <section className="block">
        <div className="container split">
          <div>
            <h2>Find the resort</h2>
            <p className="lead">{SITE.fullName}, {SITE.address}.</p>
            <p>Turn in at the yellow signboard; a short track leads through bamboo to the resort. Tell us where you are travelling from and we will share the best route and transport options.</p>
            <ul className="ticks">
              <li>By road: via Nepalgunj or Ambassa and onward to Thakurdwara/Betahani (we will advise current options)</li>
              <li>By air: Nepalgunj is the nearest major airport; we can help arrange onward transport</li>
              <li>Pick-ups and transfers can be requested when you enquire</li>
            </ul>
            <div className="notice">Journey times and transport availability change. We confirm the latest details for your travel date.</div>
            <div className="actions">
              <a className="btn btn-forest" href={`https://www.google.com/maps/search/?api=1&query=${q}`} target="_blank" rel="noopener noreferrer">Open in Google Maps</a>
              <button className="btn btn-wa" onClick={() => openWhatsApp("Hello, I'd like directions to Wild Heaven Safari.", "getting_here")}>Ask for directions</button>
            </div>
          </div>
          <Pic img={IMG.sign} />
        </div>
      </section>
      <section className="block alt">
        <div className="container">
          <iframe className="map" title="Map of Wild Heaven Safari Bardiya Resort" loading="lazy" referrerPolicy="no-referrer-when-downgrade" src={`https://www.google.com/maps?q=${q}&output=embed`} />
        </div>
      </section>
      <CTA />
    </>
  );
}
