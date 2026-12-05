import React from "react";
import { buildPageMetadata } from "@/lib/seo/metadata";
import { getPublishedAudiobooks } from "@/lib/supabase/queries";
import { AudiobooksView } from "@/components/website/pages/AudiobooksView";

export const revalidate = 60;

export const metadata = buildPageMetadata({
  title: "ऑडियोबुक — सौमित्र, स्वर: हरीश भिमानी",
  description:
    "हरीश भिमानी के स्वर में सौमित्र की तीन काव्य-कृतियाँ।",
  path: "/hi/audiobooks",
  lang: "hi",
  image: "https://mitrasaumitra.com/assets/audiobooks/og-audiobooks-hi.jpg",
});

export default async function HindiAudiobooksPage() {
  const audiobooks = await getPublishedAudiobooks();
  return <AudiobooksView audiobooks={audiobooks} lang="hi" />;
}
