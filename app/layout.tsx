import type { Metadata, Viewport } from "next";
import { SiteShell } from "@/components/layout/SiteShell";
import { absoluteUrl, siteConfig } from "@/lib/site-config";
import "./globals.css";
import "./store.css";
import "./catalog.css";
import "./interactions.css";
import "./cart.css";

export const metadata: Metadata = {
  metadataBase: siteConfig.siteUrl ? new URL(siteConfig.siteUrl) : undefined,
  title: {
    default: "Distribuidora de Produtos Odontológicos | Adapta Prime",
    template: "%s | Adapta Prime",
  },
  description: siteConfig.description,
  applicationName: "Adapta Prime",
  authors: [{ name: siteConfig.name }],
  creator: siteConfig.name,
  publisher: siteConfig.name,
  category: "Odontologia",
  referrer: "origin-when-cross-origin",
  formatDetection: {
    address: false,
    email: false,
    telephone: false,
  },
  alternates: siteConfig.siteUrl ? { canonical: siteConfig.siteUrl } : undefined,
  icons: {
    // Google Search only shows square favicons sized in multiples of 48px.
    icon: [
      { url: "/favicon.ico", sizes: "48x48" },
      { url: "/icon-192.png", type: "image/png", sizes: "192x192" },
      { url: "/icon-512.png", type: "image/png", sizes: "512x512" },
    ],
    shortcut: "/favicon.ico",
    apple: [{ url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" }],
  },
  openGraph: {
    title: "Adapta Prime | Precisão para a rotina clínica",
    description: siteConfig.description,
    locale: siteConfig.locale,
    type: "website",
    siteName: "Adapta Prime",
    url: siteConfig.siteUrl || undefined,
    images: siteConfig.siteUrl
      ? [{ url: absoluteUrl(siteConfig.ogImage), width: 1729, height: 910, alt: "Adapta Prime — Precisão para a rotina clínica" }]
      : undefined,
  },
  twitter: {
    card: "summary_large_image",
    title: "Adapta Prime | Precisão para a rotina clínica",
    description: siteConfig.description,
    images: siteConfig.siteUrl ? [absoluteUrl(siteConfig.ogImage)] : undefined,
  },
  robots: {
    index: siteConfig.indexable,
    follow: siteConfig.indexable,
    googleBot: {
      index: siteConfig.indexable,
      follow: siteConfig.indexable,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  verification: siteConfig.googleSiteVerification
    ? { google: siteConfig.googleSiteVerification }
    : undefined,
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#ffffff",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="pt-BR" data-scroll-behavior="smooth">
      <head>
        <link rel="preload" href="/fonts/manrope-latin-wght-normal.woff2" as="font" type="font/woff2" crossOrigin="anonymous" />
      </head>
      <body>
        <SiteShell>{children}</SiteShell>
      </body>
    </html>
  );
}
