"use client";
import { useState } from "react";
import Link from "next/link";
import { ArrowUpRight, Search, X } from "lucide-react";
import { procedures, procedurePath } from "@/data/procedures";
import { specialties, serviceBySlug } from "@/data/services";
export default function Directory({
  initialSearch = "",
  category,
}: {
  initialSearch?: string;
  category?: string;
}) {
  const [query, setQuery] = useState(initialSearch),
    [specialty, setSpecialty] = useState(category || ""),
    [kind, setKind] = useState("all");
  const found = procedures.filter((p) => {
    const inCategory =
      !specialty ||
      p.category === specialty ||
      (specialty === "pediatric-plastic-surgery" &&
        p.slug === "congenital-hand-differences");
    const text =
      `${p.title} ${p.summary} ${serviceBySlug(p.category)?.title} ${p.searchAliases.join(" ")}`.toLowerCase();
    return (
      inCategory &&
      (kind === "all" || p.kind === kind) &&
      query
        .toLowerCase()
        .trim()
        .split(/\s+/)
        .every((t) => text.includes(t))
    );
  });
  const groups = [
    {
      confirmed: true,
      title: "Listed clinical services",
      description:
        "Procedures in the supplied service catalog. Suitability and availability require individual consultation.",
    },
    {
      confirmed: false,
      title: "Additional reconstructive education",
      description:
        "Educational information only. These procedures are not confirmed as services offered by Dr. Siddhartha.",
    },
  ];
  return (
    <div className="directory">
      <div className="filter-panel">
        <div className="search-control">
          <label htmlFor="procedure-search">Find a procedure</label>
          <div className="search-field">
            <Search size={20} />
            <input
              id="procedure-search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search procedures, symptoms or everyday terms"
            />
            {query && (
              <button
                aria-label="Clear search"
                className="icon-button"
                onClick={() => setQuery("")}
              >
                <X size={17} />
              </button>
            )}
          </div>
        </div>
        <div>
          <label htmlFor="specialty-filter">Specialty</label>
          <select
            id="specialty-filter"
            value={specialty}
            onChange={(e) => setSpecialty(e.target.value)}
          >
            <option value="">All nine specialties</option>
            {specialties.map((s) => (
              <option key={s.slug} value={s.slug}>
                {s.title}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label htmlFor="type-filter">Type of care</label>
          <select
            id="type-filter"
            value={kind}
            onChange={(e) => setKind(e.target.value)}
          >
            <option value="all">All types</option>
            <option value="reconstructive">Reconstructive</option>
            <option value="aesthetic">Aesthetic</option>
          </select>
        </div>
      </div>
      <p role="status" className="results-count">
        {found.length} procedures found
      </p>
      {found.length === 0 && (
        <div className="empty-state">
          <h2>No matching procedures</h2>
          <p>Try a broader term or reset your filters.</p>
          <button
            className="button"
            onClick={() => {
              setQuery("");
              setSpecialty("");
              setKind("all");
            }}
          >
            Reset filters
          </button>
        </div>
      )}
      {groups.map((g) => {
        const items = found.filter((p) => p.confirmedService === g.confirmed);
        return (
          items.length > 0 && (
            <section key={g.title} className="procedure-group">
              <div className="group-heading">
                <h2>{g.title}</h2>
                <p>{g.description}</p>
              </div>
              <div className="procedure-grid">
                {items.map((p) => (
                  <Link
                    href={procedurePath(p)}
                    className="procedure-card"
                    key={p.id}
                  >
                    <span className="eyebrow">
                      {serviceBySlug(p.category)?.title}
                    </span>
                    <h3>
                      {p.title}
                      <ArrowUpRight size={18} />
                    </h3>
                    <p>{p.summary}</p>
                    {!p.confirmedService && (
                      <span className="status-badge">
                        Educational · service unconfirmed
                      </span>
                    )}
                  </Link>
                ))}
              </div>
            </section>
          )
        );
      })}
    </div>
  );
}
