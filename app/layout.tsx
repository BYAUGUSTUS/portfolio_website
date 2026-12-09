// filepath: app/layout.tsx
import type { Metadata, Viewport } from "next";
import {
  Caveat,
  JetBrains_Mono,
  Playfair_Display,
  Plus_Jakarta_Sans,
  Beau_Rivage,
} from "next/font/google";
import Footer from "@/components/Footer";
import "./globals.css";

const sans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

const serif = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-serif",
  display: "swap",
});

const mono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  display: "swap",
});

const caveat = Caveat({
  subsets: ["latin"],
  variable: "--font-caveat",
  display: "swap",
});

const beauRivage = Beau_Rivage({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-beau-rivage",
  display: "swap",
});

const SITE_URL = "https://byaugustus.vercel.app";

export const viewport: Viewport = {
  themeColor: "#e7e1d3",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  verification: {
    google: "CplEQZsy2I2ENpP2s9iPlCx9aBTZiRalpB5U2XQYCsQ",
  },
  title: {
    default: "Hiten Balara | Augustus",
    template: "%s | Hiten Balara (Augustus)",
  },
  description:
    "Official portfolio of Hiten Balara (Augustus) — Jaipur-based Mechatronics Architect, Robotics R&D Engineer, and Founder of DevSora (AIC MUJ). Creator of RIO, SignifyAI, and high-craft web systems.",
  keywords: [
    "Hiten Balara",
    "Augustus",
    "Augustus H.",
    "By Augustus",
    "DevSora",
    "devsora.com",
    "Mechatronics Architect",
    "Robotics Engineer Jaipur",
    "Manipal University Jaipur",
    "AIC MUJ",
    "RIO Robotics Framework",
    "SignifyAI",
    "Physical AI",
    "Embedded Systems",
  ],
  authors: [{ name: "Hiten Balara", url: SITE_URL }],
  creator: "Hiten Balara (Augustus)",
  publisher: "DevSora",
  alternates: {
    canonical: "/",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  openGraph: {
    type: "profile",
    firstName: "Hiten",
    lastName: "Balara",
    username: "byaugustus",
    url: SITE_URL,
    siteName: "Hiten Balara — By Augustus",
    title: "Hiten Balara (Augustus) — Mechatronics Architect & DevSora Founder",
    description:
      "Mechatronics architect & founder of DevSora. Building machines, robotics firmware, physical AI, and bespoke web experiences.",
    locale: "en_IN",
    images: [
      {
        url: "/hb.png",
        width: 1200,
        height: 630,
        alt: "Hiten Balara (Augustus) — Mechatronics Architect & Founder of DevSora",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    site: "@byaugustus",
    creator: "@byaugustus",
    title: "Hiten Balara (Augustus) — Mechatronics Architect & DevSora Founder",
    description:
      "Mechatronics architect & founder of DevSora. Bridging bare-metal robotics, physical AI, and high-craft web engineering.",
    images: ["/hb.png"],
  },
  category: "technology",
};

const jsonLdGraph = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Person",
      "@id": `${SITE_URL}/#hiten-balara`,
      name: "Hiten Balara",
      givenName: "Hiten",
      familyName: "Balara",
      alternateName: ["Augustus", "Augustus H.", "By Augustus"],
      url: SITE_URL,
      image: `${SITE_URL}/hb.png`,
      jobTitle: "Founder & Mechatronics Architect",
      description:
        "Hiten Balara, professionally known as Augustus, is a Jaipur-based mechatronics architect, robotics R&D engineer, and founder of DevSora.",
      worksFor: {
        "@id": "https://devsora.com/#organization",
      },
      founder: {
        "@id": "https://devsora.com/#organization",
      },
      alumniOf: {
        "@type": "CollegeOrUniversity",
        name: "Manipal University Jaipur",
        sameAs: "https://jaipur.manipal.edu/",
      },
      address: {
        "@type": "PostalAddress",
        addressLocality: "Jaipur",
        addressRegion: "Rajasthan",
        addressCountry: "IN",
      },
      knowsAbout: [
        "Mechatronics",
        "Robotics Engineering",
        "Embedded Systems",
        "RTOS Firmware",
        "Physical AI",
        "Custom PCB Design",
        "Full-Stack Web Development",
        "Next.js",
      ],
      sameAs: [
        "https://devsora.com",
        "https://linkedin.com/in/byaugustus",
        "https://github.com/byaugustus",
        "https://x.com/byaugustus",
        "https://leetcode.com/u/by_augustus/",
        "https://www.crunchbase.com/person/hiten-balara",
      ],
    },
    {
      "@type": "Organization",
      "@id": "https://devsora.com/#organization",
      name: "DevSora",
      url: "https://devsora.com",
      founder: {
        "@id": `${SITE_URL}/#hiten-balara`,
      },
      description:
        "Deep-tech robotics, autonomous systems, and assistive AI research & development company founded by Hiten Balara (Augustus) at AIC MUJ, Jaipur.",
      location: {
        "@type": "Place",
        name: "Atal Incubation Centre – Manipal University Jaipur (AIC MUJ)",
        address: {
          "@type": "PostalAddress",
          addressLocality: "Jaipur",
          addressRegion: "Rajasthan",
          addressCountry: "IN",
        },
      },
      sameAs: [
        "https://www.linkedin.com/company/devsora/",
        "https://github.com/DevSoraGlobal",
        "https://www.youtube.com/@DevSoraGlobal",
        "https://x.com/DEVSORA_GLOBAL",
        "https://www.instagram.com/devsora_global/",
      ],
    },
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      url: SITE_URL,
      name: "Hiten Balara (Augustus) — Portfolio & Studio",
      description:
        "Official portfolio and web engineering studio of Hiten Balara (Augustus), founder of DevSora.",
      publisher: {
        "@id": `${SITE_URL}/#hiten-balara`,
      },
      inLanguage: "en-IN",
    },
    {
      "@type": "SoftwareApplication",
      name: "RIO Open-Source Robotics Framework",
      applicationCategory: "DeveloperApplication",
      operatingSystem: "Linux, RTOS",
      author: {
        "@id": `${SITE_URL}/#hiten-balara`,
      },
      publisher: {
        "@id": "https://devsora.com/#organization",
      },
      url: "https://devsora.com/projects/rio",
    },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${sans.variable} ${serif.variable} ${mono.variable} ${caveat.variable} ${beauRivage.variable}`}
    >
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLdGraph) }}
        />
      </head>
      <body className="antialiased selection:bg-[#DE9E48] selection:text-black">
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}