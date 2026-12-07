import type { Metadata } from "next";
import { Playfair_Display, DM_Sans, DM_Mono, Bodoni_Moda } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";
import "./globals.css";
import SmoothScroll from "@/components/providers/SmoothScroll";
import { FilterProvider } from "@/context/FilterContext";
import VeloraScrollBackground from "@/components/VeloraScrollBackground";
import VeloraCursor from "@/components/VeloraCursor";
import WatchlistDrawer from "@/components/WatchlistDrawer";
import { TrailerProvider } from "@/context/TrailerContext";

const playfairDisplay = Playfair_Display({
  subsets: ["latin"],
  style: ["normal", "italic"],
  variable: "--font-playfair",
  display: "swap",
});

const dmSans = DM_Sans({
  subsets: ["latin"],
  variable: "--font-dm-sans",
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
      className={`${playfairDisplay.variable} ${dmSans.variable} ${dmMono.variable} ${bodoniModa.variable}`}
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
