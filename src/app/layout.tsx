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
  title: "Digital Velora",
  icons: {
    icon: "/logo.svg",
    shortcut: "/logo.svg",
    apple: "/logo.svg",
  },
  description:
    "Digital Velora builds modern websites, AI-powered applications, SaaS platforms, and automation solutions that help businesses grow faster. Explore our portfolio of innovative digital products.",

  keywords: [
    "Digital Velora",
    "AI Agency",
    "Web Development",
    "Full Stack Development",
    "React",
    "Next.js",
    "Supabase",
    "Node.js",
    "Automation",
    "UI UX Design",
    "Portfolio",
    "Software Development",
    "Digital Agency",
    "Modern Websites",
    "Startup Website",
    "SaaS Development"
  ],

  authors: [
    {
      name: "Digital Velora",
    },
  ],

  creator: "Digital Velora",
  publisher: "Digital Velora",

  openGraph: {
    title: "Digital Velora",
    description:
      "We craft premium websites, AI-powered applications, and automation solutions for startups and businesses. Discover our portfolio of high-performance digital products.",
    url: "https://digitalvelora.in",
    siteName: "Digital Velora",
    locale: "en_US",
    type: "website",
  },

  twitter: {
    card: "summary_large_image",
    title: "Digital Velora",
    description:
      "Premium Web Development, AI Solutions & Automation built for modern businesses.",
  },

  robots: {
    index: true,
    follow: true,
  },

  metadataBase: new URL("https://digitalvelora.in"),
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
