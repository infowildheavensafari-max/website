import { Link } from "react-router-dom";
import { EXPERIENCES, WILDLIFE } from "../data/site";
import { PageHero, Pic, SectionHead, CTA } from "../components/Bits";
import { useSeo } from "../lib/seo";

export default function Experiences() {
  useSeo("Experiences", "Jeep and walking safari arrangements in Bardiya National Park with Wild Heaven Safari. Learn what to expect and enquire.");
  return (
    <>
      <PageHero eyebrow="Experiences" title="Safari & nature experiences" text="Guided adventures in and around Bardiya National Park, arranged with experienced local partners." />
      <section className="block">
        <div className="container grid g2">
          {EXPERIENCES.map((e) => (
            <article className="card" key={e.slug}>
              <Pic img={e.image} />
              <div className="body">
                <h3>{e.name}</h3><p>{e.short}</p>
                <p><strong>Duration:</strong> {e.duration}</p>
                <div className="actions"><Link className="btn btn-forest" to={`/experiences/${e.slug}`}>Details</Link><Link className="btn btn-outline" to="/enquire">Enquire</Link></div>
              </div>
            </article>
          ))}
        </div>
        <div className="container" style={{ marginTop: "2rem" }}>
          <div className="notice">Safari services are provided with licensed local operators and subject to park regulations, weather and availability. Wildlife sightings cannot be guaranteed.</div>
        </div>
      </section>
      <section className="block alt">
        <div className="container">
          <SectionHead eyebrow="Wildlife" title="What lives in Bardiya" text="Bardiya National Park is Nepal's largest lowland protected area. These are species the park is known for. Sightings vary by season and luck." />
          <div className="grid g3">{WILDLIFE.map(([n, d]) => <div className="feature" key={n}><h3>{n}</h3><p>{d}</p></div>)}</div>
        </div>
      </section>
      <CTA title="Plan your safari" />
    </>
  );
}
