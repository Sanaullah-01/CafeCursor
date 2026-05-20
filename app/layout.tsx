import type { Metadata, Viewport } from "next";
import { Analytics } from "@vercel/analytics/react";
import { Inter } from "next/font/google";

import { SkipLink } from "@/components/layout/skip-link";
import { Providers } from "@/components/providers";
import { GoogleAnalytics } from "@/components/seo/google-analytics";
import { WebsiteJsonLd } from "@/components/seo/website-json-ld";
import { getSiteUrl } from "@/lib/site-url";

import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

const siteUrl = getSiteUrl();

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#0a0a0a",
};

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Blog Platform",
    template: "%s | Blog Platform",
  },
  description:
    "A modern full-stack blog — Next.js, PostgreSQL, Auth.js, and Cloudinary.",
  applicationName: "Blog Platform",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: siteUrl,
    siteName: "Blog Platform",
    title: "Blog Platform",
    description:
      "A modern full-stack blog — Next.js, PostgreSQL, Auth.js, and Cloudinary.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Blog Platform",
    description:
      "A modern full-stack blog — Next.js, PostgreSQL, Auth.js, and Cloudinary.",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body className={`${inter.variable} font-sans`}>
        <SkipLink />
        <WebsiteJsonLd />
        <Providers>{children}</Providers>
        <GoogleAnalytics />
        <Analytics />
      </body>
    </html>
  );
}
