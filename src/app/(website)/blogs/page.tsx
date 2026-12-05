import React from "react";
import { buildPageMetadata } from "@/lib/seo/metadata";
import { getPublishedBlogs, getBlogCategories } from "@/lib/supabase/queries";
import { BlogsView } from "@/components/website/pages/BlogsView";

export const revalidate = 60;

export const metadata = buildPageMetadata({
  title: "Blogs — Science & Literature",
  description:
    "Essays, reflections, and articles by Saumitra Saxena across science, clean energy, climate, and Hindi literature.",
  path: "/blogs",
  lang: "en",
});

export default async function BlogsPage() {
  const [posts, categories] = await Promise.all([
    getPublishedBlogs({ language: "en" }),
    getBlogCategories(),
  ]);
  return <BlogsView posts={posts} categories={categories} lang="en" />;
}
