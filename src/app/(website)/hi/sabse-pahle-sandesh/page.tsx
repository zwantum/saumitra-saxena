import React from "react";
import { buildPageMetadata } from "@/lib/seo/metadata";
import { getPublishedStories } from "@/lib/supabase/queries";
import { StoriesView } from "@/components/website/pages/StoriesView";

export const revalidate = 60;

export const metadata = buildPageMetadata({
  title: "सबसे पहले सन्देश — सौमित्र की कहानियाँ",
  description:
    "सौमित्र की नौ कहानियों का संग्रह। वाणी प्रकाशन, 2026।",
  path: "/hi/sabse-pahle-sandesh",
  lang: "hi",
  image: "https://mitrasaumitra.com/assets/sandesh/og-sandesh-hi.jpg",
});

export default async function HindiStoriesPage() {
  const stories = await getPublishedStories();
  return <StoriesView stories={stories} lang="hi" />;
}
