import type { Metadata } from "next";
import { PORTFOLIO_DATA } from "@/data/portfolio";
import "./globals.css";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL;

export const metadata: Metadata = {
  ...(siteUrl ? { metadataBase: new URL(siteUrl) } : {}),
  title: "NITHIN.DEV — Rangala Nithin | Software Engineer & Full Stack Developer",
  description:
    "Interactive engineering portfolio of Rangala Nithin — Aspiring Software Engineer and Full Stack Developer building across web development, computer vision, and IoT systems.",
  keywords: [
    "Rangala Nithin",
    "NITHIN.DEV",
    "Software Engineer",
    "Full Stack Developer",
    "React.js",
    "Next.js",
    "Node.js",
    "Python",
    "Computer Vision",
    "ESP32",
    "IoT",
  ],
  authors: [{ name: PORTFOLIO_DATA.name }],
  openGraph: {
    type: "website",
    title: "NITHIN.DEV — Rangala Nithin | Interactive Engineering Universe",
    description:
      "Explore Rangala Nithin's software engineering, full-stack web, computer vision, and IoT systems portfolio.",
    siteName: PORTFOLIO_DATA.brand,
  },
  twitter: {
    card: "summary_large_image",
    title: "NITHIN.DEV — Rangala Nithin",
    description:
      "Aspiring Software Engineer | Full Stack Developer | IoT & Computer Vision",
  },
};

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Rangala Nithin",
  alternateName: "NITHIN.DEV",
  jobTitle: "Aspiring Software Engineer & Full Stack Developer",
  alumniOf: {
    "@type": "CollegeOrUniversity",
    name: PORTFOLIO_DATA.education.institution,
  },
  address: {
    "@type": "PostalAddress",
    addressLocality: "Chennai",
    addressCountry: "IN",
  },
  sameAs: [PORTFOLIO_DATA.links.github, PORTFOLIO_DATA.links.linkedin],
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" data-font="professional" data-text-size="100" className="h-full antialiased">
      <body className="min-h-full bg-[#050608] text-[#F5F5F5] flex flex-col">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:rounded-md focus:bg-[#0D1015] focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-[#00D9FF] focus:ring-1 focus:ring-[#00D9FF]"
        >
          Skip to main content
        </a>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
        />
        {children}
      </body>
    </html>
  );
}
