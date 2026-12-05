import React from "react";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { buildPageMetadata } from "@/lib/seo/metadata";
import { getBookBySlug, getPublishedBooks } from "@/lib/supabase/queries";
import { BookDetailView } from "@/components/website/pages/BookDetailView";
import { SwapnadrashtaView } from "@/components/website/pages/SwapnadrashtaView";
import { ThreeBooksView } from "@/components/website/pages/ThreeBooksView";

export const revalidate = 60;

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const book = await getBookBySlug(slug);
  if (!book) return {};
  return buildPageMetadata({
    title: book.meta_title || book.title,
    description: book.meta_description || book.description || book.title,
    path: `/books/${slug}`,
    lang: "en",
    type: "book",
  });
}

export default async function BookDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  if (slug === "ek-swapnadrashta-ka-romanticism") {
    return <SwapnadrashtaView lang="en" />;
  }
  if (slug === "mitra") {
    return <ThreeBooksView bookKey="mitra" lang="en" />;
  }
  if (slug === "i-like-to-wash-my-face-with-seawater") {
    return <ThreeBooksView bookKey="sea" lang="en" />;
  }
  if (slug === "kahin-door-jakar-dam-todne-ka-man-hota-hai" || slug === "kahin-door-jakar") {
    return <ThreeBooksView bookKey="kdj" lang="en" />;
  }
  const [book, allBooks] = await Promise.all([
    getBookBySlug(slug),
    getPublishedBooks(),
  ]);

  if (!book) notFound();

  const relatedBooks = allBooks.filter((b) => b.id !== book.id);
  return <BookDetailView book={book} relatedBooks={relatedBooks} lang="en" />;
}
