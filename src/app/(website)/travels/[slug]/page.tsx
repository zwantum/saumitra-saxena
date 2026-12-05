import React from "react";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { buildPageMetadata } from "@/lib/seo/metadata";
import { getTravelBySlug, getPublishedTravels } from "@/lib/supabase/queries";
import { TravelDetailView } from "@/components/website/pages/TravelDetailView";

export const revalidate = 60;

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const travel = await getTravelBySlug(slug);
  if (!travel) return {};
  return buildPageMetadata({
    title: travel.meta_title || travel.title,
    description: travel.meta_description || travel.excerpt || travel.title,
    path: `/travels/${slug}`,
    lang: "en",
    image: travel.featured_image || undefined,
    type: "article",
  });
}

export default async function TravelDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const [travel, allTravels] = await Promise.all([
    getTravelBySlug(slug),
    getPublishedTravels(),
  ]);
  if (!travel) notFound();

  const related = allTravels.filter((t) => t.id !== travel.id);
  return <TravelDetailView travel={travel} relatedTravels={related} lang="en" />;
}
