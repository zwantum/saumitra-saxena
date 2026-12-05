import React from "react";
import { notFound } from "next/navigation";
import { getPoemBySlug, getPublishedPoems } from "@/lib/supabase/queries";
import { PoemDetailView } from "@/components/website/pages/PoemDetailView";

export const revalidate = 60;

export default async function HindiPoemDetailPage({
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
  return (
    <PoemDetailView
      poem={poem}
      relatedPoems={allPoems.filter((p) => p.id !== poem.id)}
      lang="hi"
    />
  );
}
