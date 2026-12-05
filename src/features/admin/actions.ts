"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { requireAdmin } from "@/lib/auth/admin";
import { createClient } from "@/lib/supabase/server";
import { slugify } from "@/lib/utils";

function revalidatePublicRoutes() {
  const routes = [
    "/",
    "/hi",
    "/books",
    "/hi/books",
    "/poetry",
    "/hi/poetry",
    "/blogs",
    "/hi/blogs",
    "/science-blog",
    "/hi/science-blog",
    "/literature-blog",
    "/hi/literature-blog",
    "/travels",
    "/hi/travels",
    "/sabse-pahle-sandesh",
    "/hi/sabse-pahle-sandesh",
    "/audiobooks",
    "/hi/audiobooks",
    "/videos",
    "/hi/videos",
    "/sitemap.xml",
  ];
  routes.forEach((r) => revalidatePath(r));
}

export async function signOutAdmin() {
  const supabase = await createClient();
  if (supabase) {
    await supabase.auth.signOut();
  }
  redirect("/admin-login");
}

export async function upsertBlog(formData: {
  id?: string;
  title: string;
  slug?: string;
  excerpt?: string;
  content: Record<string, unknown>;
  featured_image?: string;
  image_alt?: string;
  category_id?: string | null;
  author_id?: string | null;
  language: "en" | "hi";
  status: "draft" | "published" | "scheduled" | "archived";
  featured?: boolean;
  reading_time_minutes?: number;
  meta_title?: string;
  meta_description?: string;
  canonical_url?: string;
  og_image?: string;
  focus_keyword?: string;
}) {
  const { supabase, user } = await requireAdmin();

  const slug = formData.slug?.trim() || slugify(formData.title);
  const payload = {
    title: formData.title,
    slug,
    excerpt: formData.excerpt || null,
    content: formData.content,
    featured_image: formData.featured_image || null,
    image_alt: formData.image_alt || null,
    category_id: formData.category_id || null,
    author_id: formData.author_id || null,
    language: formData.language,
    status: formData.status,
    featured: Boolean(formData.featured),
    reading_time_minutes: formData.reading_time_minutes || 3,
    published_at:
      formData.status === "published" ? new Date().toISOString() : null,
    meta_title: formData.meta_title || null,
    meta_description: formData.meta_description || null,
    canonical_url: formData.canonical_url || null,
    og_image: formData.og_image || null,
    focus_keyword: formData.focus_keyword || null,
    updated_at: new Date().toISOString(),
  };

  if (formData.id) {
    const { error } = await supabase
      .from("blogs")
      .update(payload)
      .eq("id", formData.id);
    if (error) throw new Error(error.message);

    await supabase.from("blog_revisions").insert({
      blog_id: formData.id,
      title: formData.title,
      content: formData.content,
      saved_by: user.id,
    });
  } else {
    const { data, error } = await supabase
      .from("blogs")
      .insert(payload)
      .select("id")
      .single();
    if (error) throw new Error(error.message);

    if (data?.id) {
      await supabase.from("blog_revisions").insert({
        blog_id: data.id,
        title: formData.title,
        content: formData.content,
        saved_by: user.id,
      });
    }
  }

  revalidatePath("/admin/blogs");
  revalidatePublicRoutes();
  return { ok: true };
}

export async function deleteRecord(table: string, id: string) {
  const allowedTables = [
    "blogs",
    "blog_categories",
    "blog_tags",
    "blog_authors",
    "books",
    "poems",
    "stories",
    "audiobooks",
    "videos",
    "travels",
    "media",
    "visitors_book",
    "comments",
    "newsletter_subscribers",
    "contact_submissions",
  ];
  if (!allowedTables.includes(table)) {
    throw new Error("Invalid table");
  }

  const { supabase } = await requireAdmin();
  const { error } = await supabase.from(table).delete().eq("id", id);
  if (error) throw new Error(error.message);

  revalidatePath("/admin");
  revalidatePublicRoutes();
  return { ok: true };
}

export async function toggleApproval(
  table: "visitors_book" | "comments",
  id: string,
  approved: boolean
) {
  const { supabase } = await requireAdmin();
  const { error } = await supabase
    .from(table)
    .update({ approved })
    .eq("id", id);
  if (error) throw new Error(error.message);

  revalidatePath(`/admin/${table === "visitors_book" ? "visitors-book" : "comments"}`);
  revalidatePublicRoutes();
  return { ok: true };
}

export async function upsertGenericRecord(
  table: string,
  record: Record<string, unknown>,
  id?: string
) {
  const allowedTables = [
    "blog_categories",
    "blog_tags",
    "blog_authors",
    "books",
    "poems",
    "stories",
    "audiobooks",
    "videos",
    "travels",
    "site_settings",
    "seo_metadata",
  ];
  if (!allowedTables.includes(table)) {
    throw new Error("Invalid table");
  }

  const { supabase } = await requireAdmin();

  if (id) {
    const { error } = await supabase.from(table).update(record).eq("id", id);
    if (error) throw new Error(error.message);
  } else {
    const { error } = await supabase.from(table).insert(record);
    if (error) throw new Error(error.message);
  }

  revalidatePath("/admin");
  revalidatePublicRoutes();
  return { ok: true };
}
