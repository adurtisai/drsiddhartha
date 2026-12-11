import type { Metadata } from "next";
import { site } from "@/config/site";
export function metadata(
  title: string,
  description: string,
  path = "",
): Metadata {
  return {
    title,
    description,
    alternates: { canonical: `${site.url}${path}` },
    openGraph: {
      title,
      description,
      url: `${site.url}${path}`,
      type: "website",
      images: [
        { url: "/opengraph-image", width: 1200, height: 630, alt: site.name },
      ],
    },
  };
}
