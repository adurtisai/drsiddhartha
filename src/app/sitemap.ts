import type { MetadataRoute } from "next";
import { site } from "@/config/site";
import { specialties } from "@/data/services";
import { procedures, procedurePath } from "@/data/procedures";
import { resources } from "@/data/resources";
export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [
    "",
    "/about",
    "/department",
    "/services",
    "/patient-resources",
    "/faq",
    "/contact",
    "/appointment",
    "/privacy-policy",
    "/medical-disclaimer",
    "/terms",
    ...specialties.map((s) => `/services/${s.slug}`),
    ...procedures.map(procedurePath),
    ...resources.map((r) => `/patient-resources/${r.slug}`),
  ];
  return paths.map((path) => ({
    url: site.url + path,
    changeFrequency: "monthly",
    priority: path === "" ? 1 : 0.6,
  }));
}
