import { Link } from "react-router-dom";
import { ROOMS, FACILITIES, IMG } from "../data/site";
import { PageHero, Pic, SectionHead, CTA } from "../components/Bits";
import { useSeo } from "../lib/seo";

export default function Accommodation() {
  useSeo("Accommodation", "Balcony rooms, group stays and garden facilities at Wild Heaven Safari Bardiya Resort. Enquire for rates and availability.");
  return (
    <>
      <PageHero eyebrow="Stay" title="Accommodation" text="Comfortable, quiet rooms and flexible group arrangements in a garden setting near Bardiya National Park." />
      <section className="block">
        <div className="container">
          {ROOMS.map((r, i) => (
            <div className="split" key={r.id} style={{ marginBottom: "3.5rem", direction: i % 2 ? "rtl" : "ltr" }}>
              <div style={{ direction: "ltr" }}>
                <h2>{r.name}</h2>
                <p className="lead">{r.blurb}</p>
                <ul className="ticks">{r.features.map((f) => <li key={f}>{f}</li>)}</ul>
                <p><strong>Capacity:</strong> {r.capacity}</p>
                <p><strong>Rate:</strong> {r.rate || "Quoted on enquiry, depending on dates, occupancy and meals"}</p>
                <div className="actions"><Link to="/enquire" className="btn btn-gold">Check availability</Link></div>
              </div>
              <div style={{ direction: "ltr" }}><Pic img={r.image} /></div>
            </div>
          ))}
          <div className="notice">Room types and facilities are being finalised for the website. We will confirm exact beds, bathrooms, inclusions and prices in your written quotation.</div>
        </div>
      </section>
      <section className="block alt">
        <div className="container">
          <SectionHead eyebrow="Facilities" title="What's on site" />
          <div className="grid g3">{FACILITIES.map((f) => <div className="feature" key={f.t}><h3>{f.t}</h3><p>{f.d}</p></div>)}</div>
        </div>
      </section>
      <section className="block">
        <div className="container split">
          <Pic img={IMG.cabins} />
          <div>
            <h2>Booking made simple</h2>
            <ol>
              <li>Send us your dates, group size and interests.</li>
              <li>We check rooms and activities.</li>
              <li>We reply on WhatsApp with a quotation.</li>
              <li>Your stay is confirmed once our team confirms it in writing.</li>
            </ol>
            <p>Read our <Link to="/cancellation-policy">cancellation policy</Link>.</p>
          </div>
        </div>
      </section>
      <CTA />
    </>
  );
}
