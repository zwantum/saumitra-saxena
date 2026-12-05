import React from "react";
import { buildPageMetadata, buildPersonWebsiteJsonLd } from "@/lib/seo/metadata";
import {
  getPublishedBooks,
  getPublishedBlogs,
  getPublishedPoems,
} from "@/lib/supabase/queries";
import { HomeView } from "@/components/website/pages/HomeView";

export const revalidate = 60;

export const metadata = buildPageMetadata({
  title: "Saumitra Saxena — Hindi Poet, Writer & Research Scientist",
  description:
    "Saumitra Saxena (सौमित्र), Hindi poet, storyteller and scientist; recipient of the Bharatiya Jnanpith Navlekhan Award. His novel Amarchitra, the stories of Sabse Pahle Sandesh, and poems read by Harish Bhimani.",
  path: "/",
  lang: "en",
});

export default async function HomePage() {
  const [books, blogs, poems] = await Promise.all([
    getPublishedBooks(),
    getPublishedBlogs({ language: "en", limit: 3 }),
    getPublishedPoems(),
  ]);

  const jsonLd = buildPersonWebsiteJsonLd();

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <HomeView lang="en" books={books} blogs={blogs} poems={poems} />
    </>
  );
}
