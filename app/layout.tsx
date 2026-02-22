import type { Metadata } from "next";
import { Geist } from "next/font/google";
import { ThemeProvider } from "next-themes";
import "./globals.css";

const defaultUrl =
  process.env.NODE_ENV === "development"
    ? "http://localhost:3000"
    : "https://djsconsulting.app";


export const metadata: Metadata = {
  metadataBase: new URL(defaultUrl),

  // ----- Core -----
  title: {
    default: "DCG | DJSCE Consulting Group",
    template: "%s | DCG",
  },
  description:
    "DCG (DJSCE Consulting Group) is the official student-led consulting committee of Dwarkadas J. Sanghvi College of Engineering. We turn academic knowledge into actionable solutions through structured thinking, data-backed strategies, and real-world execution — across strategy, operations, finance, marketing, and technology.",
  keywords: [
    "DCG",
    "DJSCE Consulting Group",
    "DJ Sanghvi consulting",
    "student consulting committee",
    "case studies",
    "strategy",
    "operations",
    "finance",
    "marketing",
    "technology",
    "DJSCE",
  ],
  authors: [{ name: "DJSCE Consulting Group", url: defaultUrl }],
  creator: "DJSCE Consulting Group",

  // ----- Canonical -----
  alternates: {
    canonical: defaultUrl,
  },

  // ----- Icons -----
  icons: {
    icon: [
      { url: "/images/logo.jpg" },
      { url: "/images/logo.jpg", sizes: "32x32", type: "image/jpeg" },
    ],
    apple: { url: "/images/logo.jpg" },
  },

  // ----- Verification -----
  verification: {
    google: "your-google-verification-code", // Replace with code from Google Search Console
  },

  // ----- Robots -----
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-snippet": -1,
      "max-image-preview": "large",
      "max-video-preview": -1,
    },
  },

  // ----- Open Graph -----
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: defaultUrl,
    siteName: "DJSCE Consulting Group",
    title: "DCG | DJSCE",
    description:
      "DCG (DJSCE Consulting Group) is the official student-led consulting committee of Dwarkadas J. Sanghvi College of Engineering. From live consulting projects to industry collaborations — we build skills, spark innovation, and shape future leaders.",
    images: [
      {
        url: `${defaultUrl}/images/logo.jpg`,
        width: 1200,
        height: 630,
        alt: "DCG | DJSCE Consulting Group",
      },
    ],
  },

  // ----- Twitter / X -----
  twitter: {
    card: "summary_large_image",
    title: "DCG | DJSCE Consulting Group",
    description:
      "DCG (DJSCE Consulting Group) is the official student-led consulting committee of Dwarkadas J. Sanghvi College of Engineering. From live consulting projects to industry collaborations — we build skills, spark innovation, and shape future leaders.",
    images: [`${defaultUrl}/images/logo.jpg`],
    creator: "@DjsGroup53299",
  },
};

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  display: "swap",
});

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${geistSans.className} ${geistSans.variable} antialiased`}>
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}