import { PageHero, SectionHead, Pic } from "../components/Bits";
import { TradeForm } from "../components/Forms";
import { IMG } from "../data/site";
import { track } from "../lib/analytics";
import { useSeo } from "../lib/seo";

const SERVICES = [
  ["Accommodation & groups", "Room and group-stay arrangements with a conference hall and garden gazebos on site."],
  ["Safari arrangements", "Jeep and walking safaris, subject to availability and local operator terms."],
  ["Local guides", "Coordination of experienced local guides for your clients."],
  ["Meals", "Meal arrangements to suit your itinerary and dietary needs."],
  ["Custom itineraries", "Support building Bardiya extensions for wider Nepal programmes."],
  ["Clear communication", "A named contact and straightforward written quotations."],
];

export default function TravelPartners() {
  useSeo("Travel Partners", "Wild Heaven Safari works with tour operators, travel agencies and group organisers to deliver stays and safari experiences in Bardiya, Nepal.");
  return (
    <>
      <PageHero eyebrow="Trade" title="Travel partners" text="For tour operators, travel agencies, planners and group organisers sending guests to Bardiya." />
      <section className="block">
        <div className="container split">
          <div>
            <h2>A reliable ground partner in Bardiya</h2>
            <p className="lead">We help international and domestic travel professionals deliver a smooth western-Nepal stay.</p>
            <p>Some services, such as safari and transport, are provided with third-party local partners under their terms. We say clearly who provides what, and we only offer what we can deliver.</p>
          </div>
          <Pic img={IMG.garden} />
        </div>
      </section>
      <section className="block alt">
        <div className="container">
          <SectionHead eyebrow="Services" title="What we can coordinate" />
          <div className="grid g3">{SERVICES.map(([t, d]) => <div className="feature" key={t}><h3>{t}</h3><p>{d}</p></div>)}</div>
          <div className="actions" style={{ marginTop: "1.5rem" }}>
            <a className="btn btn-outline" href="/wild-heaven-travel-trade-brochure.pdf" onClick={() => track("brochure_download")} download>Download trade brochure (when available)</a>
          </div>
          <p style={{ color: "var(--muted)", fontSize: ".88rem" }}>Net rates and commission terms are shared only in our approved trade document on request.</p>
        </div>
      </section>
      <section className="block" id="trade-form">
        <div className="narrow">
          <SectionHead eyebrow="Enquire" title="Trade enquiry" text="Tell us about your group or itinerary and we will reply by email." />
          <TradeForm />
        </div>
      </section>
    </>
  );
}
