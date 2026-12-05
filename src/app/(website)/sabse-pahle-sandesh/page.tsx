import React from "react";
import { buildPageMetadata } from "@/lib/seo/metadata";
import { getPublishedStories } from "@/lib/supabase/queries";
import { StoriesView } from "@/components/website/pages/StoriesView";

export const revalidate = 60;

export const metadata = buildPageMetadata({
  title: "Sabse Pahle Sandesh — Stories by Saumitra",
  description:
    "Nine Hindi stories by Saumitra. The title story: Meerut, 1914 — pigeons, a love, the First World War and a rising revolt against the British. Vani Prakashan, 2026.",
  path: "/sabse-pahle-sandesh",
  lang: "en",
  image: "https://mitrasaumitra.com/assets/sandesh/og-sandesh.jpg",
});

export default async function StoriesPage() {
  const stories = await getPublishedStories();
  return <StoriesView stories={stories} lang="en" />;
}
