import React from "react";
import { buildPageMetadata } from "@/lib/seo/metadata";
import { getPublishedPoems, getPoemCategories } from "@/lib/supabase/queries";
import { PoetryView } from "@/components/website/pages/PoetryView";

export const revalidate = 60;

export const metadata = buildPageMetadata({
  title: "Poetry — Saumitra Saxena",
  description:
    "Hindi and English poetry collection by Saumitra Saxena, recipient of the Bharatiya Jnanpith Navlekhan Award.",
  path: "/poetry",
  lang: "en",
});

export default async function PoetryPage() {
  const [poems, categories] = await Promise.all([
    getPublishedPoems(),
    getPoemCategories(),
  ]);
  return <PoetryView poems={poems} categories={categories} lang="en" />;
}
