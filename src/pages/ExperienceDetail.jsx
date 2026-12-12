import { Link, useParams } from "react-router-dom";
import { EXPERIENCES } from "../data/site";
import { PageHero, Pic, CTA } from "../components/Bits";
import { useSeo } from "../lib/seo";
import NotFound from "./NotFound";

export default function ExperienceDetail() {
  const { slug } = useParams();
  const e = EXPERIENCES.find((x) => x.slug === slug);
  useSeo(e ? e.name : "Experience", e ? e.short : "");
  if (!e) return <NotFound />;
  return (
    <>
      <PageHero eyebrow="Experience" title={e.name} text={e.short} crumb={<><Link to="/experiences">Experiences</Link> / {e.name}</>} />
      <section className="block">
        <div className="container split">
          <div>
            {e.body.map((p, i) => <p key={i} className={i === 0 ? "lead" : ""}>{p}</p>)}
            <p><strong>Duration:</strong> {e.duration}</p>
            <h3>Typically includes</h3><ul className="ticks">{e.includes.map((x) => <li key={x}>{x}</li>)}</ul>
            <h3>Good to know</h3><ul className="ticks warn">{e.notes.map((x) => <li key={x}>{x}</li>)}</ul>
            <div className="actions"><Link to="/enquire" className="btn btn-gold">Enquire about this</Link></div>
          </div>
          <Pic img={e.image} />
        </div>
      </section>
      <CTA />
    </>
  );
}
