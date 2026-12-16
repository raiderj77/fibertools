import type { Metadata } from "next";
import localFonts from "@/data/local-fonts.json";
import "./fonts.css";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ServiceWorkerRegistration from "@/components/ServiceWorkerRegistration";
import InstallPrompt from "@/components/InstallPrompt";
import CookieConsent from "@/components/CookieConsent";
import UmamiAnalytics from "@/components/UmamiAnalytics";
import AffiliateClickTracker from "@/components/AffiliateClickTracker";
import SiteOnly from "@/components/SiteOnly";
import { OrganizationSchema } from "@/components/StructuredData";

export const metadata: Metadata = {
  metadataBase: new URL("https://fibertools.app"),
  title: {
    default: "30+ Free Knitting & Crochet Calculators | FiberTools",
    template: "%s | FiberTools",
  },
  description:
    "30+ free calculators for knitting, crochet, weaving, spinning & embroidery: yarn yardage, gauge, blanket sizes, needle conversions. No signup.",
  icons: {
    icon: "/favicon.svg",
  },
  keywords: [
    "yarn calculator",
    "knitting calculator",
    "crochet calculator",
    "needle size chart",
    "gauge calculator",
    "yarn weight chart",
    "stitch counter",
    "blanket size calculator",
    "weaving sett calculator",
    "spinning ratio calculator",
    "fiber arts tools",
    "free knitting tools",
    "crochet stitch counter",
  ],
  authors: [{ name: "FiberTools" }],
  creator: "FiberTools",
  publisher: "FiberTools",
  other: {
    "google-adsense-account": "ca-pub-7171402107622932",
    "msvalidate.01": "C4C9B6256BDEDED169E4DE01CA953390",
    "p:domain_verify": "84cfa650f01d6392f803f27508a23b12",
  },
  verification: {
    other: { verification: "b15c4e95f4f9a7a82746759bd924cffc" },
    google: "zHstgdeTG-ikPMO_fbH78ZIsky_3abLWtZlJf3_8gRc",
  },
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    siteName: "FiberTools",
    title: "30+ Free Knitting & Crochet Calculators | FiberTools",
    description:
      "30+ free calculators for knitting, crochet, weaving, spinning & embroidery: yarn yardage, gauge, blanket sizes, needle conversions. No signup.",
    url: "https://fibertools.app",
    images: [
      {
        url: "https://fibertools.app/og-image.png",
        width: 1200,
        height: 630,
        alt: "FiberTools, Free Calculators for Knitters, Crocheters & Weavers",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "30+ Free Knitting & Crochet Calculators | FiberTools",
    description: "Free yarn, gauge, blanket, and needle conversion calculators for fiber artists. No signup.",
    images: ["https://fibertools.app/og-image.png"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-snippet": -1,
      "max-image-preview": "large" as const,
      "max-video-preview": -1,
    },
  },
};

const websiteSchema = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": "https://fibertools.app/#website",
  url: "https://fibertools.app",
  name: "FiberTools",
  description: "Free online calculators and tools for knitting, crochet, weaving, spinning, and embroidery.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const adsenseEnabled = process.env.NEXT_PUBLIC_ADSENSE_ENABLED === "true";

  return (
    <html lang="en">
      <head>
        {localFonts.assets.filter((font) => font.preload).map((font) => (
          <link key={font.file} rel="preload" href={`/fonts/${font.file}`} as="font" type="font/woff2" crossOrigin="anonymous" />
        ))}
        <link rel="manifest" href="/manifest.json" />
        <meta name="theme-color" content="#6b8e6d" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteSchema) }}
        />
        <UmamiAnalytics />
        <OrganizationSchema />
      </head>
      <body className="font-sans antialiased min-h-screen flex flex-col">
        <a href="#main-content" className="sr-only focus:not-sr-only focus:absolute focus:z-[100] focus:top-2 focus:left-2 focus:px-4 focus:py-2 focus:bg-sage-600 focus:text-white focus:rounded-lg focus:text-sm focus:font-medium">
          Skip to main content
        </a>
        <SiteOnly>
          <Header />
        </SiteOnly>
        <main id="main-content" tabIndex={-1} className="flex-1 outline-none">
          {children}
        </main>
        <SiteOnly>
          <Footer />
          <ServiceWorkerRegistration />
          <InstallPrompt />
          <CookieConsent adsenseEnabled={adsenseEnabled} />
          <AffiliateClickTracker />
        </SiteOnly>
      </body>
    </html>
  );
}
