import { Suspense } from "react";
import type { Metadata, Viewport } from "next";
import "@fontsource/bodoni-moda/400.css";
import "@fontsource/bodoni-moda/400-italic.css";
import "@fontsource/bodoni-moda/500.css";
import "@fontsource/bodoni-moda/500-italic.css";
import "@fontsource/bodoni-moda/600.css";
import "@fontsource/jost/300.css";
import "@fontsource/jost/400.css";
import "@fontsource/jost/500.css";
import "@fontsource/jost/600.css";
import "@fontsource/pinyon-script/400.css";
import { WeddingStoreProvider } from "@/components/providers/WeddingStoreProvider";
import { SiteChrome } from "@/components/layout/SiteChrome";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://daba-et-daniel.majeliconnect.com"),
  title: {
    default: "Daba Diarra & Daniel Dione — 16 Janvier 2027 · Dakar",
    template: "%s · Daba & Daniel",
  },
  description:
    "L'Écrin de Daba Diarra & Daniel Dione — Invitation, histoire d'amour, cérémonies et album vivant du mariage, le samedi 16 janvier 2027 à Parcelles Assainies, Dakar.",
  robots: {
    index: false,
    follow: false,
  },
  openGraph: {
    type: "website",
    locale: "fr_SN",
    title: "Daba Diarra & Daniel Dione — Samedi 16 janvier 2027",
    description:
      "Chaque instant raconte une promesse — L'expérience digitale du mariage de Daba Diarra et Daniel Dione à Parcelles Assainies, Dakar.",
    siteName: "Daba Diarra & Daniel Dione",
  },
  twitter: {
    card: "summary_large_image",
    title: "Daba Diarra & Daniel Dione — 16 Janvier 2027 · Dakar",
    description:
      "L'histoire et les cérémonies du mariage de Daba Diarra et Daniel Dione à Dakar.",
  },
};

export const viewport: Viewport = {
  themeColor: "#3B0B13",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="fr" className="h-full antialiased">
      <body className="min-h-full bg-blanc text-encre selection:bg-bordeaux/15">
        <WeddingStoreProvider>
          <Suspense
            fallback={<div className="min-h-screen bg-bordeaux-nuit">{children}</div>}
          >
            <SiteChrome>{children}</SiteChrome>
          </Suspense>
        </WeddingStoreProvider>
      </body>
    </html>
  );
}
