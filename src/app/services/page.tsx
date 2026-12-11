import { Breadcrumbs, PageIntro, SpecialtyCard } from "@/components/ui";
import Directory from "@/components/directory";
import { specialties } from "@/data/services";
import { metadata as makeMetadata } from "@/lib/metadata";
export const metadata = makeMetadata(
  "Surgical Services & Procedure Directory",
  "Explore nine surgical specialties and search reconstructive, hand, burn, diabetic foot and aesthetic procedures.",
  "/services",
);
export default async function Services({
  searchParams,
}: {
  searchParams: Promise<{ q?: string }>;
}) {
  const { q } = await searchParams;
  return (
    <>
      <Breadcrumbs items={[{ label: "Surgical Services" }]} />
      <PageIntro
        eyebrow="NINE SPECIALTIES. INDIVIDUAL CARE."
        title="Find the care you’re looking for."
        description="Explore surgical specialties or search our patient-friendly procedure directory. An individual assessment determines which options are appropriate."
      />
      <section className="section">
        <div className="container">
          <div className="specialty-grid">
            {specialties.map((s, i) => (
              <SpecialtyCard specialty={s} index={i} key={s.slug} />
            ))}
          </div>
        </div>
      </section>
      <section className="section section-mint" id="procedure-directory">
        <div className="container">
          <Directory key={q || ""} initialSearch={q} />
        </div>
      </section>
    </>
  );
}
