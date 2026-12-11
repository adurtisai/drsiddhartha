import Image from "next/image";
import { doctor } from "@/data/doctor";
import { metadata as makeMetadata } from "@/lib/metadata";
import {
  Breadcrumbs,
  PageIntro,
  SectionHeading,
  Hospitals,
  ConsultationCTA,
  MedicalNote,
} from "@/components/ui";
export const metadata = makeMetadata(
  "About Dr. Siddhartha Talabhaktula",
  "Qualifications, fellowship training and reconstructive surgical experience of Dr. Siddhartha Talabhaktula in Visakhapatnam.",
  "/about",
);
export default function About() {
  return (
    <>
      <Breadcrumbs items={[{ label: "About Doctor" }]} />
      <PageIntro
        eyebrow="EXPERTISE WITH EMPATHY"
        title="Meet Dr. Siddhartha Talabhaktula"
        description="Senior Consultant Plastic, Reconstructive & Microvascular Surgeon, Visakhapatnam."
      />
      <section className="section">
        <div className="container split">
          <div className="about-intro-photo">
            <Image
              src="/images/doctor/portrait.webp"
              fill
              sizes="(max-width:768px) 100vw, 45vw"
              alt="Portrait of Dr. Siddhartha Talabhaktula"
              priority
            />
          </div>
          <div>
            <SectionHeading
              eyebrow="A PURPOSE-LED PRACTICE"
              title="Restoring function. Supporting the person."
            />
            <p>{doctor.introduction}</p>
            <p>{doctor.biography}</p>
            <p>
              His clinical interests include complex soft-tissue reconstruction,
              hand and peripheral nerve surgery, replantation, limb salvage,
              burn reconstruction and reconstruction after cancer surgery.
            </p>
            <MedicalNote />
          </div>
        </div>
      </section>
      <section className="section section-mint">
        <div className="container split">
          <div>
            <SectionHeading
              eyebrow="EDUCATION & SPECIALIST TRAINING"
              title="A foundation in reconstructive care."
            />
            <p>
              Training in general surgery, plastic surgery and advanced
              microsurgery supports a considered approach to complex
              reconstruction.
            </p>
            <p>
              The professional profile describes nearly 15 years of clinical
              experience and over 500 free tissue transfers for trauma and
              cancer reconstruction. These figures require confirmation before
              public launch.
            </p>
          </div>
          <div className="timeline">
            {doctor.qualifications.map((q) => (
              <div key={q.title}>
                <h3>{q.title}</h3>
                <p>{q.institution}</p>
                <small>{q.detail}</small>
              </div>
            ))}
          </div>
        </div>
      </section>
      <section className="section">
        <div className="container">
          <SectionHeading
            eyebrow="CAREER & HOSPITAL ASSOCIATIONS"
            title="Experience across multidisciplinary teams."
            description="After establishing his practice in Visakhapatnam, Dr. Siddhartha worked across tertiary care centres. Current and previous associations are listed separately below; dates have not been supplied."
          />
          <Hospitals includePrevious />
        </div>
      </section>
      <section className="section section-mint">
        <div className="container prose">
          <h2>A collaborative approach to care</h2>
          <p>
            Reconstruction often involves more than an operation. Treatment
            planning considers the original condition, general health,
            rehabilitation needs and the practical goals that matter to the
            person.
          </p>
          <p>
            For cancer and major trauma, coordination with other treating
            specialists helps align reconstruction with the wider care plan.
            Options, risks and limitations should be discussed before deciding
            on treatment.
          </p>
          <h2>Commitment to reconstructive surgery</h2>
          <p>
            Microsurgical tissue transfer and replantation are among the
            techniques described in the supplied biography. These techniques can
            help address complex tissue defects, but suitability and outcomes
            vary. Recovery may include wound monitoring, therapy and further
            staged treatment.
          </p>
        </div>
      </section>
      <ConsultationCTA />
    </>
  );
}
