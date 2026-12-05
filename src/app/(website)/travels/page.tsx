import React from "react";
import { buildPageMetadata } from "@/lib/seo/metadata";
import { getPublishedTravels } from "@/lib/supabase/queries";
import { TravelsView } from "@/components/website/pages/TravelsView";

export const revalidate = 60;

export const metadata = buildPageMetadata({
  title: "Travels — Travelogues & Photography",
  description:
    "Travel stories, photographic essays, and reflections from journeys by Saumitra Saxena.",
  path: "/travels",
  lang: "en",
});

export default async function TravelsPage() {
  const travels = await getPublishedTravels();
  return <TravelsView travels={travels} lang="en" />;
}
