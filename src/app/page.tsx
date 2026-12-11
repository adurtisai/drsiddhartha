import Link from "next/link";
import Image from "next/image";
import {
  ArrowUpRight,
  ArrowRight,
  BadgeCheck,
  HandHeart,
  ScanHeart,
  Layers,
  Stethoscope,
  Microscope,
  Activity,
  Check,
} from "lucide-react";
import { metadata as makeMetadata } from "@/lib/metadata";
import { doctor } from "@/data/doctor";
import { specialties } from "@/data/services";
import {
  Button,
  SectionHeading,
  SpecialtyCard,
  Hospitals,
  ResourceCards,
  FAQList,
  ConsultationCTA,
} from "@/components/ui";
export const metadata = makeMetadata(
  "Plastic, Reconstructive & Microvascular Surgeon in Visakhapatnam",
  "Meet Dr. Siddhartha Talabhaktula. Individualized reconstructive, hand and microvascular surgical care in Visakhapatnam.",
  "/",
);
export default function Home() {
  return (
    <>
      <section className="hero">
        <div className="container hero-grid">
          <div className="hero-copy">
            <p className="eyebrow">
              <span className="eyebrow-line" />
              RECONSTRUCTIVE CARE. RENEWED POSSIBILITIES.
            </p>
            <h1>
              Restoring Form,
              <br />
              Function <span className="amp">&</span>
              <br />
              <em>Confidence.</em>
            </h1>
            <p className="hero-description">
              Specialized Plastic, Reconstructive and Microvascular Surgical
              Care in Visakhapatnam.
            </p>
            <p className="hero-detail">
              Precision in surgery. Compassion in care. An individual approach
              to helping you move forward.
            </p>
            <div className="hero-buttons">
              <Button href="/appointment">Book Consultation</Button>
              <Link className="hero-explore" href="/services">
                Explore surgical services <ArrowUpRight size={17} />
              </Link>
            </div>
            <div className="hero-trust">
              <span>
                <BadgeCheck size={18} />
                M.Ch. Plastic Surgery
              </span>
              <span>
                <Microscope size={18} />
                Fellowship-trained
              </span>
            </div>
          </div>
          <div className="hero-visual">
            <div className="portrait-frame">
              <Image
                src="/images/doctor/portrait.webp"
                alt="Dr. Siddhartha Talabhaktula, plastic and reconstructive surgeon"
                fill
                priority
                sizes="(max-width: 768px) 95vw, 46vw"
                className="hero-portrait"
              />
              <div className="portrait-caption">
                <span className="caption-line" />
                <span>
                  <strong>Dr. Siddhartha Talabhaktula</strong>
                  <small>MBBS, MS, M.Ch. · Advanced Fellowship</small>
                </span>
              </div>
            </div>
            <div className="hero-side-label">EXPERTISE WITH EMPATHY</div>
            <div className="floating-note">
              <HandHeart size={24} />
              <span>
                Restoring function.
                <br />
                <strong>Supporting lives.</strong>
              </span>
            </div>
          </div>
        </div>
      </section>
      <section className="credential-section">
        <div className="container credentials">
          <div>
            <strong>
              Nearly 15<span> years</span>
            </strong>
            <p>of clinical experience</p>
          </div>
          <div>
            <strong>
              500<span>+</span>
            </strong>
            <p>free tissue transfer procedures</p>
          </div>
          <div>
            <Microscope size={25} />
            <strong className="credential-label">Fellowship-trained</strong>
            <p>Microvascular & cancer reconstruction</p>
          </div>
          <div>
            <strong>09</strong>
            <p>areas of surgical expertise</p>
          </div>
        </div>
        <p className="stat-note container">
          Experience figures from the supplied professional profile; subject to
          doctor confirmation.
        </p>
      </section>
      <section className="section about-home">
        <div className="container split">
          <div className="about-photo">
            <Image
              src="/images/doctor/dr-siddhartha.webp"
              alt="Dr. Siddhartha in his clinical setting"
              width={1600}
              height={1067}
              sizes="(max-width:768px) 100vw, 45vw"
            />
            <div className="photo-label">
              <span className="mini-line" />A commitment to restoring everyday
              life.
            </div>
          </div>
          <div>
            <SectionHeading
              eyebrow="MEET YOUR SURGEON"
              title="Surgical precision. A deeply human approach."
            />
            <p>{doctor.introduction}</p>
            <p>
              With specialist training at NIMS, Hyderabad, and an advanced
              fellowship at Tata Memorial Hospital, Mumbai, his work brings
              together reconstructive expertise and thoughtful, patient-focused
              care.
            </p>
            <div className="qualification-inline">
              <Check size={18} />
              <span>MBBS · MS (General Surgery) · M.Ch. (Plastic Surgery)</span>
            </div>
            <Link href="/about" className="text-link large">
              Meet Dr. Siddhartha <ArrowUpRight size={18} />
            </Link>
          </div>
        </div>
      </section>
      <section className="section section-mint">
        <div className="container">
          <div className="section-top">
            <SectionHeading
              eyebrow="AREAS OF EXPERTISE"
              title="Specialist care. Centred on you."
              description="From complex reconstruction to considered aesthetic care, explore nine areas of surgical practice."
            />
            <Link href="/services" className="text-link">
              View all services <ArrowUpRight size={17} />
            </Link>
          </div>
          <div className="specialty-grid">
            {specialties.map((s, i) => (
              <SpecialtyCard key={s.slug} specialty={s} index={i} />
            ))}
          </div>
        </div>
      </section>
      <section className="section spotlight">
        <div className="container split">
          <div>
            <p className="eyebrow">THE PURPOSE OF RECONSTRUCTION</p>
            <h2>
              Beyond repair.
              <br />
              <em>A return to possibility.</em>
            </h2>
            <p>
              Reconstructive surgery is about the things that matter in everyday
              life: using a hand, taking a step, speaking, eating and connecting
              with others.
            </p>
            <p>
              Each plan starts with understanding the person behind the
              condition, then choosing an approach that balances function,
              healing and individual priorities.
            </p>
            <Button href="/department">
              Understand reconstructive surgery
            </Button>
          </div>
          <div className="spotlight-grid">
            {[
              [HandHeart, "Complex trauma reconstruction"],
              [ScanHeart, "Cancer reconstruction"],
              [Microscope, "Microvascular tissue transfer"],
              [Activity, "Hand & finger replantation"],
              [Stethoscope, "Limb salvage"],
              [Layers, "Burn reconstruction"],
            ].map(([Icon, title]) => {
              const I = Icon as typeof HandHeart;
              return (
                <div key={String(title)}>
                  <I size={27} />
                  <h3>{String(title)}</h3>
                </div>
              );
            })}
          </div>
        </div>
      </section>
      <section className="section">
        <div className="container">
          <SectionHeading
            eyebrow="UNDERSTANDING THE SPECIALTY"
            title="Plastic surgery is more than you might think."
          />
          <div className="understanding-grid">
            {[
              [
                "01",
                "Reconstructive surgery",
                "Rebuilding tissue and supporting function after trauma, cancer, burns or birth differences.",
              ],
              [
                "02",
                "Microvascular surgery",
                "Working with small blood vessels and nerves to make complex tissue reconstruction possible.",
              ],
              [
                "03",
                "Aesthetic surgery",
                "Considering appearance-related goals through careful assessment and realistic expectations.",
              ],
            ].map(([n, t, d]) => (
              <Link key={n} href="/department" className="understanding-card">
                <span>{n}</span>
                <h3>{t}</h3>
                <p>{d}</p>
                <ArrowUpRight size={21} />
              </Link>
            ))}
          </div>
        </div>
      </section>
      <section className="section approach-section">
        <div className="container">
          <SectionHeading
            eyebrow="YOUR CARE JOURNEY"
            title="Thoughtful care, at every step."
            description="A clear, collaborative path from your first conversation to ongoing recovery."
          />
          <div className="care-steps">
            {[
              "Initial consultation",
              "Clinical evaluation",
              "Individual treatment plan",
              "Surgical care, if indicated",
              "Rehabilitation & follow-up",
            ].map((t, i) => (
              <div key={t}>
                <span>{String(i + 1).padStart(2, "0")}</span>
                <h3>{t}</h3>
              </div>
            ))}
          </div>
        </div>
      </section>
      <section className="section">
        <div className="container">
          <div className="section-top">
            <SectionHeading
              eyebrow="HOSPITAL ASSOCIATIONS"
              title="Connected to multidisciplinary care."
            />
            <Link href="/contact" className="text-link">
              Consultation information <ArrowUpRight size={17} />
            </Link>
          </div>
          <Hospitals />
        </div>
      </section>
      <section className="section section-mint">
        <div className="container">
          <div className="section-top">
            <SectionHeading
              eyebrow="INFORMATION FOR YOUR JOURNEY"
              title="Understand your care. Feel more prepared."
            />
            <Link href="/patient-resources" className="text-link">
              All patient resources <ArrowUpRight size={17} />
            </Link>
          </div>
          <ResourceCards limit={3} />
        </div>
      </section>
      <section className="section">
        <div className="container faq-home">
          <div>
            <SectionHeading
              eyebrow="YOUR QUESTIONS, ANSWERED"
              title="Clarity before your next step."
              description="A few answers to help you begin. Your consultation is the place for advice specific to you."
            />
            <Link href="/faq" className="text-link">
              Explore all FAQs <ArrowRight size={16} />
            </Link>
          </div>
          <FAQList limit={6} />
        </div>
      </section>
      <ConsultationCTA />
    </>
  );
}
