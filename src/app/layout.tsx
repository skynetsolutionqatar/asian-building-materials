import type { Metadata, Viewport } from "next";
import { IBM_Plex_Sans_Arabic, Onest } from "next/font/google";
import { SmoothScroll } from "@/components/providers/SmoothScroll";
import "./globals.css";

// Design system v4 type is Creato Display (font files not supplied yet).
// Onest is the official stand-in; `--font-sans` lists Creato Display first.
const onest = Onest({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-onest",
  display: "swap",
});

// Only used for the Arabic company name in the footer.
const plexArabic = IBM_Plex_Sans_Arabic({
  subsets: ["arabic"],
  weight: ["400"],
  variable: "--font-plex-arabic",
  display: "swap",
  preload: false,
});

export const metadata: Metadata = {
  title: "Asian Building Materials — Building materials trading in Qatar",
  description:
    "We import, stock and supply construction and finishing materials from trusted manufacturers — wholesale and retail, for contractors, traders and homeowners across Qatar.",
  openGraph: {
    title: "Asian Building Materials Co. W.L.L",
    description: "Quality building materials, sourced right and priced right — Doha, Qatar.",
    type: "website",
    locale: "en_QA",
  },
};

export const viewport: Viewport = {
  themeColor: "#231f20",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${onest.variable} ${plexArabic.variable}`}>
      <body>
        <SmoothScroll>{children}</SmoothScroll>
      </body>
    </html>
  );
}
