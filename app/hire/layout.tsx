// filepath: app/hire/layout.tsx
import type { Metadata } from "next";

const SITE_URL = "https://byaugustus.vercel.app";

export const metadata: Metadata = {
  title: "Hire Web Studio — INR Bundles & Custom Web Builds",
  description:
    "Commission bespoke, high-speed Next.js websites and full-stack web apps built by Hiten Balara (Augustus). Transparent INR packages starting at ₹4,999 or custom scoped quotes.",
  alternates: {
    canonical: "/hire",
  },
  openGraph: {
    title: "Hire Hiten Balara (Augustus) — Web Studio & INR Bundles",
    description:
      "Bespoke websites engineered with soul & speed — zero AI-template sludge. Launchpad (₹4,999), Craft Engine (₹12,999), Full-Stack Lab (₹24,999), or Custom Build.",
    url: `${SITE_URL}/hire`,
    type: "website",
  },
};

const serviceJsonLd = {
  "@context": "https://schema.org",
  "@type": "Service",
  name: "Augustus Web Architecture & Development Studio",
  provider: {
    "@id": `${SITE_URL}/#hiten-balara`,
  },
  areaServed: ["IN", "Worldwide"],
  url: `${SITE_URL}/hire`,
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "Web Development Bundles (INR)",
    itemListElement: [
      {
        "@type": "Offer",
        name: "Launchpad — Starter 1-Page Flagship",
        price: "4999",
        priceCurrency: "INR",
      },
      {
        "@type": "Offer",
        name: "Craft Engine — Multi-Page Brand World",
        price: "12999",
        priceCurrency: "INR",
      },
      {
        "@type": "Offer",
        name: "Full-Stack Lab — Product & SaaS Web App",
        price: "24999",
        priceCurrency: "INR",
      },
    ],
  },
};

export default function HireLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceJsonLd) }}
      />
      {children}
    </>
  );
}