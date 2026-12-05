import type { Metadata } from "next";
import type { Language } from "@/types/database";
import { SITE_URL, localizePath } from "@/lib/i18n/dictionary";

interface SeoOptions {
  title: string;
  description: string;
  path: string;
  lang?: Language;
  image?: string;
  type?: "website" | "article" | "book" | "profile";
}

export function buildPageMetadata({
  title,
  description,
  path,
  lang = "en",
  image,
  type = "website",
}: SeoOptions): Metadata {
  const enPath = localizePath(path, "en");
  const hiPath = localizePath(path, "hi");
  const canonicalPath = lang === "hi" ? hiPath : enPath;
  const canonicalUrl = `${SITE_URL}${canonicalPath}`;
  const ogImage =
    image ||
    (lang === "hi"
      ? `${SITE_URL}/assets/home/og-home-hi.jpg`
      : `${SITE_URL}/assets/home/og-home.jpg`);

  return {
    title,
    description,
    alternates: {
      canonical: canonicalUrl,
      languages: {
        en: `${SITE_URL}${enPath}`,
        hi: `${SITE_URL}${hiPath}`,
        "x-default": `${SITE_URL}${enPath}`,
      },
    },
    openGraph: {
      title,
      description,
      url: canonicalUrl,
      siteName: "Saumitra Saxena",
      locale: lang === "hi" ? "hi_IN" : "en_US",
      type: type === "article" ? "article" : "website",
      images: [
        {
          url: ogImage,
          width: 1200,
          height: 630,
          alt: title,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [ogImage],
    },
  };
}

export function buildPersonWebsiteJsonLd() {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": `${SITE_URL}/#website`,
        name: "Saumitra Saxena",
        url: SITE_URL,
      },
      {
        "@type": "Person",
        "@id": `${SITE_URL}/#person`,
        name: "Saumitra Saxena",
        alternateName: ["सौमित्र", "Saumitra"],
        url: SITE_URL,
        image: `${SITE_URL}/assets/home/press/saumitra-yosemite-2400.jpg`,
        jobTitle: "Poet, writer and research scientist",
        birthPlace: {
          "@type": "Place",
          name: "Meerut",
        },
        award: "Bharatiya Jnanpith Navlekhan Award (2006)",
        sameAs: [
          "https://www.facebook.com/saumitra.saxena.7",
          "https://www.linkedin.com/in/saumitra-saxena-453195a",
          "https://x.com/saumitrasaxena",
          "https://www.amazon.com/stores/author/B0862DJXYR",
          "https://www.audible.com/author/Saumitra-Saxena/B0862DJXYR",
        ],
      },
    ],
  };
}
