import {
  Breadcrumbs,
  PageIntro,
  Hospitals,
  MedicalNote,
} from "@/components/ui";
import { ContactActions } from "@/components/contact";
import { site } from "@/config/site";
import { metadata as makeMetadata } from "@/lib/metadata";
export const metadata = makeMetadata(
  "Contact & Hospital Associations",
  "Contact information and current hospital associations for Dr. Siddhartha Talabhaktula in Visakhapatnam.",
  "/contact",
);
export default function Contact() {
  return (
    <>
      <Breadcrumbs items={[{ label: "Contact" }]} />
      <PageIntro
        eyebrow="LET’S START A CONVERSATION"
        title="Here to help you take the next step."
        description="For consultation enquiries, use the contact options below. Confirm the hospital, availability and appointment details directly before travelling."
      />
      <section className="section">
        <div className="container contact-layout">
          <div className="contact-panel">
            <h2>Contact the practice</h2>
            <p>{site.location}</p>
            <span className="status-badge">
              Temporary contact details · Verification pending
            </span>
            <ContactActions />
            {site.whatsapp.enabled && site.whatsapp.number && (
              <a
                className="text-link large"
                href={`https://wa.me/${site.whatsapp.number}`}
              >
                Contact on WhatsApp
              </a>
            )}
          </div>
          <div className="prose">
            <h2>Planning your visit</h2>
            <p>
              An exact clinic address, schedule and consultation fee have not
              yet been provided. Please confirm these details with the hospital
              or practice before making arrangements.
            </p>
            <p>
              Current associations are listed below. They do not imply that
              appointments are available at a particular time or location.
            </p>
            <MedicalNote urgent />
          </div>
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
