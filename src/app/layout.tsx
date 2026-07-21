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
  metadataBase: new URL("https://digitalvelora.in"),

  title: {
    default: "Digital Velora | AI, Web Development & Automation Agency",
    template: "%s | Digital Velora",
  },

  description:
    "Digital Velora is a modern AI and web development agency building premium websites, SaaS applications, automation solutions, and scalable digital products for startups and businesses.",

  applicationName: "Digital Velora",

  keywords: [
    "Digital Velora",
    "AI Agency",
    "Web Development",
    "Full Stack Development",
    "Next.js",
    "React",
    "Node.js",
    "Supabase",
    "PostgreSQL",
    "Automation",
    "SaaS Development",
    "Portfolio Website",
    "UI UX Design",
    "Software Development",
    "Startup Website",
    "Digital Agency",
    "Website Design",
    "Frontend Development",
    "Backend Development",
    "Cloud Applications",
    "Business Automation",
    "Modern Websites",
    "India Web Agency"
  ],

  authors: [
    {
      name: "Digital Velora",
      url: "https://digitalvelora.in",
    },
  ],

  creator: "Digital Velora",
  publisher: "Digital Velora",

  category: "Technology",

  alternates: {
    canonical: "https://digitalvelora.in",
  },

  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },

  icons: {
    icon: "/logo.svg",
    shortcut: "/logo.svg",
    apple: "/logo.svg",
  },

  openGraph: {
    title: "Digital Velora | AI, Web Development & Automation Agency",
    description:
      "We build premium websites, AI-powered applications, SaaS platforms, and automation solutions that help startups and businesses grow faster.",

    url: "https://digitalvelora.in",
    siteName: "Digital Velora",

    locale: "en_US",
    type: "website",

    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Digital Velora",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",

    title: "Digital Velora | AI, Web Development & Automation Agency",

    description:
      "Premium websites, AI applications, SaaS platforms, and automation solutions for modern businesses.",

    images: ["/og-image.png"],

    creator: "@digitalvelora",
  },

  verification: {
    google: "YOUR_GOOGLE_SITE_VERIFICATION_CODE",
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
