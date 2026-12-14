import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { Analytics } from "@vercel/analytics/react";
import { VisitTracker } from "@/components/VisitTracker";
import { CustomCursor } from "@/components/CustomCursor";
import "./globals.css";

const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ??
  "https://atharva-mahajan-portfolio.vercel.app";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "Atharva Mahajan | Full-Time Freelance Developer",
  description:
    "Full-time freelance hardware and backend developer — real-time graphics, GPU compute and applied ML. Portfolio of Atharva Mahajan: projects, experience and contact.",
  keywords: [
    "Atharva Mahajan",
    "Freelance Developer",
    "Portfolio",
    "Graphics Programming",
    "Vulkan",
    "DirectX 12",
    "GPU Compute",
    "Backend Development",
    "Machine Learning",
    "C++",
    "Python",
  ],
  authors: [
    { name: "Atharva Mahajan", url: "https://github.com/mahajanatharva1042" },
  ],
  alternates: { canonical: "/" },
  robots: { index: true, follow: true },
  openGraph: {
    title: "Atharva Mahajan | Full-Time Freelance Developer",
    description:
      "Real-time graphics, GPU compute and applied ML — built end to end.",
    type: "website",
    locale: "en_US",
    siteName: "Atharva Mahajan Portfolio",
    url: "/",
  },
  twitter: {
    card: "summary_large_image",
    title: "Atharva Mahajan | Full-Time Freelance Developer",
    description:
      "Real-time graphics, GPU compute and applied ML — built end to end.",
  },
};

export const viewport: Viewport = {
  themeColor: "#0a0a0a",
  colorScheme: "dark",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <CustomCursor />
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:rounded-lg focus:bg-accent focus:px-4 focus:py-2 focus:text-xs focus:font-bold focus:text-ink focus:shadow-lg focus:outline-none"
        >
          Skip to main content
        </a>
        {children}
        <VisitTracker />
        <Analytics />
      </body>
    </html>
  );
}
