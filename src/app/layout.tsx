import type { Metadata } from "next";
import {
  Cormorant_Garamond,
  EB_Garamond,
  Inter,
  Tiro_Devanagari_Hindi,
  Noto_Serif_Devanagari,
  Special_Elite,
} from "next/font/google";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  display: "swap",
});

const ebGaramond = EB_Garamond({
  variable: "--font-eb-garamond",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  style: ["normal", "italic"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  display: "swap",
});

const tiroHindi = Tiro_Devanagari_Hindi({
  variable: "--font-tiro-hindi",
  subsets: ["devanagari", "latin"],
  weight: ["400"],
  style: ["normal", "italic"],
  display: "swap",
});

const notoDevanagari = Noto_Serif_Devanagari({
  variable: "--font-noto-devanagari",
  subsets: ["devanagari", "latin"],
  weight: ["400", "500", "600"],
  display: "swap",
});

const specialElite = Special_Elite({
  variable: "--font-special-elite",
  subsets: ["latin"],
  weight: ["400"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL || "https://mitrasaumitra.com"
  ),
  title: {
    default: "Saumitra Saxena — Poet, Writer & Scientist",
    template: "%s | Saumitra Saxena",
  },
  description:
    "Official literary website of Saumitra Saxena (सौमित्र), Hindi poet, storyteller, novelist, and research scientist. Recipient of the Bharatiya Jnanpith Navlekhan Award.",
  icons: {
    icon: "/assets/home/og-home.jpg",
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
      className={`${cormorant.variable} ${ebGaramond.variable} ${inter.variable} ${tiroHindi.variable} ${notoDevanagari.variable} ${specialElite.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-[#FAF9F6] text-[#242424]">
        {children}
      </body>
    </html>
  );
}
