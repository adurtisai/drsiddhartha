import Image from "next/image";
import Link from "next/link";
import { metadata as makeMetadata } from "@/lib/metadata";
import { specialties } from "@/data/services";
import {
  Breadcrumbs,
  PageIntro,
  SectionHeading,
  MedicalNote,
  References,
  ConsultationCTA,
} from "@/components/ui";
export const metadata = makeMetadata(
  "Plastic, Reconstructive & Microvascular Surgery",
  "Understand reconstructive, microvascular, hand, burn and aesthetic surgery, and how multidisciplinary care supports recovery.",
  "/department",
);
export default function Department() {
  return (
    <>
      <Breadcrumbs items={[{ label: "Department" }]} />
      <PageIntro
        eyebrow="UNDERSTANDING THE SPECIALTY"
        title="Plastic, Reconstructive & Microvascular Surgery"
        description="A specialty dedicated to restoring, reconstructing and modifying physical structures, with attention to function, form and individual needs."
      />
      <section className="section">
        <div className="container split">
          <div>
            <SectionHeading
              eyebrow="MORE THAN COSMETIC SURGERY"
              title="Reconstruction begins with what matters to you."
            />
            <p>
              Plastic surgery includes care after trauma, cancer, burns, birth
              differences and complex wounds. It can address tissue coverage,
              movement, sensation and selected appearance-related concerns.
            </p>
            <p>
              This page explains the specialty. It does not describe an
              independently operated hospital department.
            </p>
            <h3>The precision of microvascular surgery</h3>
            <p>
              With magnification, small blood vessels and nerves can be
              repaired. A free flap moves tissue to a new site and reconnects
              its blood supply. Replantation applies related techniques to
              selected amputated parts.
            </p>
          </div>
          <Image
            src="/images/services/hand-microvascular-surgery.svg"
            alt="Schematic illustration of a hand and a microsurgical assessment area"
            width={480}
            height={340}
          />
        </div>
      </section>
      <section className="section section-mint">
        <div className="container">
          <SectionHeading
            eyebrow="A BROAD SPECTRUM OF CARE"
            title="Different needs. A considered approach."
          />
          <div className="info-grid">
            {specialties.map((s) => (
              <div className="info-card" key={s.slug}>
                <h3>{s.title}</h3>
                <p>
                  {s.summary} {s.focus}
                </p>
                <Link className="text-link large" href={`/services/${s.slug}`}>
                  Explore this specialty →
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>
      <section className="section">
        <div className="container prose">
          <div className="table-scroll">
            <table className="comparison">
              <caption>Reconstructive and aesthetic surgery</caption>
              <thead>
                <tr>
                  <th scope="col">Consideration</th>
                  <th scope="col">Reconstructive</th>
                  <th scope="col">Aesthetic</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <th scope="row">Primary focus</th>
                  <td>
                    Restoring missing or damaged tissue and supporting function.
                  </td>
                  <td>
                    Selected changes in appearance based on personal goals.
                  </td>
                </tr>
                <tr>
                  <th scope="row">Examples</th>
                  <td>
                    Trauma coverage, burn contracture release, cancer
                    reconstruction.
                  </td>
                  <td>Body contouring, rhinoplasty, eyelid procedures.</td>
                </tr>
                <tr>
                  <th scope="row">Planning</th>
                  <td>
                    Condition, tissue needs, rehabilitation and wider treatment.
                  </td>
                  <td>
                    Health, anatomy, expectations and treatment alternatives.
                  </td>
                </tr>
                <tr>
                  <th scope="row">Shared principles</th>
                  <td colSpan={2}>
                    Individual assessment, informed consent, realistic
                    expectations and follow-up. All surgery has risks.
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
          <h2>Working with a wider care team</h2>
          <p>
            Care may involve cancer surgeons, orthopaedic teams, vascular
            specialists, diabetes clinicians, pediatric teams, physiotherapists,
            speech therapists or other professionals. The combination depends on
            the condition.
          </p>
          <p>
            Limb salvage and diabetic foot care require particular attention to
            circulation, infection and pressure. Burn reconstruction may address
            restrictive scars long after an acute injury. Hand rehabilitation
            can be as important as repair itself.
          </p>
          <MedicalNote urgent />
          <MedicalNote />
          <References
            urls={[
              "https://tmckolkata.com/in/department-of-plastic-reconstructive-microsurgery/",
              "https://www.plasticsurgery.org/reconstructive-procedures",
              "https://www.plasticsurgery.org/cosmetic-procedures",
            ]}
          />
        </div>
      </section>
      <ConsultationCTA />
    </>
  );
}
