import { PageHero, CTA, Pic } from "../components/Bits";
import { IMG } from "../data/site";
import { useSeo } from "../lib/seo";

export default function Dining() {
  useSeo("Dining", "Meal arrangements at Wild Heaven Safari Bardiya Resort. Tell us your dietary needs when you enquire.");
  return (
    <>
      <PageHero eyebrow="Dining" title="Meals at the resort" text="Fresh, simple meals to fuel early safari mornings." />
      <section className="block">
        <div className="container split">
          <div>
            <p className="lead">Meal arrangements, menus and inclusions are confirmed with your quotation.</p>
            <p>Let us know about vegetarian, vegan, allergy or other dietary needs when you enquire, and we will tell you what we can accommodate. Packed breakfasts and lunches can be requested for safari days.</p>
            <ul className="ticks"><li>Breakfast, lunch and dinner options on request</li><li>Packed meals for safari days on request</li><li>Dietary requirements discussed before arrival</li></ul>
            <div className="notice">Our dining photography and menu are being added. Please ask us for current meal options.</div>
          </div>
          <Pic img={IMG.garden} />
        </div>
      </section>
      <CTA title="Ask about meals" />
    </>
  );
}
