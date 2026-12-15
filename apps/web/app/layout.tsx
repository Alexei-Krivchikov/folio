import { Grain, ScrollProgress } from "@folio/ui";
import { Analytics } from "@vercel/analytics/next";
import type { Metadata, Viewport } from "next";
import { Bricolage_Grotesque, Geist_Mono, Instrument_Serif } from "next/font/google";
import { LenisProvider } from "@/components/providers/lenis-provider";
import { createMetadata, paletteCustomProperties, site } from "@/lib/site";
import "./globals.css";

const bricolage = Bricolage_Grotesque({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-bricolage",
});

const geistMono = Geist_Mono({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-geist-mono",
});

const instrumentSerif = Instrument_Serif({
  subsets: ["latin"],
  display: "swap",
  weight: "400",
  style: "italic",
  variable: "--font-instrument-serif",
});

export const metadata: Metadata = {
  metadataBase: site.url,
  ...createMetadata(),
};

export const viewport: Viewport = {
  themeColor: site.palette.background,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${bricolage.variable} ${geistMono.variable} ${instrumentSerif.variable}`}
      style={paletteCustomProperties()}
    >
      <body className="bg-background font-sans text-foreground">
        <LenisProvider>{children}</LenisProvider>
        <Grain />
        <ScrollProgress />
        <Analytics />
      </body>
    </html>
  );
}
