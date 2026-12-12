import { Link } from "react-router-dom";
import { SITE, IMG, ROOMS, EXPERIENCES, FACILITIES, TESTIMONIALS } from "../data/site";
import { Pic, SectionHead, CTA } from "../components/Bits";
import { openWhatsApp } from "../lib/whatsapp";
import { useSeo } from "../lib/seo";

export default function Home() {
  useSeo(null, "Experience Bardiya, Nepal with Wild Heaven Safari. Explore accommodation, guided safari arrangements, local experiences and dining. Enquire directly about your stay.");
  return (
    <>
      <section className="hero">
        <Pic img={IMG.hero} className="bg" eager sizes="100vw" />
        <div className="container">
          <span className="eyebrow">Bardiya National Park · Western Nepal</span>
          <h1>Stay beside the wild heart of Bardiya</h1>
          <p>A welcoming nature resort at {SITE.address.split(",").slice(0, 2).join(",")}, with safari experiences arranged through trusted local guides.</p>
          <div className="actions">
            <Link to="/enquire" className="btn btn-gold">Check availability</Link>
            <button className="btn btn-light" onClick={() => openWhatsApp(undefined, "hero")}>Enquire on WhatsApp</button>
          </div>
        </div>
      </section>

      <div className="strip">
        <div className="container">
          <div><i>🐅</i> Beside Bardiya National Park</div>
          <div><i>🛖</i> Balcony rooms &amp; garden gazebos</div>
          <div><i>🚙</i> Jeep &amp; walking safari arrangements</div>
          <div><i>💬</i> Direct WhatsApp replies</div>
        </div>
      </div>

      <section className="block">
        <div className="container split">
          <div>
            <span className="eyebrow">Welcome</span>
            <h2>A calm base for Nepal's wild west</h2>
            <p className="lead">Wild Heaven Safari Bardiya Resort is a friendly, locally run property surrounded by gardens and bamboo, a short journey from the edge of Bardiya National Park.</p>
            <p>Rooms open onto shared balconies, the grounds are dotted with red-roofed gazebos, and hand-painted murals of an elephant, a swamp deer and the park map welcome guests. Whether you come for tigers, birds, or simply the quiet, we help you plan and arrange your stay.</p>
            <div className="actions"><Link to="/about-us" className="btn btn-outline">About us</Link><Link to="/gallery" className="btn btn-outline">View gallery</Link></div>
          </div>
          <Pic img={IMG.garden} />
        </div>
      </section>

      <section className="block alt">
        <div className="container">
          <SectionHead eyebrow="Stay" title="Accommodation" text="Comfortable rooms and group arrangements. Rates and exact capacity are confirmed with each quotation." />
          <div className="grid g2">
            {ROOMS.map((r) => (
              <article className="card" key={r.id}>
                <Pic img={r.image} />
                <div className="body">
                  <h3>{r.name}</h3>
                  <p>{r.blurb}</p>
                  <ul className="tags">{r.features.map((f) => <li key={f}>{f}</li>)}</ul>
                  <div className="actions"><Link className="btn btn-forest" to="/accommodation">View details</Link><Link className="btn btn-outline" to="/enquire">Enquire</Link></div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="block">
        <div className="container">
          <SectionHead eyebrow="Experiences" title="Meet the jungle" text="Safari activities are arranged with experienced local guides and licensed partners, subject to park rules, season and availability." />
          <div className="grid g2">
            {EXPERIENCES.map((e) => (
              <article className="card" key={e.slug}>
                <Pic img={e.image} />
                <div className="body">
                  <h3>{e.name}</h3>
                  <p>{e.short}</p>
                  <div className="actions"><Link className="btn btn-forest" to={`/experiences/${e.slug}`}>Learn more</Link></div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="block dark">
        <div className="container">
          <SectionHead eyebrow="On site" title="Around the resort" />
          <div className="grid g3">
            {FACILITIES.map((f) => <div className="feature" key={f.t} style={{ background: "rgba(255,255,255,.06)", borderColor: "rgba(255,255,255,.15)", borderTopColor: "var(--gold)" }}><h3>{f.t}</h3><p style={{ color: "#cfdccd" }}>{f.d}</p></div>)}
          </div>
        </div>
      </section>

      {TESTIMONIALS.length > 0 && (
        <section className="block"><div className="container"><SectionHead eyebrow="Guests" title="Kind words" /></div></section>
      )}

      <section className="block">
        <div className="container split">
          <div>
            <span className="eyebrow">Find us</span>
            <h2>{SITE.address}</h2>
            <p className="lead">Look for the yellow Wild Heaven Safari signboard at the entrance track, framed by bamboo.</p>
            <div className="actions"><Link to="/getting-here" className="btn btn-forest">Directions</Link><Link to="/destination/bardiya" className="btn btn-outline">Discover Bardiya</Link></div>
          </div>
          <Pic img={IMG.sign} />
        </div>
      </section>

      <section className="block alt">
        <div className="container center narrow">
          <span className="eyebrow">Travel partners</span>
          <h2>Tour operators &amp; agencies</h2>
          <p className="lead">Planning a group or itinerary for Bardiya? We coordinate accommodation, local guides and safari arrangements for travel professionals.</p>
          <div className="actions" style={{ justifyContent: "center" }}><Link className="btn btn-forest" to="/travel-partners">Partner with us</Link></div>
        </div>
      </section>
      <CTA />
    </>
  );
}
