import Link from "next/link";
import Image from "next/image";
import {
  ArrowRight,
  ArrowUpRight,
  ChevronRight,
  Phone,
  Mail,
  MapPin,
  MoveUpRight,
} from "lucide-react";
import { site } from "@/config/site";
import { specialties, type Specialty } from "@/data/services";
import { hospitals } from "@/data/doctor";
import { faqs } from "@/data/faqs";
import { resources } from "@/data/resources";
export function Button({
  href,
  children,
  secondary = false,
}: {
  href: string;
  children: React.ReactNode;
  secondary?: boolean;
}) {
  return (
    <Link href={href} className={`button ${secondary ? "secondary" : ""}`}>
      {children}
      <ArrowUpRight size={17} />
    </Link>
  );
}
export function Breadcrumbs({
  items,
}: {
  items: { label: string; href?: string }[];
}) {
  return (
    <nav className="breadcrumbs container" aria-label="Breadcrumb">
      <ol>
        <li>
          <Link href="/">Home</Link>
        </li>
        {items.map((i, n) => (
          <li key={n}>
            <ChevronRight size={12} />
            {i.href ? (
              <Link href={i.href}>{i.label}</Link>
            ) : (
              <span aria-current="page">{i.label}</span>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}
export function PageIntro({
  eyebrow,
  title,
  description,
}: {
  eyebrow: string;
  title: string;
  description: string;
}) {
  return (
    <section className="page-intro">
      <div className="container">
        <p className="eyebrow">{eyebrow}</p>
        <h1>{title}</h1>
        <p className="lead">{description}</p>
      </div>
    </section>
  );
}
export function SectionHeading({
  eyebrow,
  title,
  description,
}: {
  eyebrow: string;
  title: string;
  description?: string;
}) {
  return (
    <div className="section-heading">
      <p className="eyebrow">{eyebrow}</p>
      <h2>{title}</h2>
      {description && <p>{description}</p>}
    </div>
  );
}
export function SpecialtyCard({
  specialty: s,
  index = 0,
}: {
  specialty: Specialty;
  index?: number;
}) {
  return (
    <Link href={`/services/${s.slug}`} className="specialty-card">
      <div className="specialty-image">
        <Image
          src={`/images/services/${s.slug}.svg`}
          alt={`Educational illustration: ${s.title}`}
          width={480}
          height={340}
        />
        <span className="card-number">
          {String(index + 1).padStart(2, "0")}
        </span>
        <span className="card-arrow">
          <ArrowUpRight size={20} />
        </span>
      </div>
      <div className="card-body">
        <h3>{s.title}</h3>
        <p>{s.summary}</p>
        <span className="text-link">
          Explore procedures <ArrowRight size={15} />
        </span>
      </div>
    </Link>
  );
}
export function Hospitals({
  includePrevious = false,
}: {
  includePrevious?: boolean;
}) {
  return (
    <div className="hospital-grid">
      {hospitals
        .filter((h) => includePrevious || h.current)
        .map((h) => (
          <div className="hospital-card" key={h.name}>
            <span className="hospital-mark">
              H<span>+</span>
            </span>
            <div>
              <span className="eyebrow">
                {h.current ? "CURRENT ASSOCIATION" : "PREVIOUS ASSOCIATION"}
              </span>
              <h3>{h.name}</h3>
              <p>{h.role}</p>
            </div>
          </div>
        ))}
    </div>
  );
}
export function FAQList({ limit }: { limit?: number }) {
  return (
    <div className="faq-list">
      {faqs.slice(0, limit).map((f, i) => (
        <details key={f.question}>
          <summary>
            <span className="faq-number">{String(i + 1).padStart(2, "0")}</span>
            {f.question}
            <span className="plus" aria-hidden="true">
              +
            </span>
          </summary>
          <p>{f.answer}</p>
        </details>
      ))}
    </div>
  );
}
export function ResourceCards({ limit }: { limit?: number }) {
  return (
    <div className="resource-grid">
      {resources.slice(0, limit).map((r, i) => (
        <Link
          className="resource-card"
          key={r.slug}
          href={`/patient-resources/${r.slug}`}
        >
          <div className={`resource-art art-${i % 3}`}>
            <span>THE PATIENT GUIDE</span>
            <span className="resource-art-number" aria-hidden="true">
              {String(i + 1).padStart(2, "0")}
            </span>
            <MoveUpRight size={32} />
          </div>
          <div className="card-body">
            <p className="eyebrow">PATIENT EDUCATION · REVIEW PENDING</p>
            <h3>{r.title}</h3>
            <p>{r.intro}</p>
            <span className="text-link">
              Read the guide <ArrowRight size={15} />
            </span>
          </div>
        </Link>
      ))}
    </div>
  );
}
export function ConsultationCTA() {
  return (
    <section className="consultation-section">
      <div className="container consultation-inner">
        <div>
          <p className="eyebrow">LET’S TALK ABOUT YOUR CARE</p>
          <h2>
            Your next step starts
            <br />
            with a conversation.
          </h2>
          <p>
            Understand your options in a thoughtful, individual consultation.
          </p>
        </div>
        <div>
          <Button href="/appointment">Book a consultation</Button>
          <a className="cta-phone" href={site.phoneHref}>
            <Phone size={16} />
            {site.phone}
          </a>
        </div>
      </div>
    </section>
  );
}
export function MedicalNote({ urgent = false }: { urgent?: boolean }) {
  return (
    <aside className={`medical-note ${urgent ? "urgent" : ""}`}>
      <strong>
        {urgent
          ? "Urgent care comes first."
          : "Information to support a conversation."}
      </strong>
      <p>
        {urgent
          ? "Major trauma, amputated digits, severe burns and rapidly spreading infection need immediate emergency medical assessment. Do not wait for a website appointment."
          : "This content is general education, not a diagnosis or a substitute for individualized medical advice. Medical review by Dr. Siddhartha is pending. Outcomes and recovery vary."}
      </p>
    </aside>
  );
}
export function References({ urls }: { urls: string[] }) {
  return (
    <section className="references">
      <h2>Further reading</h2>
      <ul>
        {urls.map((url) => (
          <li key={url}>
            <a href={url} target="_blank" rel="noopener noreferrer">
              {new URL(url).hostname.replace("www.", "")} ·{" "}
              {url.split("/").filter(Boolean).at(-1)?.replace(/-/g, " ")}{" "}
              <ArrowUpRight size={14} />
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}
export function Footer() {
  return (
    <>
      <footer className="site-footer">
        <div className="container footer-grid">
          <div>
            <Link href="/" className="footer-brand">
              <span className="monogram" aria-hidden="true">
                DS<span>+</span>
              </span>
              <strong>{site.name}</strong>
            </Link>
            <p>{site.designation}</p>
            <p>
              Reconstructive care with precision,
              <br />
              purpose and compassion.
            </p>
            <span className="footer-location">
              <MapPin size={15} />
              {site.location}
            </span>
          </div>
          <div>
            <h3>Explore</h3>
            {[
              ["/about", "About Doctor"],
              ["/department", "The specialty"],
              ["/services", "Surgical Services"],
              ["/patient-resources", "Patient Resources"],
              ["/faq", "Frequently Asked Questions"],
            ].map(([h, t]) => (
              <Link key={h} href={h}>
                {t}
              </Link>
            ))}
          </div>
          <div>
            <h3>Areas of care</h3>
            {specialties.slice(0, 5).map((s) => (
              <Link key={s.slug} href={`/services/${s.slug}`}>
                {s.title}
              </Link>
            ))}
            <Link href="/services">
              View all specialties <ArrowRight size={13} />
            </Link>
          </div>
          <div>
            <h3>Get in touch</h3>
            <a href={site.phoneHref}>
              <Phone size={15} />
              {site.phone}
            </a>
            <a href={`mailto:${site.email}`}>
              <Mail size={15} />
              {site.email}
            </a>
            <p className="footer-hospitals">
              Current associations
              <br />
              {hospitals
                .filter((h) => h.current)
                .map((h) => (
                  <span key={h.name} style={{ display: "block" }}>
                    {h.name}
                  </span>
                ))}
            </p>
            <Link href="/contact" className="text-link">
              Contact details <ArrowUpRight size={15} />
            </Link>
          </div>
        </div>
        <div className="container footer-note">
          Educational information does not replace medical advice. For urgent
          conditions, seek immediate medical attention. Contact details are
          temporary and require verification before use.
        </div>
        <div className="container footer-bottom">
          <span>
            © {new Date().getFullYear()} {site.name}
          </span>
          <div>
            <Link href="/privacy-policy">Privacy Policy</Link>
            <Link href="/medical-disclaimer">Medical Disclaimer</Link>
            <Link href="/terms">Terms</Link>
          </div>
        </div>
      </footer>
      <Link className="mobile-consult" href="/appointment">
        Book Consultation <ArrowUpRight size={17} />
      </Link>
    </>
  );
}
