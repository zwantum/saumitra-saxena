import React from "react";
import { buildPageMetadata } from "@/lib/seo/metadata";
import { getPublishedBooks } from "@/lib/supabase/queries";
import { BooksView } from "@/components/website/pages/BooksView";

export const revalidate = 60;

export const metadata = buildPageMetadata({
  title: "Books by Saumitra Saxena",
  description:
    "Explore novels, short story collections, and poetry books by Saumitra Saxena, including Amarchitra, Sabse Pahle Sandesh, Mitra, and Ek Swapnadrashta ka Romanticism.",
  path: "/books",
  lang: "en",
});

export default async function BooksPage() {
  const books = await getPublishedBooks();
  return <BooksView books={books} lang="en" />;
}
