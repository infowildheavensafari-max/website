import { useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { SITE, IMG, NAV } from "../data/site";
import { openWhatsApp } from "../lib/whatsapp";
import { track } from "../lib/analytics";

function Header() {
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();
  return (
    <>
      <div className="topbar">
        <div className="container">
          <span>📍 {SITE.address}</span>
          <span>
            <a href={`tel:${SITE.phones[0].replace(/\s|-/g, "")}`} onClick={() => track("phone_click")}>{SITE.phones[0]}</a>
            {" · "}
            <a href={`mailto:${SITE.email}`} onClick={() => track("email_click")}>{SITE.email}</a>
          </span>
        </div>
      </div>
      <header className="site">
        <div className="container">
          <Link to="/" className="brand" aria-label="Wild Heaven Safari home">
            <img src={IMG.logo.src} alt="" width="56" height="56" />
            <span><b>Wild Heaven Safari</b><small>Bardiya Resort</small></span>
          </Link>
          <button className="burger" aria-label="Toggle menu" aria-expanded={open} onClick={() => setOpen(!open)}>{open ? "✕" : "☰"}</button>
          <nav className={`main ${open ? "open" : ""}`} aria-label="Main" onClick={() => setOpen(false)} key={pathname}>
            {NAV.map((n) => <NavLink key={n.to} to={n.to} className="link">{n.label}</NavLink>)}
            <Link to="/enquire" className="btn btn-gold">Enquire Now</Link>
          </nav>
        </div>
      </header>
    </>
  );
}

function Footer() {
  return (
    <footer className="site">
      <div className="container">
        <div className="foot-grid">
          <div>
            <h4>{SITE.fullName}</h4>
            <p>Comfortable nature stay and guided safari arrangements beside {SITE.park}, western Nepal.</p>
            <p>{SITE.address}</p>
          </div>
          <div>
            <h4>Explore</h4>
            <ul>
              <li><Link to="/accommodation">Accommodation</Link></li>
              <li><Link to="/experiences">Experiences</Link></li>
              <li><Link to="/dining">Dining</Link></li>
              <li><Link to="/gallery">Gallery</Link></li>
              <li><Link to="/destination/bardiya">Discover Bardiya</Link></li>
              <li><Link to="/getting-here">Getting Here</Link></li>
            </ul>
          </div>
          <div>
            <h4>Company</h4>
            <ul>
              <li><Link to="/about-us">About us</Link></li>
              <li><Link to="/travel-partners">Travel partners</Link></li>
              <li><Link to="/contact">Contact</Link></li>
              <li><Link to="/privacy-policy">Privacy policy</Link></li>
              <li><Link to="/terms-and-conditions">Terms & conditions</Link></li>
              <li><Link to="/cancellation-policy">Cancellation policy</Link></li>
            </ul>
          </div>
          <div>
            <h4>Contact</h4>
            <ul>
              {SITE.phones.map((p) => <li key={p}><a href={`tel:${p.replace(/\s|-/g, "")}`}>{p}</a></li>)}
              <li><a href={`mailto:${SITE.email}`}>{SITE.email}</a></li>
              <li><button className="btn btn-wa" onClick={() => openWhatsApp(undefined, "footer")}>Enquire on WhatsApp</button></li>
            </ul>
          </div>
        </div>
        <div className="legal">
          <span>© {new Date().getFullYear()} {SITE.fullName}. All rights reserved.</span>
          <span>Enquiries are not confirmed bookings until confirmed by our team.</span>
        </div>
      </div>
    </footer>
  );
}

export default function Layout({ children }) {
  const { pathname } = useLocation();
  return (
    <>
      <a className="skip" href="#main">Skip to content</a>
      <Header />
      <main id="main">{children}</main>
      <Footer />
      {pathname !== "/enquire" && (
        <button className="fab" onClick={() => openWhatsApp(undefined, "floating")} aria-label="Enquire on WhatsApp">
          <span aria-hidden="true">💬</span><span>Enquire on WhatsApp</span>
        </button>
      )}
    </>
  );
}
