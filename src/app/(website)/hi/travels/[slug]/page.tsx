import React from "react";
import { notFound } from "next/navigation";
import { getTravelBySlug, getPublishedTravels } from "@/lib/supabase/queries";
import { TravelDetailView } from "@/components/website/pages/TravelDetailView";

export const revalidate = 60;

export default async function HindiTravelDetailPage({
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
  return (
    <TravelDetailView
      travel={travel}
      relatedTravels={allTravels.filter((t) => t.id !== travel.id)}
      lang="hi"
    />
  );
}
