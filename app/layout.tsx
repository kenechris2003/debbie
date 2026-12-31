import type { Metadata } from "next";
import { DM_Serif_Display, Literata, Schibsted_Grotesk } from "next/font/google";
import SiteFooter from "./components/SiteFooter";
import SiteHeader from "./components/SiteHeader";
import "./globals.css";

const literata = Literata({
  variable: "--font-literata",
  subsets: ["latin"],
  axes: ["opsz"],
});

const schibsted = Schibsted_Grotesk({
  variable: "--font-schibsted",
  subsets: ["latin"],
});

/* Only the DI mark uses this one. */
const dmSerif = DM_Serif_Display({
  variable: "--font-dm-serif",
  subsets: ["latin"],
  weight: "400",
  preload: false,
});

const title = "Deborah Ifeoluwa, Brand & Content Marketing Strategist";
const description =
  "I move brands from random posting to structured, results-driven marketing. Over three years across the US, UK, India and Nigeria.";

export const metadata: Metadata = {
  // Set NEXT_PUBLIC_SITE_URL to the live address so shared links find the preview image.
  metadataBase: process.env.NEXT_PUBLIC_SITE_URL
    ? new URL(process.env.NEXT_PUBLIC_SITE_URL)
    : undefined,
  title: { default: title, template: "%s, by Deborah Ifeoluwa" },
  description,
  openGraph: { type: "website", siteName: "Deborah Ifeoluwa", locale: "en_GB" },
  twitter: { card: "summary_large_image" },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en-GB"
      data-scroll-behavior="smooth"
      className={`${literata.variable} ${schibsted.variable} ${dmSerif.variable}`}
    >
      <body>
        <a className="skip" href="#main">
          Skip to content
        </a>
        <SiteHeader />
        {children}
        <SiteFooter />
      </body>
    </html>
  );
}
