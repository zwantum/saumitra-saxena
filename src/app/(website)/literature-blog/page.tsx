import React from "react";
import { buildPageMetadata } from "@/lib/seo/metadata";
import { getPublishedBlogs, getBlogCategories } from "@/lib/supabase/queries";
import { BlogsView } from "@/components/website/pages/BlogsView";

export const revalidate = 60;

export const metadata = buildPageMetadata({
  title: "Literature Blog — Essays & Reflections",
  description:
    "Essays, memoirs, and reflections on Hindi literature, poetry, and storytelling by Saumitra Saxena.",
  path: "/literature-blog",
  lang: "en",
});

export default async function LiteratureBlogPage() {
  const [posts, categories] = await Promise.all([
    getPublishedBlogs({ categorySlug: "literature-blog", language: "en" }),
    getBlogCategories(),
  ]);
  return (
    <BlogsView
      posts={posts}
      categories={categories}
      lang="en"
      fixedCategorySlug="literature-blog"
    />
  );
}
