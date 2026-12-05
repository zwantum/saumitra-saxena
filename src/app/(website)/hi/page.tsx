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
  title: "सौमित्र सक्सेना — हिन्दी कवि, कथाकार और वैज्ञानिक",
  description:
    "हिन्दी कवि, कथाकार और उपन्यासकार सौमित्र सक्सेना (सौमित्र) की आधिकारिक वेबसाइट। भारतीय ज्ञानपीठ नवलेखन पुरस्कार से सम्मानित।",
  path: "/hi",
  lang: "hi",
});

export default async function HindiHomePage() {
  const [books, blogs, poems] = await Promise.all([
    getPublishedBooks(),
    getPublishedBlogs({ language: "hi", limit: 3 }),
    getPublishedPoems(),
  ]);

  const jsonLd = buildPersonWebsiteJsonLd();

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <HomeView lang="hi" books={books} blogs={blogs} poems={poems} />
    </>
  );
}
