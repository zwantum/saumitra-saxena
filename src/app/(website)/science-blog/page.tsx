import React from "react";
import { buildPageMetadata } from "@/lib/seo/metadata";
import { getPublishedBlogs, getBlogCategories } from "@/lib/supabase/queries";
import { BlogsView } from "@/components/website/pages/BlogsView";

export const revalidate = 60;

export const metadata = buildPageMetadata({
  title: "Science Blog — Clean Energy & Climate",
  description:
    "Articles on clean energy, climate-change mitigation, and scientific research by Dr. Saumitra Saxena.",
  path: "/science-blog",
  lang: "en",
});

export default async function ScienceBlogPage() {
  const [posts, categories] = await Promise.all([
    getPublishedBlogs({ categorySlug: "science-blog", language: "en" }),
    getBlogCategories(),
  ]);
  return (
    <BlogsView
      posts={posts}
      categories={categories}
      lang="en"
      fixedCategorySlug="science-blog"
    />
  );
}
