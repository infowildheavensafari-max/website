import { WILDLIFE } from "../data/site";
import { PageHero, SectionHead, CTA } from "../components/Bits";
import { useSeo } from "../lib/seo";

const TIPS = [
  ["Cooler, drier months", "Roughly October to March are generally comfortable for outdoor activity."],
  ["Hot season", "April to June can be very hot, and wildlife often gathers near water."],
  ["Monsoon", "June to September brings heavy rain; some tracks and activities may be limited."],
  ["Pack", "Neutral clothing, sun protection, repellent, binoculars and sturdy closed shoes."],
];

export default function Destination() {
  useSeo("Discover Bardiya", "A traveller's guide to Bardiya National Park: wildlife, seasons and how to plan a safari stay in western Nepal.");
  return (
    <>
      <PageHero eyebrow="Discover" title="Bardiya National Park" text="Nepal's largest lowland national park: sal forest, grassland and the Karnali river, far from the crowds." crumb="Bardiya" />
      <section className="block">
        <div className="narrow prose">
          <p className="lead">Bardiya in western Nepal is known for its tigers, one-horned rhinos, wild elephants and rich birdlife, and for a quieter, more natural feel than busier parks.</p>
          <p>Visitors come for jeep and guided walking safaris, bird watching and the chance to experience rural Tharu communities of the region. Because wildlife is wild, patience and a good guide matter more than any promise.</p>
        </div>
      </section>
      <section className="block alt">
        <div className="container">
          <SectionHead eyebrow="Wildlife" title="Species to look for" />
          <div className="grid g3">{WILDLIFE.map(([n, d]) => <div className="feature" key={n}><h3>{n}</h3><p>{d}</p></div>)}</div>
        </div>
      </section>
      <section className="block">
        <div className="container">
          <SectionHead eyebrow="Plan" title="Seasons & preparation" text="General guidance only. Ask us for current conditions before you travel." />
          <div className="grid g4">{TIPS.map(([t, d]) => <div className="feature" key={t}><h3>{t}</h3><p>{d}</p></div>)}</div>
        </div>
      </section>
      <CTA />
    </>
  );
}
