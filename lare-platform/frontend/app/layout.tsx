import type { Metadata, Viewport } from "next";
import "./globals.css";
import { fontVariables } from "@/lib/fonts";
import { parent, site } from "@/content/site";
import { GROUP_TITLE, GROUP_DESCRIPTION, siteGraph } from "@/lib/schema";
import { OG } from "@/lib/metadata";
import { JsonLd } from "@/components/seo/JsonLd";
import { IS_PRODUCTION_SITE } from "@/lib/env";
import { Providers } from "./providers";
import { Navbar } from "@/components/layout/Navbar";
import { navigation } from "@/content/navigation";
import { Footer } from "@/components/layout/Footer";
import { AssistantPanel } from "@/components/layout/AssistantPanel";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: GROUP_TITLE,
    // Parent and group pages. /cloud-solutions has its own template, and the
    // product pages set absolute titles (see lib/metadata.ts).
    template: `%s | ${parent.name}`,
  },
  description: GROUP_DESCRIPTION,
  keywords: [
    "Lare Consulting and Technologies",
    "software development",
    "applied AI",
    "cloud",
    "LARE Cloud Solutions",
    "industry academia",
    "campus training",
    "placement readiness",
    "LARE LMS",
    "LARE Drive",
    "campus hiring",
    "assessment platform",
    "skill development India",
  ],
  authors: [{ name: parent.name }],
  creator: parent.name,
  publisher: parent.name,
  alternates: { canonical: "/" },
  // The tab icon comes from app/icon.png and app/apple-icon.png, which Next
  // discovers by filename and turns into <link rel="icon"> automatically — the
  // mark-only artwork, set on a light plate so the navy stays legible against a
  // dark browser chrome.
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: site.url,
    siteName: parent.name,
    title: GROUP_TITLE,
    description: GROUP_DESCRIPTION,
    images: [
      {
        url: "/og-image-group.png",
        width: 1200,
        height: 630,
        alt: OG.parent.alt,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: GROUP_TITLE,
    description: GROUP_DESCRIPTION,
    images: [{ url: OG.parent.url, alt: OG.parent.alt }],
  },
  // Indexable only in a production build (see lib/env.ts).
  robots: IS_PRODUCTION_SITE
    ? {
        index: true,
        follow: true,
        googleBot: { index: true, follow: true, "max-image-preview": "large" },
      }
    : { index: false, follow: false },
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

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-IN" className={fontVariables} suppressHydrationWarning>
      <body>
        {/* Site-wide graph: both companies and the WebSite (lib/schema.ts). */}
        <JsonLd data={siteGraph} />
        <Providers>
          <Navbar navigation={navigation} />
          <main id="main">{children}</main>
          <Footer />
          <AssistantPanel />
        </Providers>
      </body>
    </html>
  );
}
