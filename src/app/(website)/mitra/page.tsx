import React from "react";
import { buildPageMetadata } from "@/lib/seo/metadata";
import { ThreeBooksView } from "@/components/website/pages/ThreeBooksView";

export const revalidate = 60;

export const metadata = buildPageMetadata({
  title: "Mitra — poems by Saumitra (Bharatiya Jnanpith Navlekhan Award)",
  description:
    "Saumitra’s debut Hindi poetry collection Mitra, recipient of the Bharatiya Jnanpith Navlekhan Award (2006), published by Bharatiya Jnanpith (2008).",
  path: "/mitra",
  lang: "en",
  type: "book",
  image: "https://mitrasaumitra.com/assets/books/og-mitra-en.jpg",
});

export default function MitraPage() {
  return <ThreeBooksView bookKey="mitra" lang="en" />;
}
