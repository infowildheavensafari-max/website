import { useRef, useState } from "react";
import { Link } from "react-router-dom";
import { ACTIVITY_OPTIONS, ROOMS } from "../data/site";
import { track } from "../lib/analytics";
import { openWhatsApp } from "../lib/whatsapp";
import { apiEnabled, postJson } from "../lib/api";

const today = () => new Date().toISOString().slice(0, 10);
const localRef = (p) => `${p}-${new Date().toISOString().slice(2, 10).replace(/-/g, "")}-${Math.random().toString(36).slice(2, 6).toUpperCase()}`;

function Field({ id, label, error, children, required }) {
  return (
    <div>
      <label htmlFor={id}>{label}{required && " *"}</label>
      {children}
      {error && <div className="err-text" id={`${id}-err`} role="alert">{error}</div>}
    </div>
  );
}

function Result({ result, onWhatsApp }) {
  if (!result) return null;
  return (
    <div className="notice ok" role="status" style={{ marginTop: "1.5rem" }}>
      <strong>Enquiry reference: {result.reference}</strong>
      <p style={{ margin: ".5rem 0" }}>
        Your enquiry has been sent to Wild Heaven Safari. Your reservation is not confirmed until our team checks availability and sends you a confirmation.
      </p>
      {!result.saved && (
        <p style={{ margin: ".5rem 0" }}>
          We could not save your enquiry online just now. Please send it by WhatsApp so we receive it.
        </p>
      )}
      <button type="button" className="btn btn-wa" onClick={onWhatsApp}>Open WhatsApp to send your enquiry</button>
    </div>
  );
}

/* ───────── Guest enquiry ───────── */
export function EnquiryForm() {
  const [v, setV] = useState({ checkIn: "", checkOut: "", guests: 2, accommodation: "", name: "", email: "", phone: "", requests: "", website: "" });
  const [acts, setActs] = useState([]);
  const [consent, setConsent] = useState(false);
  const [errors, setErrors] = useState({});
  const [busy, setBusy] = useState(false);
  const [result, setResult] = useState(null);
  const [fail, setFail] = useState("");
  const started = useRef(false);
  const set = (k) => (e) => {
    if (!started.current) { started.current = true; track("enquiry_form_start"); }
    setV({ ...v, [k]: e.target.value });
  };
  const toggle = (a) => setActs(acts.includes(a) ? acts.filter((x) => x !== a) : [...acts, a]);

  const message = (ref) => [
    `Hello Wild Heaven Safari, I would like to enquire (Ref ${ref}).`,
    `Dates: ${v.checkIn} to ${v.checkOut}`,
    `Guests: ${v.guests}`,
    `Accommodation: ${v.accommodation || "Not sure yet"}`,
    acts.length ? `Activities: ${acts.join(", ")}` : null,
    v.requests ? `Notes: ${v.requests}` : null,
    `Name: ${v.name}`,
    `Phone/WhatsApp: ${v.phone}`,
  ].filter(Boolean).join("\n");

  function validate() {
    const e = {};
    if (!v.checkIn) e.checkIn = "Please choose a check-in date.";
    else if (v.checkIn < today()) e.checkIn = "Check-in cannot be in the past.";
    if (!v.checkOut) e.checkOut = "Please choose a check-out date.";
    else if (v.checkIn && v.checkOut <= v.checkIn) e.checkOut = "Check-out must be after check-in.";
    if (!(Number(v.guests) >= 1 && Number(v.guests) <= 100)) e.guests = "Enter a number of guests between 1 and 100.";
    if (v.name.trim().length < 2) e.name = "Please enter your name.";
    if (!/^\+?[0-9\s\-()]{7,20}$/.test(v.phone.trim())) e.phone = "Enter a phone/WhatsApp number with country code, e.g. +44 7700 900123.";
    if (v.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.email)) e.email = "That email address does not look right.";
    if (!consent) e.consent = "Please accept the privacy notice to continue.";
    return e;
  }

  async function submit(ev) {
    ev.preventDefault();
    setFail("");
    const e = validate();
    setErrors(e);
    if (Object.keys(e).length) { document.getElementById(Object.keys(e)[0])?.focus(); return; }
    setBusy(true);
    let reference = localRef("WH"), saved = false;
    try {
      if (apiEnabled) {
        const r = await postJson("/api/enquiries", { ...v, guests: Number(v.guests), activities: acts, consent });
        reference = r.reference; saved = true;
        track("enquiry_submit_success");
      }
    } catch (err) {
      setFail(err.message || "Could not save your enquiry.");
    }
    setBusy(false);
    const res = { reference, saved: saved || !apiEnabled ? saved : false };
    setResult(res);
    openWhatsApp(message(reference), "enquiry_form");
  }

  return (
    <form className="form" onSubmit={submit} noValidate>
      <div className="notice" style={{ marginBottom: "1.2rem" }}>
        This is an <strong>enquiry</strong>, not an instant booking. We check availability, send a quotation and confirm manually.
      </div>
      <div className="row">
        <Field id="checkIn" label="Check-in" required error={errors.checkIn}><input id="checkIn" type="date" min={today()} value={v.checkIn} onChange={set("checkIn")} aria-describedby="checkIn-err" /></Field>
        <Field id="checkOut" label="Check-out" required error={errors.checkOut}><input id="checkOut" type="date" min={v.checkIn || today()} value={v.checkOut} onChange={set("checkOut")} /></Field>
        <Field id="guests" label="Number of guests" required error={errors.guests}><input id="guests" type="number" min="1" max="100" value={v.guests} onChange={set("guests")} /></Field>
      </div>
      <div className="row">
        <Field id="accommodation" label="Accommodation preference">
          <select id="accommodation" value={v.accommodation} onChange={set("accommodation")}>
            <option value="">Not sure yet</option>
            {ROOMS.map((r) => <option key={r.id} value={r.name}>{r.name}</option>)}
            <option value="Multiple rooms">Multiple rooms</option>
          </select>
        </Field>
      </div>
      <fieldset>
        <legend>Activities of interest (optional)</legend>
        <div className="checks">
          {ACTIVITY_OPTIONS.map((a) => (
            <label key={a}><input type="checkbox" checked={acts.includes(a)} onChange={() => toggle(a)} />{a}</label>
          ))}
        </div>
      </fieldset>
      <div className="row">
        <Field id="name" label="Full name" required error={errors.name}><input id="name" autoComplete="name" value={v.name} onChange={set("name")} /></Field>
        <Field id="phone" label="WhatsApp / phone (with country code)" required error={errors.phone}><input id="phone" type="tel" autoComplete="tel" value={v.phone} onChange={set("phone")} placeholder="+44 7700 900123" /></Field>
        <Field id="email" label="Email (optional)" error={errors.email}><input id="email" type="email" autoComplete="email" value={v.email} onChange={set("email")} /></Field>
      </div>
      <Field id="requests" label="Special requests (optional)">
        <textarea id="requests" value={v.requests} onChange={set("requests")} maxLength={1000} />
        <small style={{ color: "var(--muted)" }}>Please do not include passport, payment card or medical details.</small>
      </Field>
      <div className="hp" aria-hidden="true"><label>Website<input tabIndex={-1} autoComplete="off" value={v.website} onChange={set("website")} /></label></div>
      <div className="consent">
        <input id="consent" type="checkbox" checked={consent} onChange={(e) => setConsent(e.target.checked)} />
        <label htmlFor="consent" style={{ fontWeight: 400, margin: 0 }}>I agree that Wild Heaven Safari may use my details to reply to this enquiry, as described in the <Link to="/privacy-policy">privacy policy</Link>.</label>
      </div>
      {errors.consent && <div className="err-text" role="alert" id="consent-err">{errors.consent}</div>}
      <button className="btn btn-gold" disabled={busy} type="submit">{busy ? "Sending…" : "Send enquiry & open WhatsApp"}</button>
      {fail && <p className="err-text" role="alert">{fail} You can still send your enquiry by WhatsApp below.</p>}
      <Result result={result} onWhatsApp={() => openWhatsApp(message(result.reference), "enquiry_resend")} />
    </form>
  );
}

/* ───────── Travel partner (B2B) ───────── */
const SERVICES = ["Accommodation", "Jeep safari", "Walking safari", "Meals", "Transport / transfers", "Itinerary support"];
export function TradeForm() {
  const empty = { company: "", website: "", country: "", contact: "", role: "", email: "", phone: "", dates: "", groupSize: "", requirements: "", hp: "" };
  const [v, setV] = useState(empty);
  const [svc, setSvc] = useState([]);
  const [consent, setConsent] = useState(false);
  const [errors, setErrors] = useState({});
  const [busy, setBusy] = useState(false);
  const [result, setResult] = useState(null);
  const [fail, setFail] = useState("");
  const set = (k) => (e) => setV({ ...v, [k]: e.target.value });
  const msg = (ref) => `Trade enquiry ${ref}\nCompany: ${v.company} (${v.country})\nContact: ${v.contact}, ${v.role}\nEmail: ${v.email}\nDates: ${v.dates || "TBC"}\nGroup size: ${v.groupSize || "TBC"}\nServices: ${svc.join(", ") || "TBC"}\n${v.requirements}`;

  async function submit(ev) {
    ev.preventDefault(); setFail("");
    const e = {};
    if (v.company.trim().length < 2) e.company = "Company name is required.";
    if (!v.country.trim()) e.country = "Country is required.";
    if (v.contact.trim().length < 2) e.contact = "Contact person is required.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.email)) e.email = "A valid business email is required.";
    if (!consent) e.consent = "Please accept the privacy notice.";
    setErrors(e);
    if (Object.keys(e).length) { document.getElementById(Object.keys(e)[0])?.focus(); return; }
    setBusy(true);
    let reference = localRef("WT"), saved = false;
    try {
      if (apiEnabled) {
        const r = await postJson("/api/partner-enquiries", { ...v, website: v.website, hp: v.hp, services: svc, groupSize: v.groupSize ? Number(v.groupSize) : undefined, consent });
        reference = r.reference; saved = true;
        track("travel_partner_submit");
      }
    } catch (err) { setFail(err.message); }
    setBusy(false);
    setResult({ reference, saved });
  }

  return (
    <form className="form" onSubmit={submit} noValidate>
      <div className="row">
        <Field id="company" label="Company name" required error={errors.company}><input id="company" value={v.company} onChange={set("company")} /></Field>
        <Field id="website" label="Company website"><input id="website" type="url" value={v.website} onChange={set("website")} placeholder="https://" /></Field>
        <Field id="country" label="Country" required error={errors.country}><input id="country" value={v.country} onChange={set("country")} /></Field>
      </div>
      <div className="row">
        <Field id="contact" label="Contact person" required error={errors.contact}><input id="contact" value={v.contact} onChange={set("contact")} /></Field>
        <Field id="role" label="Role"><input id="role" value={v.role} onChange={set("role")} /></Field>
        <Field id="email" label="Business email" required error={errors.email}><input id="email" type="email" value={v.email} onChange={set("email")} /></Field>
        <Field id="phone" label="Phone / WhatsApp"><input id="phone" type="tel" value={v.phone} onChange={set("phone")} /></Field>
      </div>
      <div className="row">
        <Field id="dates" label="Proposed travel dates"><input id="dates" value={v.dates} onChange={set("dates")} placeholder="e.g. Oct–Nov 2027" /></Field>
        <Field id="groupSize" label="Expected group size"><input id="groupSize" type="number" min="1" value={v.groupSize} onChange={set("groupSize")} /></Field>
      </div>
      <fieldset>
        <legend>Requested services</legend>
        <div className="checks">
          {SERVICES.map((s) => <label key={s}><input type="checkbox" checked={svc.includes(s)} onChange={() => setSvc(svc.includes(s) ? svc.filter((x) => x !== s) : [...svc, s])} />{s}</label>)}
        </div>
      </fieldset>
      <Field id="requirements" label="Additional requirements"><textarea id="requirements" value={v.requirements} onChange={set("requirements")} maxLength={1500} /></Field>
      <div className="hp" aria-hidden="true"><label>Fax<input tabIndex={-1} autoComplete="off" value={v.hp} onChange={set("hp")} /></label></div>
      <div className="consent">
        <input id="consentT" type="checkbox" checked={consent} onChange={(e) => setConsent(e.target.checked)} />
        <label htmlFor="consentT" style={{ fontWeight: 400, margin: 0 }}>I agree to be contacted about this enquiry, as described in the <Link to="/privacy-policy">privacy policy</Link>.</label>
      </div>
      {errors.consent && <div className="err-text" role="alert">{errors.consent}</div>}
      <button className="btn btn-forest" disabled={busy} type="submit">{busy ? "Sending…" : "Send trade enquiry"}</button>
      {fail && <p className="err-text" role="alert">{fail}</p>}
      {result && (
        <div className="notice ok" role="status" style={{ marginTop: "1.5rem" }}>
          <strong>Reference: {result.reference}</strong>
          <p style={{ margin: ".5rem 0" }}>{result.saved ? "Thank you. Our team will review your enquiry and reply by email." : "We could not save this online. Please send it to us on WhatsApp so we receive it."}</p>
          {!result.saved && <button type="button" className="btn btn-wa" onClick={() => openWhatsApp(msg(result.reference), "trade_form")}>Send via WhatsApp</button>}
        </div>
      )}
    </form>
  );
}
