import { IMG, SITE } from "../data/site";
import { PageHero, Pic, CTA } from "../components/Bits";
import { useSeo } from "../lib/seo";

export default function About() {
  useSeo("About Us", "Wild Heaven Safari Bardiya Resort is a locally run nature stay and safari organiser in Bardiya, Nepal.");
  return (
    <>
      <PageHero eyebrow="About" title="Our story" text="A nature-based stay and local experience organiser in Bardiya." />
      <section className="block">
        <div className="container split">
          <div>
            <h2>Rooted in Bardiya</h2>
            <p className="lead">{SITE.fullName} was created to welcome visitors to one of Nepal's wildest regions with warmth and honesty.</p>
            <p>Our tiger emblem, with a safari jeep, an elephant and palms, reflects what Bardiya offers. The murals on our walls were chosen to celebrate the park's wildlife: an elephant, a swamp deer and a map of the park and buffer zone to help guests get their bearings.</p>
            <p>We work with local guides and partners, and we aim to be clear about what is included, what is arranged through others and what cannot be promised, especially wildlife sightings.</p>
          </div>
          <Pic img={IMG.hero} />
        </div>
      </section>
      <section className="block alt">
        <div className="container center narrow">
          <img src={IMG.logo.src} alt={IMG.logo.alt} width="180" height="180" style={{ margin: "0 auto 1rem", borderRadius: "50%", border: "3px solid var(--gold)" }} />
          <h2>Our approach</h2>
          <p className="lead">Welcoming hospitality, honest information and respect for wildlife and local communities.</p>
        </div>
      </section>
      <CTA />
    </>
  );
}
