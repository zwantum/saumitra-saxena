import React from "react";
import { buildPageMetadata } from "@/lib/seo/metadata";
import { getPublishedBooks } from "@/lib/supabase/queries";
import { BooksView } from "@/components/website/pages/BooksView";

export const revalidate = 60;

export const metadata = buildPageMetadata({
  title: "पुस्तकें — सौमित्र सक्सेना",
  description:
    "सौमित्र सक्सेना के उपन्यास, कहानी-संग्रह, कविता-संग्रह और उनके अंग्रेज़ी अनुवाद।",
  path: "/hi/books",
  lang: "hi",
});

export default async function HindiBooksPage() {
  const books = await getPublishedBooks();
  return <BooksView books={books} lang="hi" />;
}
