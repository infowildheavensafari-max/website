import { PageHero } from "../components/Bits";
import { SITE } from "../data/site";
import { useSeo } from "../lib/seo";

const DOCS = {
  privacy: {
    title: "Privacy policy",
    body: [
      ["Who we are", `${SITE.fullName}, ${SITE.address}. Contact: ${SITE.email}.`],
      ["Information we collect", "When you send an enquiry we collect your name, phone/WhatsApp number, optional email, travel dates, guest numbers, preferences and any notes you choose to add. For trade enquiries we also collect company details."],
      ["How we use it", "Only to reply to your enquiry, prepare a quotation, arrange your stay and activities, and manage our business records."],
      ["Sharing", "We share details only as needed to arrange services you ask for, for example with local guides or transport partners. We do not sell your information."],
      ["Storage and retention", "Enquiries are stored securely and accessed only by authorised staff. We keep them as long as needed for your enquiry and our legal and accounting obligations. [Retention period to be confirmed by management.]"],
      ["Payments", "Please never send payment card details through the website or WhatsApp."],
      ["Your choices", `You may ask to see, correct or delete your information by writing to ${SITE.email}.`],
      ["Analytics", "We may use privacy-conscious analytics to understand how the website is used, such as clicks on contact buttons."],
    ],
  },
  terms: {
    title: "Terms & conditions",
    body: [
      ["Enquiries are not bookings", "Submitting an enquiry does not create a reservation. A stay is confirmed only when Wild Heaven Safari confirms it in writing, for example by WhatsApp or email."],
      ["Prices", "Prices are quoted in NPR unless stated otherwise and are valid for the period shown in the quotation. Taxes and fees are stated in the quotation."],
      ["Third-party services", "Safari, transport and some guiding are provided with local partners and may be subject to their terms and park regulations."],
      ["Wildlife", "Wildlife sightings are never guaranteed."],
      ["Guest responsibilities", "Guests must follow guide instructions, park rules and safety briefings, and respect the property, wildlife and local communities."],
      ["Changes", "Itineraries may change because of weather, park closures or safety. We will offer reasonable alternatives where possible."],
      ["Review", "[These terms are a draft and must be reviewed by a local legal adviser before publication.]"],
    ],
  },
  cancellation: {
    title: "Cancellation policy",
    body: [
      ["Overview", "Cancellation and refund terms depend on the season, group size and any third-party arrangements. The terms that apply to you are stated in your written quotation or confirmation."],
      ["Amendments", "Please tell us as early as possible if dates or numbers change. We will do our best to accommodate changes, subject to availability."],
      ["Deposits and refunds", "[Deposit amounts, deadlines and refund rules to be confirmed by management and inserted here before launch.]"],
      ["Contact", `Write to ${SITE.email} or message us on WhatsApp.`],
    ],
  },
};

export default function Legal({ kind }) {
  const d = DOCS[kind];
  useSeo(d.title);
  return (
    <>
      <PageHero title={d.title} />
      <section className="block"><div className="narrow prose">
        <div className="notice" style={{ marginBottom: "1.5rem" }}>Draft text. Items in [brackets] must be confirmed by management and reviewed locally before launch.</div>
        {d.body.map(([h, p]) => <div key={h}><h2>{h}</h2><p>{p}</p></div>)}
      </div></section>
    </>
  );
}
