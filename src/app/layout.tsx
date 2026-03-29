import type { Metadata } from "next";
import type { ReactNode } from "react";
import "@/app/globals.css";
import { ScrollProgress } from "@/components/interactive/scroll-progress";

const siteName = "Udoch | AI Systems Builder";
const siteDescription =
  "AI systems builder and product strategist helping companies integrate intelligent workflows, automation, and scalable operating systems.";
const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://example.com";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: siteName,
    template: "%s | Udoch",
  },
  description: siteDescription,
  keywords: [
    "AI Systems Builder",
    "Product Strategist",
    "Automation Architect",
    "Mechatronics Engineer",
    "Process Optimization",
  ],
  openGraph: {
    type: "website",
    locale: "en_US",
    url: siteUrl,
    title: siteName,
    description: siteDescription,
    siteName,
    images: ["/images/hero-photo.jpg"],
  },
  twitter: {
    card: "summary_large_image",
    title: siteName,
    description: siteDescription,
    images: ["/images/hero-photo.jpg"],
  },
  authors: [{ name: "Udoch" }],
  alternates: {
    canonical: "/",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <ScrollProgress />
        {children}
      </body>
    </html>
  );
}
