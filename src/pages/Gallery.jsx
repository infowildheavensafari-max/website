import { useState } from "react";
import { GALLERY } from "../data/site";
import { PageHero, CTA } from "../components/Bits";
import { useSeo } from "../lib/seo";

export default function Gallery() {
  useSeo("Gallery", "Photos of Wild Heaven Safari Bardiya Resort: the building, murals, garden gazebos and grounds.");
  const [open, setOpen] = useState(null);
  return (
    <>
      <PageHero eyebrow="Gallery" title="See the resort" text="Real photographs of our property and grounds." />
      <section className="block">
        <div className="container gal">
          {GALLERY.map((g, i) => (
            <button key={g.src} onClick={() => setOpen(i)} aria-label={`Enlarge: ${g.caption}`}>
              <img src={g.sm} alt={g.alt} loading="lazy" decoding="async" />
            </button>
          ))}
        </div>
      </section>
      {open !== null && (
        <div className="lightbox" role="dialog" aria-modal="true" aria-label="Image viewer" onClick={() => setOpen(null)}>
          <button onClick={() => setOpen(null)} aria-label="Close">✕</button>
          <img src={GALLERY[open].src} alt={GALLERY[open].alt} />
          <p>{GALLERY[open].caption}</p>
        </div>
      )}
      <CTA />
    </>
  );
}
