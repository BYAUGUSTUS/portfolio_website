// filepath: app/layout.tsx
import type { Metadata } from "next";
import localFont from "next/font/local";
import { Inter, JetBrains_Mono, Caveat } from "next/font/google";
import "./globals.css";
import Footer from "@/components/Footer";
import { Analytics } from "@vercel/analytics/next";

const beauRivage = localFont({
  src: "../public/fonts/BeauRivage-Regular.ttf",
  variable: "--font-beau-rivage",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

const caveat = Caveat({
  subsets: ["latin"],
  weight: ["600", "700"],
  variable: "--font-caveat",
  display: "swap",
});

export const metadata: Metadata = {
  title: "AUGUSTUS | Hiten Balara",
  description: "Robotics R&D Engineer & Mechatronics Architect.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${inter.variable} ${jetbrainsMono.variable} ${beauRivage.variable} ${caveat.variable} min-h-screen manga-paper text-black font-sans antialiased flex flex-col justify-between`}
      >
        <main className="flex-1 w-full">{children}</main>
        <Footer />
        <Analytics />
      </body>
    </html>
  );
}