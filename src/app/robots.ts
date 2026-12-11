import type { MetadataRoute } from "next";
import { site } from "@/config/site";
export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      ...(site.approved ? { allow: "/" } : { disallow: "/" }),
    },
    sitemap: `${site.url}/sitemap.xml`,
  };
}
