import { PageHero } from "../components/Bits";
import { EnquiryForm } from "../components/Forms";
import { useSeo } from "../lib/seo";

export default function Enquire() {
  useSeo("Enquire", "Send an enquiry for rooms, safari and group stays at Wild Heaven Safari Bardiya Resort.");
  return (
    <>
      <PageHero eyebrow="Enquire" title="Plan your stay" text="Tell us your dates and interests. We check availability and reply on WhatsApp with a quotation." />
      <section className="block"><div className="narrow"><EnquiryForm /></div></section>
    </>
  );
}
