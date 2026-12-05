import React from "react";
import { requireAdmin } from "@/lib/auth/admin";
import { BlogEditorClient } from "@/components/admin/BlogEditorClient";
import type { BlogPost, BlogCategory, BlogAuthor } from "@/types/database";

export default async function AdminBlogsPage() {
  const { supabase } = await requireAdmin();

  const [postsRes, catsRes, authorsRes] = await Promise.all([
    supabase.from("blogs").select("*").order("updated_at", { ascending: false }),
    supabase.from("blog_categories").select("*").order("name"),
    supabase.from("blog_authors").select("*").order("name"),
  ]);

  return (
    <BlogEditorClient
      initialPosts={(postsRes.data || []) as unknown as BlogPost[]}
      categories={(catsRes.data || []) as unknown as BlogCategory[]}
      authors={(authorsRes.data || []) as unknown as BlogAuthor[]}
    />
  );
}
