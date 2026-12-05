import React from "react";
import { buildPageMetadata } from "@/lib/seo/metadata";
import { getPublishedVideos } from "@/lib/supabase/queries";
import { VideosView } from "@/components/website/pages/VideosView";

export const revalidate = 60;

export const metadata = buildPageMetadata({
  title: "वीडियो — सौमित्र सक्सेना",
  description: "कविता-पाठ, पुस्तक विमोचन और साहित्यिक संवाद।",
  path: "/hi/videos",
  lang: "hi",
});

export default async function HindiVideosPage() {
  const videos = await getPublishedVideos();
  return <VideosView videos={videos} lang="hi" />;
}
