import type { Metadata, Viewport } from "next";
import { Bodoni_Moda, Hanken_Grotesk } from "next/font/google";
import "./globals.css";
import { BUSINESS } from "@/data/business";
import { buildLocalBusinessJsonLd, getSiteUrl } from "@/lib/seo";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { MobileActionBar } from "@/components/layout/MobileActionBar";
import {
  MotionProvider,
  RouteTransitionShell,
} from "@/components/motion/MotionPrimitives";

const bodoniModa = Bodoni_Moda({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-bodoni",
  display: "swap",
});

const hankenGrotesk = Hanken_Grotesk({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-hanken",
  display: "swap",
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#012549",
};

export const metadata: Metadata = {
  metadataBase: new URL(getSiteUrl()),
  title: {
    default: `${BUSINESS.name} | Home Interiors, Modular Kitchens & uPVC Windows in Coimbatore`,
    template: `%s | ${BUSINESS.name}`,
  },
  description:
    "KVN Interiors in Coimbatore delivers personalized home interiors, modular kitchens, space planning, renovations, and uPVC windows and doors installation.",
  keywords: [
    "KVN Interiors",
    "Home Interiors Coimbatore",
    "Modular Kitchen Coimbatore",
    "uPVC Windows and Doors Coimbatore",
    "uPVC Installation Marudhamalai",
    "Interior Design Coimbatore",
  ],
  openGraph: {
    siteName: BUSINESS.name,
    locale: "en_IN",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const localBusinessSchema = buildLocalBusinessJsonLd();

  return (
    <html
      lang="en"
      className={`${bodoniModa.variable} ${hankenGrotesk.variable}`}
    >
      <body className="min-h-dvh flex flex-col bg-[#FAF8F5] text-[#141920] antialiased">
        <MotionProvider>
          <a
            href="#main-content"
            className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[100] focus:bg-[#012549] focus:text-white focus:px-4 focus:py-2.5 focus:text-sm focus:font-medium focus:rounded-sm"
          >
            Skip to main content
          </a>

          <SiteHeader />

          <main id="main-content" className="flex-1">
            <RouteTransitionShell>{children}</RouteTransitionShell>
          </main>

          <SiteFooter />
          <MobileActionBar />
        </MotionProvider>

        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(localBusinessSchema),
          }}
        />
      </body>
    </html>
  );
}
