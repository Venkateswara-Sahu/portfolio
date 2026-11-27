import type { Metadata, Viewport } from "next";
import {
  Archivo,
  Cormorant_Garamond,
  IBM_Plex_Mono,
} from "next/font/google";

import { SmoothScroll } from "@/components/motion/SmoothScroll";
import { ColophonFooter } from "@/components/v4/ColophonFooter";
import { SiteHeader } from "@/components/v4/SiteHeader";

import "./globals.css";

const archivo = Archivo({
  subsets: ["latin"],
  variable: "--font-archivo",
  weight: "variable",
  axes: ["wdth"],
  display: "swap",
});

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  variable: "--font-cormorant",
  weight: ["500", "600"],
  style: ["italic"],
  display: "swap",
});

const plexMono = IBM_Plex_Mono({
  subsets: ["latin"],
  variable: "--font-plex-mono",
  weight: ["400", "500"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://venkateswara-sahu.vercel.app"),
  title: {
    default: "Venkateswara Sahu — V/S · Applied AI & ML Engineer",
    template: "%s — Venkateswara Sahu (V/S)",
  },
  description:
    "V/S Vol. 1 — Venkateswara Sahu vs. the silent failure. Five verified Applied AI & ML systems: F1InsightAI (39/40), Vigil (vigil-drift on PyPI), Table Review (~15 ms/pg), P&ID Intelligence, and CTR Predictor (0.7605 AUC).",
  keywords: [
    "Venkateswara Sahu",
    "Applied AI Engineer",
    "Machine Learning Engineer",
    "F1InsightAI",
    "vigil-drift",
    "Table Review",
    "P&ID Intelligence",
    "CTR Predictor",
    "LangGraph",
    "Document AI",
    "PyPI",
  ],
  authors: [
    {
      name: "Venkateswara Sahu",
      url: "https://github.com/Venkateswara-Sahu",
    },
  ],
  openGraph: {
    title: "Venkateswara Sahu — V/S · Applied AI & ML Engineer",
    description:
      "Applied AI & ML engineer. I build systems that hold up under scrutiny, and I publish exactly where they don't.",
    url: "https://venkateswara-sahu.vercel.app",
    siteName: "V/S — Venkateswara Sahu",
    images: [
      {
        url: "/opengraph-image",
        width: 1200,
        height: 630,
        alt: "Venkateswara Sahu — V/S Vol. 1 · Applied AI & ML Engineer",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Venkateswara Sahu — V/S · Applied AI & ML Engineer",
    description:
      "Five verifiable AI systems: F1InsightAI, Vigil (PyPI), Table Review, P&ID Intelligence, and CTR Predictor.",
    images: ["/opengraph-image"],
  },
};

export const viewport: Viewport = {
  colorScheme: "light",
  themeColor: "#f3efe6",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${archivo.variable} ${cormorant.variable} ${plexMono.variable}`}
    >
      <body id="top">
        <div id="reading-rail" aria-hidden="true" />
        <a className="skip-link" href="#main-content">
          Skip to content
        </a>
        <SmoothScroll />
        <SiteHeader />
        {children}
        <ColophonFooter />
      </body>
    </html>
  );
}
