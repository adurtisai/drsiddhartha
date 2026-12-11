import { notFound } from "next/navigation";
import { Breadcrumbs, PageIntro } from "@/components/ui";
import { site } from "@/config/site";
import { metadata as makeMetadata } from "@/lib/metadata";
const policies: Record<
  string,
  { title: string; intro: string; sections: [string, string][] }
> = {
  "privacy-policy": {
    title: "Privacy Policy",
    intro: "How this website handles information and contact enquiries.",
    sections: [
      [
        "Information collected",
        "This website has no account system, appointment database, analytics or advertising trackers. The optional enquiry form prepares an email on your device; its fields are not submitted to a website backend.",
      ],
      [
        "Email and telephone enquiries",
        "Sending an enquiry through your email application shares that information with your email provider and the recipient. Do not send medical records, clinical photographs or detailed symptoms through an ordinary email. The practice or hospital should advise on a suitable secure channel when needed.",
      ],
      [
        "Hosting and technical records",
        "The hosting provider may process technical information such as IP addresses and request logs to operate and protect the site. Retention and security of those technical records depend on the hosting provider. No claim is made that all hosting logs are disabled.",
      ],
      [
        "Your choices",
        "You can browse without completing the optional form. For questions about information you have emailed, contact the practice directly. Contact details and handling arrangements require verification before public launch.",
      ],
    ],
  },
  "medical-disclaimer": {
    title: "Medical Disclaimer",
    intro:
      "General educational information to support informed conversations with a qualified clinician.",
    sections: [
      [
        "Education, not individual advice",
        "Website content does not diagnose a condition, prescribe treatment or replace a consultation, examination or advice from your treating team. Do not start or stop treatment based on website content.",
      ],
      [
        "Medical review status",
        "Medical articles and procedure information are pending approval by Dr. Siddhartha. Additional educational procedures are explicitly marked where their availability has not been confirmed.",
      ],
      [
        "Outcomes and recovery",
        "Every procedure carries risks and limitations. Benefits, complications and recovery vary with the condition, technique and individual health. No result or recovery timeline is guaranteed.",
      ],
      [
        "Emergency conditions",
        "Major injuries, amputated digits, severe burns, rapidly spreading infection or other urgent conditions require immediate medical attention. Do not use an email enquiry or wait for a website response.",
      ],
    ],
  },
  terms: {
    title: "Website Terms",
    intro: "Terms for using this informational website.",
    sections: [
      [
        "Purpose and availability",
        "The website provides information about a surgeon and the specialty. It does not provide emergency triage, remote diagnosis or an appointment reservation system. Availability, locations, fees and timings must be confirmed directly.",
      ],
      [
        "No appointment confirmation",
        "Opening an email application, selecting a preferred date or contacting the practice does not confirm a booking. The hospital or practice must confirm arrangements separately.",
      ],
      [
        "Use of content",
        "The supplied doctor photograph is used for this commissioned website; publication rights require confirmation. Original site text and illustrations must not be presented as individualized clinical advice. External sources are provided for further reading and are governed by their own terms.",
      ],
      [
        "Updates and contact",
        "Content may be revised as clinical information and confirmed service details change. The temporary contact information and medical content require approval before public launch. Contact the practice for questions about these terms.",
      ],
    ],
  },
};
type Props = { params: Promise<{ legal: string }> };
export function generateStaticParams() {
  return Object.keys(policies).map((legal) => ({ legal }));
}
export async function generateMetadata({ params }: Props) {
  const { legal } = await params;
  const p = policies[legal];
  return p
    ? makeMetadata(p.title, p.intro, `/${legal}`)
    : { title: "Page not found" };
}
export default async function Legal({ params }: Props) {
  const { legal } = await params;
  const p = policies[legal];
  if (!p) notFound();
  return (
    <>
      <Breadcrumbs items={[{ label: p.title }]} />
      <PageIntro
        eyebrow="WEBSITE INFORMATION"
        title={p.title}
        description={p.intro}
      />
      <section className="section">
        <article className="container prose">
          {p.sections.map(([title, text]) => (
            <section key={title}>
              <h2>{title}</h2>
              <p>{text}</p>
            </section>
          ))}
          <h2>Contact</h2>
          <p>
            <a href={`mailto:${site.email}`}>{site.email}</a> ·{" "}
            <a href={site.phoneHref}>{site.phone}</a>
          </p>
        </article>
      </section>
    </>
  );
}
