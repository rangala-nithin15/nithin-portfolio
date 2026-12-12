import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "NITHIN.DEV — Rangala Nithin | Interactive Engineering Universe",
  description:
    "Interactive 3D engineering portfolio of Rangala Nithin — Aspiring Software Engineer and Full Stack Developer building at the intersection of software, computer vision, and intelligent hardware.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="min-h-full bg-[#050608] text-[#F5F5F5] flex flex-col">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:rounded-md focus:bg-[#0D1015] focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-[#00D9FF] focus:ring-1 focus:ring-[#00D9FF]"
        >
          Skip to main content
        </a>
        {children}
      </body>
    </html>
  );
}
