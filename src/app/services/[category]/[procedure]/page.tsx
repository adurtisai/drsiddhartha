import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import {
  procedures,
  procedurePath,
  categoryProcedures,
} from "@/data/procedures";
import { serviceBySlug } from "@/data/services";
import { site } from "@/config/site";
import { metadata as makeMetadata } from "@/lib/metadata";
import {
  Breadcrumbs,
  PageIntro,
  MedicalNote,
  References,
  Button,
} from "@/components/ui";
type Props = { params: Promise<{ category: string; procedure: string }> };
export function generateStaticParams() {
  return procedures.map((p) => ({ category: p.category, procedure: p.slug }));
}
export async function generateMetadata({ params }: Props) {
  const { category, procedure } = await params;
  const p = procedures.find(
    (p) => p.category === category && p.slug === procedure,
  );
  return p
    ? makeMetadata(p.title, p.summary, procedurePath(p))
    : { title: "Procedure not found" };
}
export default async function ProcedurePage({ params }: Props) {
  const { category, procedure } = await params;
  const p = procedures.find(
    (p) => p.category === category && p.slug === procedure,
  );
  if (!p) notFound();
  const s = serviceBySlug(category)!;
  const urgent = [
    "finger-replantation",
    "acute-burn-care",
    "crush-injuries-of-the-hand",
    "hand-infections",
    "diabetic-foot-infection-management",
    "complex-facial-trauma-reconstruction",
    "open-fracture-soft-tissue-reconstruction",
  ].includes(p.slug);
  const schema = {
    "@context": "https://schema.org",
    "@type": "MedicalWebPage",
    name: p.title,
    url: site.url + procedurePath(p),
    description: p.summary,
    about: {
      "@type": "MedicalProcedure",
      name: p.title,
      description: p.summary,
    },
    breadcrumb: {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: site.url },
        {
          "@type": "ListItem",
          position: 2,
          name: s.title,
          item: `${site.url}/services/${s.slug}`,
        },
        {
          "@type": "ListItem",
          position: 3,
          name: p.title,
          item: site.url + procedurePath(p),
        },
      ],
    },
  };
  return (
    <>
      <Breadcrumbs
        items={[
          { label: "Surgical Services", href: "/services" },
          { label: s.title, href: `/services/${category}` },
          { label: p.title },
        ]}
      />
      <PageIntro
        eyebrow={s.title.toUpperCase()}
        title={p.title}
        description={p.summary}
      />
      <section className="section">
        <div className="container article-layout">
          <article className="prose">
            <Image
              className="procedure-illustration"
              src={p.image}
              width={480}
              height={340}
              alt={p.imageAlt}
            />
            <span className="status-badge">
              Medical review pending
              {!p.confirmedService ? " · Educational information only" : ""}
            </span>
            {!p.confirmedService && <MedicalNote />}
            {urgent && <MedicalNote urgent />}
            <h2>Understanding {p.title.toLowerCase()}</h2>
            <p>{p.overview}</p>
            <h2>When might evaluation help?</h2>
            <ul>
              {p.indications.map((t) => (
                <li key={t}>{t}</li>
              ))}
            </ul>
            <h2>Purpose and potential benefits</h2>
            <ul>
              {p.potentialBenefits.map((t) => (
                <li key={t}>{t}</li>
              ))}
            </ul>
            <h2>How treatment is planned</h2>
            <p>{s.approach}</p>
            <p>
              A consultation reviews your medical history, relevant
              investigations, goals and alternatives. The decision may include
              non-surgical care or referral to another specialist. A procedure
              is considered only when its expected benefit justifies its risks.
            </p>
            <h2>Risks and limitations</h2>
            <ul>
              {p.risks.map((r) => (
                <li key={r}>{r}</li>
              ))}
            </ul>
            <p>
              This list is not exhaustive. Your surgeon will discuss the risks
              specific to the proposed technique and your health. Improvement
              cannot be guaranteed.
            </p>
            <h2>Recovery and follow-up</h2>
            <p>{p.recovery}</p>
            <div className="procedure-faq">
              <h2>Common questions</h2>
              <details>
                <summary>
                  Is {p.title.toLowerCase()} right for everyone?
                </summary>
                <p>
                  No. A diagnosis and individual assessment are needed. The most
                  suitable option depends on your condition, health, priorities
                  and the available alternatives.
                </p>
              </details>
              <details>
                <summary>Will I need more than one treatment?</summary>
                <p>
                  Some conditions need staged surgery or ongoing therapy.
                  Further treatment may be necessary if healing is delayed or
                  the initial result does not meet the clinical goal.
                </p>
              </details>
            </div>
            <h2>Related procedures</h2>
            <div className="related-links">
              {categoryProcedures(category)
                .filter((r) => r.id !== p.id)
                .slice(0, 4)
                .map((r) => (
                  <Link key={r.id} href={procedurePath(r)}>
                    {r.title}
                  </Link>
                ))}
            </div>
            <References urls={p.references} />
            <MedicalNote />
          </article>
          <aside className="article-sidebar">
            <p className="eyebrow">YOUR NEXT STEP</p>
            <h2>
              {p.confirmedService
                ? "Talk about your options."
                : "Learn, then seek specialist advice."}
            </h2>
            <p>
              {p.confirmedService
                ? "An individual evaluation helps clarify what treatment could involve and whether it is appropriate."
                : "This procedure is included for education. It has not been confirmed as a service offered by Dr. Siddhartha. There is no booking option for this procedure."}
            </p>
            {p.confirmedService && (
              <Button href="/appointment">Book Consultation</Button>
            )}
            <Link href={`/services/${category}`}>← Back to {s.title}</Link>
            <Link href="/patient-resources">Patient education guides →</Link>
          </aside>
        </div>
      </section>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(schema).replace(/</g, "\\u003c"),
        }}
      />
    </>
  );
}
