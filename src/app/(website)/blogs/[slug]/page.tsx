import React from "react";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { buildPageMetadata } from "@/lib/seo/metadata";
import { getBlogBySlug, getPublishedBlogs } from "@/lib/supabase/queries";
import { BlogDetailView } from "@/components/website/pages/BlogDetailView";

export const revalidate = 60;

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = await getBlogBySlug(slug);
  if (!post) return {};
  return buildPageMetadata({
    title: post.meta_title || post.title,
    description: post.meta_description || post.excerpt || post.title,
    path: `/blogs/${slug}`,
    lang: post.language,
    image: post.og_image || post.featured_image || undefined,
    type: "article",
  });
}

export default async function BlogDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const [post, allPosts] = await Promise.all([
    getBlogBySlug(slug),
    getPublishedBlogs(),
  ]);
  if (!post) notFound();

  const idx = allPosts.findIndex((p) => p.id === post.id);
  const prevPost = idx > 0 ? allPosts[idx - 1] : null;
  const nextPost = idx >= 0 && idx < allPosts.length - 1 ? allPosts[idx + 1] : null;
  const related = allPosts.filter(
    (p) => p.id !== post.id && p.category_id === post.category_id
  );

  return (
    <BlogDetailView
      post={post}
      relatedPosts={related}
      prevPost={prevPost}
      nextPost={nextPost}
      lang="en"
    />
  );
}
