import { createPublicClient } from "./server";
import type {
  BlogPost,
  BlogCategory,
  Book,
  Poem,
  PoemCategory,
  Story,
  Audiobook,
  VideoItem,
  TravelStory,
  Language,
} from "@/types/database";
import {
  VERIFIED_AUDIOBOOKS,
  VERIFIED_BOOKS,
} from "@/data/author-content";

export async function getPublishedBlogs(options?: {
  categorySlug?: string;
  language?: Language;
  search?: string;
  limit?: number;
}): Promise<BlogPost[]> {
  try {
    const supabase = createPublicClient();
    if (!supabase) return [];

    let query = supabase
      .from("blogs")
      .select(
        `
        *,
        category:blog_categories(*),
        author:blog_authors(*)
      `
      )
      .eq("status", "published")
      .order("published_at", { ascending: false });

    if (options?.language) {
      query = query.eq("language", options.language);
    }

    if (options?.limit) {
      query = query.limit(options.limit);
    }

    const { data, error } = await query;
    if (error || !data) return [];

    let posts = data as unknown as BlogPost[];
    if (options?.categorySlug) {
      posts = posts.filter((p) => p.category?.slug === options.categorySlug);
    }
    if (options?.search) {
      const q = options.search.toLowerCase();
      posts = posts.filter(
        (p) =>
          p.title.toLowerCase().includes(q) ||
          (p.excerpt && p.excerpt.toLowerCase().includes(q))
      );
    }
    return posts;
  } catch {
    return [];
  }
}

export async function getBlogBySlug(slug: string): Promise<BlogPost | null> {
  try {
    const supabase = createPublicClient();
    if (!supabase) return null;

    const { data, error } = await supabase
      .from("blogs")
      .select(
        `
        *,
        category:blog_categories(*),
        author:blog_authors(*)
      `
      )
      .eq("slug", slug)
      .eq("status", "published")
      .maybeSingle();

    if (error || !data) return null;
    return data as unknown as BlogPost;
  } catch {
    return null;
  }
}

export async function getBlogCategories(): Promise<BlogCategory[]> {
  try {
    const supabase = createPublicClient();
    if (!supabase) return [];

    const { data, error } = await supabase
      .from("blog_categories")
      .select("*")
      .order("name", { ascending: true });

    if (error || !data) return [];
    return data as BlogCategory[];
  } catch {
    return [];
  }
}

export async function getPublishedBooks(): Promise<Book[]> {
  try {
    const supabase = createPublicClient();
    if (supabase) {
      const { data, error } = await supabase
        .from("books")
        .select("*")
        .eq("status", "published")
        .order("sort_order", { ascending: true });

      if (!error && data && data.length > 0) {
        return data as Book[];
      }
    }
  } catch {
    // fallback to verified static catalog
  }

  return VERIFIED_BOOKS.map((b) => ({
    ...b,
    created_at: "2026-01-01T00:00:00Z",
    updated_at: "2026-01-01T00:00:00Z",
  }));
}

export async function getBookBySlug(slug: string): Promise<Book | null> {
  const books = await getPublishedBooks();
  return books.find((b) => b.slug === slug) || null;
}

export async function getPublishedPoems(): Promise<Poem[]> {
  try {
    const supabase = createPublicClient();
    if (!supabase) return [];

    const { data, error } = await supabase
      .from("poems")
      .select("*, category:poem_categories(*)")
      .eq("status", "published")
      .order("published_at", { ascending: false });

    if (error || !data) return [];
    return data as unknown as Poem[];
  } catch {
    return [];
  }
}

export async function getPoemBySlug(slug: string): Promise<Poem | null> {
  try {
    const supabase = createPublicClient();
    if (!supabase) return null;

    const { data, error } = await supabase
      .from("poems")
      .select("*, category:poem_categories(*)")
      .eq("slug", slug)
      .eq("status", "published")
      .maybeSingle();

    if (error || !data) return null;
    return data as unknown as Poem;
  } catch {
    return null;
  }
}

export async function getPoemCategories(): Promise<PoemCategory[]> {
  try {
    const supabase = createPublicClient();
    if (!supabase) return [];

    const { data, error } = await supabase
      .from("poem_categories")
      .select("*")
      .order("name", { ascending: true });

    if (error || !data) return [];
    return data as PoemCategory[];
  } catch {
    return [];
  }
}

export async function getPublishedStories(): Promise<Story[]> {
  try {
    const supabase = createPublicClient();
    if (!supabase) return [];

    const { data, error } = await supabase
      .from("stories")
      .select("*")
      .eq("status", "published")
      .order("published_at", { ascending: false });

    if (error || !data) return [];
    return data as Story[];
  } catch {
    return [];
  }
}

export async function getPublishedAudiobooks(): Promise<Audiobook[]> {
  try {
    const supabase = createPublicClient();
    if (supabase) {
      const { data, error } = await supabase
        .from("audiobooks")
        .select("*")
        .eq("status", "published")
        .order("sort_order", { ascending: true });

      if (!error && data && data.length > 0) {
        return data as Audiobook[];
      }
    }
  } catch {
    // fallback to verified static audiobooks
  }

  return VERIFIED_AUDIOBOOKS.map((a) => ({
    ...a,
    created_at: "2026-01-01T00:00:00Z",
    updated_at: "2026-01-01T00:00:00Z",
  }));
}

export async function getPublishedVideos(): Promise<VideoItem[]> {
  try {
    const supabase = createPublicClient();
    if (!supabase) return [];

    const { data, error } = await supabase
      .from("videos")
      .select("*")
      .eq("status", "published")
      .order("published_at", { ascending: false });

    if (error || !data) return [];
    return data as VideoItem[];
  } catch {
    return [];
  }
}

export async function getPublishedTravels(): Promise<TravelStory[]> {
  try {
    const supabase = createPublicClient();
    if (!supabase) return [];

    const { data, error } = await supabase
      .from("travels")
      .select("*")
      .eq("status", "published")
      .order("published_at", { ascending: false });

    if (error || !data) return [];
    return data as TravelStory[];
  } catch {
    return [];
  }
}

export async function getTravelBySlug(slug: string): Promise<TravelStory | null> {
  try {
    const supabase = createPublicClient();
    if (!supabase) return null;

    const { data, error } = await supabase
      .from("travels")
      .select("*")
      .eq("slug", slug)
      .eq("status", "published")
      .maybeSingle();

    if (error || !data) return null;
    return data as TravelStory;
  } catch {
    return null;
  }
}
