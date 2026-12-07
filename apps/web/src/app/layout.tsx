import type { Metadata } from "next";
import {
  Cormorant_Garamond,
  Instrument_Serif,
  Manrope,
  DM_Mono,
  Bodoni_Moda,
  La_Belle_Aurore,
} from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";
import "./globals.css";
import "../styles/awwwards-motion.css";
import SmoothScroll from "@/components/providers/SmoothScroll";
import { FilterProvider } from "@/context/FilterContext";
import VeloraScrollBackground from "@/components/VeloraScrollBackground";
import VeloraCursor from "@/components/VeloraCursor";
import WatchlistDrawer from "@/components/WatchlistDrawer";
import { TrailerProvider } from "@/context/TrailerContext";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["300", "400", "500"],
  style: ["normal", "italic"],
  variable: "--font-cormorant",
  display: "swap",
});

const instrumentSerif = Instrument_Serif({
  subsets: ["latin"],
  weight: ["400"],
  style: ["normal", "italic"],
  variable: "--font-instrument-serif",
  display: "swap",
});

const manrope = Manrope({
  subsets: ["latin"],
  weight: ["300", "400", "500"],
  variable: "--font-manrope",
  display: "swap",
});

const dmMono = DM_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-dm-mono",
  display: "swap",
});

const bodoniModa = Bodoni_Moda({
  subsets: ["latin"],
  style: ["normal", "italic"],
  variable: "--font-bodoni",
  display: "swap",
});

const laBelleAurore = La_Belle_Aurore({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-script",
  display: "swap",
});

export const metadata: Metadata = {
  title: "VELORA - Today, Fate Chooses Your Film",
  description:
    "An AI-powered cinematic ritual that discovers the perfect film for this exact moment in your life. A digital art installation for movie discovery.",
  keywords: ["movies", "film discovery", "AI", "cinematic", "movie recommendation"],
  openGraph: {
    title: "VELORA - Today, Fate Chooses Your Film",
    description:
      "An AI-powered cinematic ritual that discovers the perfect film for this exact moment in your life.",
    type: "website",
    siteName: "VELORA",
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
      className={`${cormorant.variable} ${instrumentSerif.variable} ${manrope.variable} ${dmMono.variable} ${bodoniModa.variable} ${laBelleAurore.variable}`}
    >
      <head>
        <link rel="preload" as="image" href="/assets/backgrounds/velora-bg-amber.avif" type="image/avif" />
        <link rel="preload" as="image" href="/assets/backgrounds/velora-bg-champagne.avif" type="image/avif" />
      </head>
      <body className="antialiased" suppressHydrationWarning>
        <a href="#main-content" className="velora-skip-link">
          Skip to content
        </a>
        <VeloraScrollBackground />
        <VeloraCursor />
        <TrailerProvider>
          <FilterProvider>
            <SmoothScroll>{children}</SmoothScroll>
          </FilterProvider>
          <WatchlistDrawer />
        </TrailerProvider>
        <div className="velora-grain" aria-hidden="true" />
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  );
}
