import type { Metadata } from "next";
import {
  Instrument_Serif,
  DM_Sans,
  Satisfy,
} from "next/font/google";
import "./globals.css";

const instrumentSerif = Instrument_Serif({
  variable: "--font-instrument-serif",
  subsets: ["latin"],
  weight: "400",
  display: "swap",
});

const dmSans = DM_Sans({
  variable: "--font-dm-sans",
  subsets: ["latin"],
  display: "swap",
});

const satisfy = Satisfy({
  variable: "--font-satisfy",
  subsets: ["latin"],
  weight: "400",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Cafe Mysa | Best Cafe in Ranchi",
  description:
    "Where every sip tells a story. Continental, Italian, Asian & Oriental cuisine alongside specialty coffees and handcrafted mocktails in the heart of Ranchi.",
  keywords: [
    "cafe ranchi",
    "best cafe ranchi",
    "cafe mysa",
    "restaurant ranchi",
    "coffee shop ranchi",
  ],
  openGraph: {
    title: "Cafe Mysa | Best Cafe in Ranchi",
    description:
      "Where every sip tells a story. The most aesthetic cafe experience in Ranchi.",
    type: "website",
    images: [
      {
        url: "/images/hero.webp",
        width: 1200,
        height: 630,
        alt: "Cafe Mysa — cozy restro-cafe interior in Ranchi",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Cafe Mysa | Best Cafe in Ranchi",
    description:
      "Where every sip tells a story. The most aesthetic cafe experience in Ranchi.",
    images: ["/images/hero.webp"],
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
      className={`${instrumentSerif.variable} ${dmSans.variable} ${satisfy.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <body className="min-h-full flex flex-col font-body">{children}</body>
    </html>
  );
}
