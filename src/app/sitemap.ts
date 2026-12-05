import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/i18n/dictionary";
import {
  getPublishedBlogs,
  getPublishedBooks,
  getPublishedPoems,
  getPublishedTravels,
} from "@/lib/supabase/queries";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const staticPaths = [
    "",
    "/about-us",
    "/books",
    "/poetry",
    "/sabse-pahle-sandesh",
    "/audiobooks",
    "/videos",
    "/amar-chitra",
    "/travels",
    "/blogs",
    "/science-blog",
    "/literature-blog",
    "/contact",
    "/privacy-policy",
  ];

  const entries: MetadataRoute.Sitemap = [];

  for (const p of staticPaths) {
    entries.push({
      url: `${SITE_URL}${p || "/"}`,
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: p === "" ? 1.0 : 0.8,
    });
    entries.push({
      url: `${SITE_URL}/hi${p}`,
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: p === "" ? 0.9 : 0.7,
    });
  }

  const [books, blogs, poems, travels] = await Promise.all([
    getPublishedBooks(),
    getPublishedBlogs(),
    getPublishedPoems(),
    getPublishedTravels(),
  ]);

  books.forEach((b) => {
    entries.push({
      url: `${SITE_URL}/books/${b.slug}`,
      lastModified: new Date(b.updated_at),
      changeFrequency: "monthly",
      priority: 0.7,
    });
  });

  blogs.forEach((b) => {
    entries.push({
      url: `${SITE_URL}${b.language === "hi" ? "/hi" : ""}/blogs/${b.slug}`,
      lastModified: new Date(b.updated_at),
      changeFrequency: "weekly",
      priority: 0.7,
    });
  });

  poems.forEach((p) => {
    entries.push({
      url: `${SITE_URL}${p.language === "hi" ? "/hi" : ""}/poetry/${p.slug}`,
      lastModified: new Date(p.updated_at),
      changeFrequency: "monthly",
      priority: 0.6,
    });
  });

  travels.forEach((t) => {
    entries.push({
      url: `${SITE_URL}${t.language === "hi" ? "/hi" : ""}/travels/${t.slug}`,
      lastModified: new Date(t.updated_at),
      changeFrequency: "monthly",
      priority: 0.6,
    });
  });

  return entries;
}
