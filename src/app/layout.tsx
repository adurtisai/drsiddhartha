import type { Metadata } from "next";
import "@fontsource/inter/400.css";
import "@fontsource/inter/500.css";
import "@fontsource/inter/600.css";
import "@fontsource/inter/700.css";
import "@fontsource/lora/400.css";
import "@fontsource/lora/400-italic.css";
import "./globals.css";
import Header from "@/components/header";
import { Footer } from "@/components/ui";
import { site } from "@/config/site";
export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: `${site.name} | Reconstructive Surgeon in Visakhapatnam`,
    template: `%s | Dr. Siddhartha`,
  },
  description:
    "Plastic, reconstructive and microvascular surgery in Visakhapatnam. Explore specialist care, the doctor’s profile and patient education.",
  robots: { index: site.approved, follow: site.approved },
  openGraph: {
    siteName: site.name,
    locale: "en_IN",
    type: "website",
    images: ["/opengraph-image"],
  },
  twitter: { card: "summary_large_image" },
};
export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": `${site.url}/#website`,
        url: site.url,
        name: site.name,
        inLanguage: "en-IN",
      },
      {
        "@type": "Person",
        "@id": `${site.url}/#doctor`,
        name: site.name,
        jobTitle: site.designation,
        image: `${site.url}/images/doctor/dr-siddhartha.webp`,
        url: `${site.url}/about`,
        knowsAbout: [
          "Plastic surgery",
          "Reconstructive surgery",
          "Microvascular surgery",
        ],
      },
    ],
  };
  return (
    <html lang="en-IN">
      <body>
        <a className="skip-link" href="#main">
          Skip to main content
        </a>
        <Header />
        <main id="main">{children}</main>
        <Footer />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(schema).replace(/</g, "\\u003c"),
          }}
        />
      </body>
    </html>
  );
}
