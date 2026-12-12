import { Link } from "react-router-dom";
import { openWhatsApp } from "../lib/whatsapp";

export function Pic({ img, className, eager = false, sizes = "(max-width:700px) 100vw, 50vw", ...rest }) {
  return (
    <img
      className={className}
      src={img.src}
      srcSet={img.sm ? `${img.sm} 800w, ${img.src} 1600w` : undefined}
      sizes={img.sm ? sizes : undefined}
      alt={img.alt || img.caption || ""}
      loading={eager ? "eager" : "lazy"}
      decoding="async"
      {...rest}
    />
  );
}

export function PageHero({ eyebrow, title, text, crumb }) {
  return (
    <section className="page-hero">
      <div className="container">
        <div className="crumbs"><Link to="/">Home</Link> / {crumb || title}</div>
        {eyebrow && <span className="eyebrow">{eyebrow}</span>}
        <h1>{title}</h1>
        {text && <p>{text}</p>}
      </div>
    </section>
  );
}

export function SectionHead({ eyebrow, title, text, center }) {
  return (
    <div className={center ? "center narrow" : ""} style={{ marginBottom: "2rem" }}>
      {eyebrow && <span className="eyebrow">{eyebrow}</span>}
      <h2>{title}</h2>
      {text && <p className="lead">{text}</p>}
    </div>
  );
}

export function CTA({ title = "Plan your stay in Bardiya", text = "Send us your dates and group size. We check availability and reply with a quotation. Your reservation is confirmed only when our team confirms it." }) {
  return (
    <section className="cta">
      <div className="container">
        <h2>{title}</h2>
        <p>{text}</p>
        <div className="actions">
          <Link to="/enquire" className="btn btn-gold">Send an enquiry</Link>
          <button className="btn btn-light" onClick={() => openWhatsApp(undefined, "cta")}>Enquire on WhatsApp</button>
        </div>
      </div>
    </section>
  );
}
