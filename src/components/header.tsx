"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useRef, useState } from "react";
import {
  ArrowUpRight,
  ChevronDown,
  Menu,
  X,
  Search,
  MapPin,
  Phone,
  Mail,
} from "lucide-react";
import { site } from "@/config/site";
import { specialties } from "@/data/services";
const links = [
  ["/", "Home"],
  ["/about", "About Doctor"],
  ["/department", "Department"],
  ["/patient-resources", "Patient Resources"],
  ["/faq", "FAQs"],
  ["/contact", "Contact"],
];
export default function Header() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const dialog = useRef<HTMLDialogElement>(null);
  return (
    <>
      <div className="topbar">
        <div className="container">
          <span>
            <MapPin size={13} />
            {site.location}
          </span>
          <div>
            <a href={site.phoneHref}>
              <Phone size={13} />
              {site.phone}
            </a>
            <a href={`mailto:${site.email}`}>
              <Mail size={13} />
              {site.email}
            </a>
          </div>
        </div>
      </div>
      <header className="site-header">
        <div className="container header-inner">
          <Link
            href="/"
            className="brand"
            aria-label={`${site.name} — home`}
            onClick={() => setOpen(false)}
          >
            <span className="monogram" aria-hidden="true">
              DS<span>+</span>
            </span>
            <span>
              <strong>
                Dr. Siddhartha <span>Talabhaktula</span>
              </strong>
              <small>PLASTIC & RECONSTRUCTIVE SURGEON</small>
            </span>
          </Link>
          <nav className="desktop-nav" aria-label="Main navigation">
            {links.slice(0, 3).map(([href, title]) => (
              <Link
                key={href}
                href={href}
                aria-current={pathname === href ? "page" : undefined}
              >
                {title}
              </Link>
            ))}
            <details className="mega">
              <summary>
                Surgical Services <ChevronDown size={12} />
              </summary>
              <div className="mega-panel">
                <p className="eyebrow">SPECIALIST SURGICAL CARE</p>
                <div className="mega-grid">
                  {specialties.map((s) => (
                    <Link
                      href={`/services/${s.slug}`}
                      key={s.slug}
                      onClick={(e) =>
                        e.currentTarget
                          .closest("details")
                          ?.removeAttribute("open")
                      }
                    >
                      {s.title}
                      <ArrowUpRight size={15} />
                    </Link>
                  ))}
                </div>
                <Link
                  className="text-link"
                  href="/services"
                  onClick={(e) =>
                    e.currentTarget.closest("details")?.removeAttribute("open")
                  }
                >
                  Search all procedures <Search size={15} />
                </Link>
              </div>
            </details>
            {links.slice(3).map(([href, title]) => (
              <Link
                key={href}
                href={href}
                aria-current={pathname === href ? "page" : undefined}
              >
                {title}
              </Link>
            ))}
          </nav>
          <div className="header-actions">
            <button
              className="icon-button"
              aria-label="Search procedures"
              onClick={() => dialog.current?.showModal()}
            >
              <Search size={19} />
            </button>
            <Link href="/appointment" className="button small desktop-book">
              Book Consultation <ArrowUpRight size={15} />
            </Link>
            <button
              className="icon-button menu-button"
              aria-expanded={open}
              aria-controls="mobile-navigation"
              aria-label={open ? "Close menu" : "Open menu"}
              onClick={() => setOpen(!open)}
            >
              {open ? <X /> : <Menu />}
            </button>
          </div>
        </div>
        {open && (
          <nav
            id="mobile-navigation"
            className="mobile-nav"
            aria-label="Mobile navigation"
          >
            {links.slice(0, 3).map(([href, title]) => (
              <Link href={href} key={href} onClick={() => setOpen(false)}>
                {title}
              </Link>
            ))}
            <details>
              <summary>Surgical Services</summary>
              <Link href="/services" onClick={() => setOpen(false)}>
                All services & procedure search
              </Link>
              {specialties.map((s) => (
                <Link
                  key={s.slug}
                  href={`/services/${s.slug}`}
                  onClick={() => setOpen(false)}
                >
                  {s.title}
                </Link>
              ))}
            </details>
            {links.slice(3).map(([href, title]) => (
              <Link href={href} key={href} onClick={() => setOpen(false)}>
                {title}
              </Link>
            ))}
            <Link
              href="/appointment"
              className="button"
              onClick={() => setOpen(false)}
            >
              Book Consultation
            </Link>
          </nav>
        )}
      </header>
      <dialog
        ref={dialog}
        className="search-dialog"
        aria-labelledby="search-heading"
      >
        <div className="dialog-heading">
          <h2 id="search-heading">Find a procedure</h2>
          <button
            className="icon-button"
            aria-label="Close search"
            onClick={() => dialog.current?.close()}
          >
            <X />
          </button>
        </div>
        <p>Search a specialty, treatment or everyday term.</p>
        <form
          action="/services"
          onSubmit={() => {
            dialog.current?.close();
            setOpen(false);
          }}
        >
          <label htmlFor="site-search">Procedure or specialty</label>
          <div className="search-field">
            <Search size={20} />
            <input
              autoFocus
              id="site-search"
              name="q"
              placeholder="Try hand surgery, burns or tummy tuck"
            />
            <button className="button small" type="submit">
              Search
            </button>
          </div>
        </form>
      </dialog>
    </>
  );
}
