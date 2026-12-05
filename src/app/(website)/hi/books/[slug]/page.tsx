import React from "react";
import { notFound } from "next/navigation";
import { getBookBySlug, getPublishedBooks } from "@/lib/supabase/queries";
import { BookDetailView } from "@/components/website/pages/BookDetailView";
import { SwapnadrashtaView } from "@/components/website/pages/SwapnadrashtaView";
import { ThreeBooksView } from "@/components/website/pages/ThreeBooksView";

export const revalidate = 60;

export default async function HindiBookDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  if (slug === "ek-swapnadrashta-ka-romanticism") {
    return <SwapnadrashtaView lang="hi" />;
  }
  if (slug === "mitra") {
    return <ThreeBooksView bookKey="mitra" lang="hi" />;
  }
  if (slug === "i-like-to-wash-my-face-with-seawater") {
    return <ThreeBooksView bookKey="sea" lang="hi" />;
  }
  if (slug === "kahin-door-jakar-dam-todne-ka-man-hota-hai" || slug === "kahin-door-jakar") {
    return <ThreeBooksView bookKey="kdj" lang="hi" />;
  }
  const [book, allBooks] = await Promise.all([
    getBookBySlug(slug),
    getPublishedBooks(),
  ]);
  if (!book) notFound();
  return (
    <BookDetailView
      book={book}
      relatedBooks={allBooks.filter((b) => b.id !== book.id)}
      lang="hi"
    />
  );
}
