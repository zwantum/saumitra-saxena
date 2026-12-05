import React from "react";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { buildPageMetadata } from "@/lib/seo/metadata";
import { getPoemBySlug, getPublishedPoems } from "@/lib/supabase/queries";
import { PoemDetailView } from "@/components/website/pages/PoemDetailView";

export const revalidate = 60;

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const poem = await getPoemBySlug(slug);
  if (!poem) return {};
  return buildPageMetadata({
    title: poem.meta_title || poem.title,
    description:
      poem.meta_description || `${poem.title} — a poem by Saumitra Saxena`,
    path: `/poetry/${slug}`,
    lang: "en",
  });
}

export default async function PoemDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const [poem, allPoems] = await Promise.all([
    getPoemBySlug(slug),
    getPublishedPoems(),
  ]);
  if (!poem) notFound();

  const relatedPoems = allPoems.filter((p) => p.id !== poem.id);
  return <PoemDetailView poem={poem} relatedPoems={relatedPoems} lang="en" />;
}
