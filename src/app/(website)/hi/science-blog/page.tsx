import React from "react";
import { buildPageMetadata } from "@/lib/seo/metadata";
import { getPublishedBlogs, getBlogCategories } from "@/lib/supabase/queries";
import { BlogsView } from "@/components/website/pages/BlogsView";

export const revalidate = 60;

export const metadata = buildPageMetadata({
  title: "विज्ञान ब्लॉग — सौमित्र सक्सेना",
  description: "स्वच्छ ऊर्जा, जलवायु-परिवर्तन और वैज्ञानिक शोध पर लेख।",
  path: "/hi/science-blog",
  lang: "hi",
});

export default async function HindiScienceBlogPage() {
  const [posts, categories] = await Promise.all([
    getPublishedBlogs({ categorySlug: "science-blog", language: "hi" }),
    getBlogCategories(),
  ]);
  return (
    <BlogsView
      posts={posts}
      categories={categories}
      lang="hi"
      fixedCategorySlug="science-blog"
    />
  );
}
