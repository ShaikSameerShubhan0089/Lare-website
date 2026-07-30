import type { Metadata, Viewport } from "next";
import "./globals.css";
import { fontVariables } from "@/lib/fonts";
import { site } from "@/content/site";
import { Providers } from "./providers";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { AssistantPanel } from "@/components/layout/AssistantPanel";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: `${site.name} — Industry × Academia`,
    template: `%s | ${site.shortName}`,
  },
  description: site.description,
  keywords: [
    "LARE Cloud Solutions",
    "industry academia",
    "campus training",
    "placement readiness",
    "LARE LMS",
    "LARE Drive",
    "campus hiring",
    "assessment platform",
    "MSME RAMP",
    "CITD Hyderabad",
    "skill development India",
  ],
  authors: [{ name: site.name }],
  creator: site.name,
  publisher: site.name,
  alternates: { canonical: "/" },
  // The tab icon comes from app/icon.png and app/apple-icon.png, which Next
  // discovers by filename and turns into <link rel="icon"> automatically — the
  // mark-only artwork, set on a light plate so the navy stays legible against a
  // dark browser chrome.
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: site.url,
    siteName: site.name,
    title: `${site.name} — Industry × Academia`,
    description: site.description,
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: `${site.name} — Industry × Academia`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${site.name} — Industry × Academia`,
    description: site.description,
    images: ["/og-image.png"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large" },
  },
  formatDetection: { telephone: false },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#FAF8F4" },
    { media: "(prefers-color-scheme: dark)", color: "#0B1420" },
  ],
};

/** Organization schema — helps search surface the right entity for "LARE". */
const orgSchema = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: site.name,
  alternateName: site.shortName,
  url: site.url,
  logo: `${site.url}/lare-logo.png`,
  image: `${site.url}/og-image.png`,
  email: site.email,
  description: site.description,
  foundingDate: String(site.founded),
  address: {
    "@type": "PostalAddress",
    addressLocality: site.address.line1,
    addressRegion: site.address.line2,
    addressCountry: site.address.country,
  },
  sameAs: [site.social.linkedin, site.social.x, site.social.youtube],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-IN" className={fontVariables} suppressHydrationWarning>
      <body>
        <script
          type="application/ld+json"
          // Static, build-time constant — no user input reaches this.
          dangerouslySetInnerHTML={{ __html: JSON.stringify(orgSchema) }}
        />
        <Providers>
          <Navbar />
          <main id="main">{children}</main>
          <Footer />
          <AssistantPanel />
        </Providers>
      </body>
    </html>
  );
}
