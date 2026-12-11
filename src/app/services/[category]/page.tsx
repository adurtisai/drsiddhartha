import Link from "next/link";
import { categoryProcedures, procedurePath } from "@/data/procedures";
import { notFound } from "next/navigation";
import Image from "next/image";
import Directory from "@/components/directory";
import { specialties, serviceBySlug } from "@/data/services";
import { metadata as makeMetadata } from "@/lib/metadata";
import {
  Breadcrumbs,
  PageIntro,
  MedicalNote,
  ConsultationCTA,
} from "@/components/ui";
export function generateStaticParams() {
  return specialties.map((s) => ({ category: s.slug }));
}
export async function generateMetadata({
  params,
}: {
  params: Promise<{ category: string }>;
}) {
  const { category } = await params;
  const s = serviceBySlug(category);
  return s
    ? makeMetadata(s.title, s.summary, `/services/${category}`)
    : { title: "Service not found" };
}
export default async function Category({
  params,
}: {
  params: Promise<{ category: string }>;
}) {
  const { category } = await params;
  const s = serviceBySlug(category);
  if (!s) notFound();
  return (
    <>
      <Breadcrumbs
        items={[
          { label: "Surgical Services", href: "/services" },
          { label: s.title },
        ]}
      />
      <PageIntro
        eyebrow="SPECIALIST SURGICAL CARE"
        title={s.title}
        description={s.summary}
      />
      <section className="section">
        <div className="container split">
          <div>
            <h2>{s.short}</h2>
            <p>{s.focus}</p>
            <p>{s.approach}</p>
            <p>{s.recovery}</p>
          </div>
          <Image
            src={`/images/services/${s.slug}.svg`}
            width={480}
            height={340}
            alt={`Non-graphic educational illustration of ${s.title.toLowerCase()}`}
          />
        </div>
      </section>
      <section className="section section-mint">
        <div className="container">
          <details className="procedure-index">
            <summary>Procedures at a glance</summary>
            <div className="related-links">
              {categoryProcedures(s.slug).map((p) => (
                <Link key={p.id} href={procedurePath(p)}>
                  {p.title}
                  {!p.confirmedService ? " · Education only" : ""}
                </Link>
              ))}
            </div>
          </details>
          <Directory category={s.slug} />
          <MedicalNote />
        </div>
      </section>
      <ConsultationCTA />
    </>
  );
}
