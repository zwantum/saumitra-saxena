import React from "react";
import { notFound } from "next/navigation";
import { getBlogBySlug, getPublishedBlogs } from "@/lib/supabase/queries";
import { BlogDetailView } from "@/components/website/pages/BlogDetailView";

export const revalidate = 60;

export default async function HindiBlogDetailPage({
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
  return (
    <BlogDetailView
      post={post}
      relatedPosts={allPosts.filter(
        (p) => p.id !== post.id && p.category_id === post.category_id
      )}
      prevPost={idx > 0 ? allPosts[idx - 1] : null}
      nextPost={idx >= 0 && idx < allPosts.length - 1 ? allPosts[idx + 1] : null}
      lang="hi"
    />
  );
}
