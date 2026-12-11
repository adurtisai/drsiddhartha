import { Breadcrumbs, PageIntro, ConsultationCTA } from "@/components/ui";
import { metadata as makeMetadata } from "@/lib/metadata";
import { faqs } from "@/data/faqs";
export const metadata = makeMetadata(
  "Frequently Asked Questions",
  "Answers to common questions about reconstructive surgery, microsurgery, appointments, recovery and insurance.",
  "/faq",
);
export default function FAQ() {
  return (
    <>
      <Breadcrumbs items={[{ label: "FAQs" }]} />
      <PageIntro
        eyebrow="CLEAR INFORMATION. INFORMED CHOICES."
        title="Your questions, answered."
        description="Practical information about the specialty and your consultation. Individual advice requires a clinical assessment."
      />
      <section className="section">
        <div className="container">
          {[...new Set(faqs.map((f) => f.category))].map((category) => (
            <section className="faq-category" key={category}>
              <h2>{category}</h2>
              <div className="faq-list">
                {faqs
                  .filter((f) => f.category === category)
                  .map((f) => (
                    <details key={f.question}>
                      <summary>
                        {f.question}
                        <span className="plus" aria-hidden="true">
                          +
                        </span>
                      </summary>
                      <p>{f.answer}</p>
                    </details>
                  ))}
              </div>
            </section>
          ))}
        </div>
      </section>
      <ConsultationCTA />
    </>
  );
}
