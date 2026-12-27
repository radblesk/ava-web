/*
 * layout.tsx
 * ava-dev
 *
 * Next.js
 *
 * Created by Radoslav Bley
 * Copyright © 2026 Radoslav Bley. All Rights Reserved.
 */

import type { Metadata, Viewport } from "next";
import { Reddit_Mono, Reddit_Sans } from "next/font/google";
import "@/app/globals.css";
import { hasLocale, NextIntlClientProvider } from "next-intl";
import { routing } from "@/i18n/routing";
import { notFound } from "next/navigation";
import { getTranslations } from "next-intl/server";
import { Analytics } from "@vercel/analytics/next";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { siteUrl } from "@/lib/alternates";
import { socialMetadata } from "@/lib/socialMetadata";
import type { LocaleLayoutProps } from "@/types/pages";

// Fonts
const avaSans = Reddit_Sans({
  variable: "--font-ava-sans",
  subsets: ["latin"],
});

const avaMono = Reddit_Mono({
  variable: "--font-ava-mono",
  subsets: ["latin"],
});

// MARK: - Viewport
export function generateViewport(): Viewport {
  return {
    themeColor: [
      { media: "(prefers-color-scheme: light)", color: "#f4f4f5" },
      { media: "(prefers-color-scheme: dark)", color: "#09090b" },
    ],
    colorScheme: "dark light",
    width: "device-width",
    initialScale: 1,
    maximumScale: 5,
    viewportFit: "cover",
    userScalable: true,
  };
}

// MARK: - Metadata
export async function generateMetadata({
  params,
}: LocaleLayoutProps): Promise<Metadata> {
  // Detect locale from params and get translations for metadata
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "metadata" });

  return {
    // Base
    metadataBase: new URL(siteUrl),
    title: {
      template: "%s | Ava",
      default: t("title"),
    },
    description: t("description"),
    generator: "Next.js",
    applicationName: "Ava for Reddit",
    referrer: "origin-when-cross-origin",
    keywords: t("keywords").split(","),
    authors: [{ name: "Radoslav Bley", url: "https://www.radobley.sk/" }],
    creator: "Radoslav Bley",
    publisher: "Vercel",
    category: "Mobile Application",

    // Format Detection
    formatDetection: {
      email: false,
      address: false,
      telephone: false,
    },

    // Open Graph and Twitter
    ...socialMetadata({
      locale,
      title: t("title"),
      description: t("description"),
      siteName: t("title"),
    }),

    // Robots
    robots: {
      index: true,
      follow: true,
      nocache: false,
      googleBot: {
        index: true,
        follow: true,
        noimageindex: false,
        "max-video-preview": -1,
        "max-image-preview": "large",
        "max-snippet": -1,
      },
    },

    // Verification
    verification: {
      google: "wIK4PvfexVT4RQYWAmGDmiZ0BfA64GwiCdzilOvqgaA",
      other: {
        me: [
          "mailto:support@radobley.com",
          "mailto:feedback@radobley.com",
          "https://www.radobley.com",
          "https://www.radobley.sk",
        ],
      },
    },
  };
}

export default async function LocaleLayout({
  children,
  params,
}: LocaleLayoutProps) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "metadata" });
  if (!hasLocale(routing.locales, locale)) {
    notFound();
  }

  // Structured Data
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "MobileApplication",
    name: "Ava for Reddit",
    operatingSystem: "iOS",
    applicationCategory: "SocialNetworkingApplication",
    description: t("description"),
    image: "https://ava.radobley.com/icon.png",
    url: `https://ava.radobley.com/${locale}`,
    offers: {
      "@type": "Offer",
      price: "0",
      priceCurrency: "USD",
    },
    author: {
      "@type": "Person",
      name: "Radoslav Bley",
    },
    sameAs: ["https://www.reddit.com/r/AvaApp"],
  };

  return (
    // data-scroll-behavior turns smooth scrolling off while changing pages,
    // otherwise Link opens pages scrolled down by the height of the navbar
    <html lang={locale} className="scroll-smooth" data-scroll-behavior="smooth">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
        />
      </head>
      <body
        className={`${avaSans.variable} ${avaMono.variable} font-sans antialiased select-none`}
      >
        <NextIntlClientProvider>
          <Navbar />
          {children}
          {/* Divider */}
          <div className="bg-foreground my-16 h-px w-full mask-x-from-0"></div>
          <Footer />
        </NextIntlClientProvider>
        <Analytics />
      </body>
    </html>
  );
}
