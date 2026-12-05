import React from "react";
import { buildPageMetadata } from "@/lib/seo/metadata";
import { getPublishedAudiobooks } from "@/lib/supabase/queries";
import { AudiobooksView } from "@/components/website/pages/AudiobooksView";

export const revalidate = 60;

export const metadata = buildPageMetadata({
  title: "Audiobooks — Saumitra, read by Harish Bhimani",
  description:
    "Three books of poetry by Saumitra, read by Harish Bhimani, the voice of Time in the Mahabharat. Listen to samples and complete poems.",
  path: "/audiobooks",
  lang: "en",
  image: "https://mitrasaumitra.com/assets/audiobooks/og-audiobooks.jpg",
});

export default async function AudiobooksPage() {
  const audiobooks = await getPublishedAudiobooks();
  return <AudiobooksView audiobooks={audiobooks} lang="en" />;
}
