import React from "react";
import { buildPageMetadata } from "@/lib/seo/metadata";
import { getPublishedBlogs, getBlogCategories } from "@/lib/supabase/queries";
import { BlogsView } from "@/components/website/pages/BlogsView";

export const revalidate = 60;

export const metadata = buildPageMetadata({
  title: "ब्लॉग — सौमित्र सक्सेना",
  description: "विज्ञान, साहित्य, संस्मरण और समसामयिक विषयों पर लेख।",
  path: "/hi/blogs",
  lang: "hi",
});

export default async function HindiBlogsPage() {
  const [posts, categories] = await Promise.all([
    getPublishedBlogs({ language: "hi" }),
    getBlogCategories(),
  ]);
  return <BlogsView posts={posts} categories={categories} lang="hi" />;
}
