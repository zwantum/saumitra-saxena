import React from "react";
import { buildPageMetadata } from "@/lib/seo/metadata";
import { getPublishedBlogs, getBlogCategories } from "@/lib/supabase/queries";
import { BlogsView } from "@/components/website/pages/BlogsView";

export const revalidate = 60;

export const metadata = buildPageMetadata({
  title: "साहित्य ब्लॉग — सौमित्र सक्सेना",
  description: "साहित्य, कविता, रचना-प्रक्रिया और संस्मरणों पर लेख।",
  path: "/hi/literature-blog",
  lang: "hi",
});

export default async function HindiLiteratureBlogPage() {
  const [posts, categories] = await Promise.all([
    getPublishedBlogs({ categorySlug: "literature-blog", language: "hi" }),
    getBlogCategories(),
  ]);
  return (
    <BlogsView
      posts={posts}
      categories={categories}
      lang="hi"
      fixedCategorySlug="literature-blog"
    />
  );
}
