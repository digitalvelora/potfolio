import type { Metadata } from "next";
import { Inter, Outfit } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const outfit = Outfit({
  variable: "--font-outfit",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Velora | We Build Digital Experiences That Accelerate Growth",
  description:
    "Velora transforms businesses through premium digital experiences. Explore our portfolio of client transformations — from e-commerce to SaaS, healthcare to fintech.",
  keywords: [
    "digital agency",
    "web development",
    "3D portfolio",
    "digital transformation",
    "growth engineering",
    "premium websites",
    "React",
    "Next.js",
  ],
  authors: [{ name: "Velora" }],
  openGraph: {
    title: "Velora | We Build Digital Experiences That Accelerate Growth",
    description:
      "Explore our galaxy of successful client transformations. Each project represents a world of growth.",
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "Velora | We Build Digital Experiences That Accelerate Growth",
    description:
      "Explore our galaxy of successful client transformations.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${outfit.variable} h-full antialiased`}
    >
      <body className="min-h-full bg-space-black text-star-white">
        {children}
      </body>
    </html>
  );
}
