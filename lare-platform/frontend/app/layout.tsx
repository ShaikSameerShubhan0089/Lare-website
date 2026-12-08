import type { Metadata, Viewport } from "next";
import "./globals.css";
import { fontVariables } from "@/lib/fonts";
import { parent, site } from "@/content/site";
import { GROUP_TITLE, GROUP_DESCRIPTION, orgSchema } from "@/lib/schema";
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
    template: `%s | ${site.shortName}`,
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
        alt: parent.name,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: GROUP_TITLE,
    description: GROUP_DESCRIPTION,
    images: ["/og-image-group.png"],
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
        <script
          type="application/ld+json"
          // Static, build-time constant — no user input reaches this. Parent
          // Organization with LARE Cloud Solutions as its subOrganization.
          dangerouslySetInnerHTML={{ __html: JSON.stringify(orgSchema) }}
        />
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
