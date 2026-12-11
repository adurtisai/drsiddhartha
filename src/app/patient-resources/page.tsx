import {
  Breadcrumbs,
  PageIntro,
  ResourceCards,
  MedicalNote,
} from "@/components/ui";
import { metadata as makeMetadata } from "@/lib/metadata";
export const metadata = makeMetadata(
  "Patient Resources",
  "Patient-friendly guides to reconstructive surgery, microsurgery, recovery, diabetic foot care, burns and preparing for a consultation.",
  "/patient-resources",
);
export default function Resources() {
  return (
    <>
      <Breadcrumbs items={[{ label: "Patient Resources" }]} />
      <PageIntro
        eyebrow="KNOWLEDGE FOR YOUR CARE JOURNEY"
        title="Understand more. Feel more prepared."
        description="Original, patient-friendly guides to help you ask informed questions. General education is a starting point for a conversation with your care team."
      />
      <section className="section">
        <div className="container">
          <ResourceCards />
          <MedicalNote />
        </div>
      </section>
    </>
  );
}
