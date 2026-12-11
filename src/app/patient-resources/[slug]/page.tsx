import { notFound } from "next/navigation";
import Link from "next/link";
import { resources } from "@/data/resources";
import { site } from "@/config/site";
import { metadata as makeMetadata } from "@/lib/metadata";
import {
  Breadcrumbs,
  PageIntro,
  MedicalNote,
  References,
} from "@/components/ui";
type Props = { params: Promise<{ slug: string }> };
export function generateStaticParams() {
  return resources.map((r) => ({ slug: r.slug }));
}
export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const r = resources.find((r) => r.slug === slug);
  return r
    ? makeMetadata(r.title, r.intro, `/patient-resources/${slug}`)
    : { title: "Article not found" };
}
export default async function Resource({ params }: Props) {
  const { slug } = await params;
  const r = resources.find((r) => r.slug === slug);
  if (!r) notFound();
  return (
    <>
      <Breadcrumbs
        items={[
          { label: "Patient Resources", href: "/patient-resources" },
          { label: r.title },
        ]}
      />
      <PageIntro
        eyebrow="THE PATIENT GUIDE"
        title={r.title}
        description={r.intro}
      />
      <section className="section">
        <div className="container article-layout">
          <article className="prose">
            <span className="status-badge">
              Medical review pending · Not yet approved by Dr. Siddhartha
            </span>
            {r.sections.map((s) => (
              <section key={s.title}>
                <h2>{s.title}</h2>
                <p>{s.text}</p>
              </section>
            ))}
            <MedicalNote />
            <References urls={r.references} />
          </article>
          <aside className="article-sidebar">
            <h2>Keep exploring</h2>
            {resources
              .filter((x) => x.slug !== slug)
              .slice(0, 4)
              .map((x) => (
                <Link key={x.slug} href={`/patient-resources/${x.slug}`}>
                  {x.title} →
                </Link>
              ))}
            <Link href="/patient-resources">← All resources</Link>
          </aside>
        </div>
      </section>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "MedicalWebPage",
            name: r.title,
            description: r.intro,
            url: `${site.url}/patient-resources/${slug}`,
          }).replace(/</g, "\\u003c"),
        }}
      />
    </>
  );
}
