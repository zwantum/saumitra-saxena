import React from "react";
import { buildPageMetadata } from "@/lib/seo/metadata";
import { getPublishedPoems, getPoemCategories } from "@/lib/supabase/queries";
import { PoetryView } from "@/components/website/pages/PoetryView";

export const revalidate = 60;

export const metadata = buildPageMetadata({
  title: "कविताएँ — सौमित्र सक्सेना",
  description: "सौमित्र सक्सेना की चुनिन्दा हिन्दी और अंग्रेज़ी कविताएँ।",
  path: "/hi/poetry",
  lang: "hi",
});

export default async function HindiPoetryPage() {
  const [poems, categories] = await Promise.all([
    getPublishedPoems(),
    getPoemCategories(),
  ]);
  return <PoetryView poems={poems} categories={categories} lang="hi" />;
}
