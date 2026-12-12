import { SITE } from "../data/site";
import { PageHero, SectionHead } from "../components/Bits";
import { openWhatsApp } from "../lib/whatsapp";
import { track } from "../lib/analytics";
import { Link } from "react-router-dom";
import { useSeo } from "../lib/seo";

export default function Contact() {
  useSeo("Contact", "Contact Wild Heaven Safari Bardiya Resort by WhatsApp, phone or email.");
  const q = encodeURIComponent(SITE.mapQuery);
  return (
    <>
      <PageHero eyebrow="Contact" title="Talk to us" text="The fastest way to reach us is WhatsApp." />
      <section className="block">
        <div className="container grid g3">
          <div className="feature"><h3>WhatsApp</h3><p>Chat with our team about dates, rooms and safaris.</p><div className="actions"><button className="btn btn-wa" onClick={() => openWhatsApp(undefined, "contact")}>Open WhatsApp</button></div></div>
          <div className="feature"><h3>Phone</h3>{SITE.phones.map((p) => <p key={p}><a href={`tel:${p.replace(/\s|-/g, "")}`} onClick={() => track("phone_click")}>{p}</a></p>)}</div>
          <div className="feature"><h3>Email</h3><p><a href={`mailto:${SITE.email}`} onClick={() => track("email_click")}>{SITE.email}</a></p><p style={{ marginTop: ".5rem" }}>{SITE.address}</p></div>
        </div>
      </section>
      <section className="block alt">
        <div className="container">
          <SectionHead title="Prefer a form?" text="Send a structured enquiry and we will reply with availability and a quotation." />
          <Link to="/enquire" className="btn btn-gold">Open enquiry form</Link>
          <div style={{ marginTop: "2rem" }}>
            <iframe className="map" title="Map" loading="lazy" referrerPolicy="no-referrer-when-downgrade" src={`https://www.google.com/maps?q=${q}&output=embed`} />
          </div>
        </div>
      </section>
    </>
  );
}
