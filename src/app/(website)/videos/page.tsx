import React from "react";
import { buildPageMetadata } from "@/lib/seo/metadata";
import { getPublishedVideos } from "@/lib/supabase/queries";
import { VideosView } from "@/components/website/pages/VideosView";

export const revalidate = 60;

export const metadata = buildPageMetadata({
  title: "Videos — Readings & Conversations",
  description:
    "Watch poetry readings, book launch events, interviews, and conversations with Saumitra Saxena.",
  path: "/videos",
  lang: "en",
});

export default async function VideosPage() {
  const videos = await getPublishedVideos();
  return <VideosView videos={videos} lang="en" />;
}
