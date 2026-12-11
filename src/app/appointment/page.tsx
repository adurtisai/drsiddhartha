import {
  Breadcrumbs,
  PageIntro,
  MedicalNote,
  Hospitals,
} from "@/components/ui";
import { ContactActions, EnquiryForm } from "@/components/contact";
import { metadata as makeMetadata } from "@/lib/metadata";
export const metadata = makeMetadata(
  "Book Consultation",
  "Call or prepare an email enquiry for a consultation with Dr. Siddhartha. Appointment availability must be confirmed directly.",
  "/appointment",
);
export default function Appointment() {
  return (
    <>
      <Breadcrumbs items={[{ label: "Book Consultation" }]} />
      <PageIntro
        eyebrow="YOUR NEXT STEP"
        title="A conversation about your care."
        description="Explore your options with an individual consultation. Contact the practice to discuss availability; this website does not book or confirm appointments."
      />
      <section className="section">
        <div className="container contact-layout">
          <div>
            <div className="contact-panel">
              <h2>Speak with the practice</h2>
              <p>
                Call or email to ask about the appropriate hospital,
                consultation times and next steps.
              </p>
              <span className="status-badge">
                Contact details are temporary and await verification
              </span>
              <ContactActions />
            </div>
            <MedicalNote urgent />
          </div>
          <EnquiryForm />
        </div>
      </section>
      <section className="section section-mint">
        <div className="container">
          <h2>Current hospital associations</h2>
          <Hospitals />
        </div>
      </section>
    </>
  );
}
