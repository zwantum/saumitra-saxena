"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import type { BlogPost, BlogCategory, BlogAuthor, Language, PublishStatus } from "@/types/database";
import { slugify, estimateReadingTime } from "@/lib/utils";
import { upsertBlog, deleteRecord } from "@/features/admin/actions";
import { TiptapEditor } from "./TiptapEditor";
import { ArticleRenderer } from "@/components/website/ArticleRenderer";

interface BlogEditorClientProps {
  initialPosts: BlogPost[];
  categories: BlogCategory[];
  authors: BlogAuthor[];
}

export function BlogEditorClient({
  initialPosts,
  categories,
  authors,
}: BlogEditorClientProps) {
  const router = useRouter();
  const [editing, setEditing] = useState<BlogPost | null>(null);
  const [isCreating, setIsCreating] = useState(false);
  const [preview, setPreview] = useState(false);
  const [saving, setSaving] = useState(false);
  const [statusMsg, setStatusMsg] = useState("");

  const [title, setTitle] = useState("");
  const [slug, setSlug] = useState("");
  const [excerpt, setExcerpt] = useState("");
  const [content, setContent] = useState<Record<string, unknown>>({
    type: "doc",
    content: [],
  });
  const [featuredImage, setFeaturedImage] = useState("");
  const [imageAlt, setImageAlt] = useState("");
  const [categoryId, setCategoryId] = useState<string>("");
  const [authorId, setAuthorId] = useState<string>("");
  const [language, setLanguage] = useState<Language>("en");
  const [status, setStatus] = useState<PublishStatus>("draft");
  const [featured, setFeatured] = useState(false);
  const [metaTitle, setMetaTitle] = useState("");
  const [metaDescription, setMetaDescription] = useState("");
  const [focusKeyword, setFocusKeyword] = useState("");

  const openNew = () => {
    setEditing(null);
    setTitle("");
    setSlug("");
    setExcerpt("");
    setContent({ type: "doc", content: [] });
    setFeaturedImage("");
    setImageAlt("");
    setCategoryId(categories[0]?.id || "");
    setAuthorId(authors[0]?.id || "");
    setLanguage("en");
    setStatus("draft");
    setFeatured(false);
    setMetaTitle("");
    setMetaDescription("");
    setFocusKeyword("");
    setPreview(false);
    setIsCreating(true);
  };

  const openEdit = (post: BlogPost) => {
    setEditing(post);
    setTitle(post.title);
    setSlug(post.slug);
    setExcerpt(post.excerpt || "");
    setContent(
      typeof post.content === "object"
        ? post.content
        : { type: "doc", content: [] }
    );
    setFeaturedImage(post.featured_image || "");
    setImageAlt(post.image_alt || "");
    setCategoryId(post.category_id || "");
    setAuthorId(post.author_id || "");
    setLanguage(post.language);
    setStatus(post.status);
    setFeatured(post.featured);
    setMetaTitle(post.meta_title || "");
    setMetaDescription(post.meta_description || "");
    setFocusKeyword(post.focus_keyword || "");
    setPreview(false);
    setIsCreating(true);
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setStatusMsg("");

    try {
      await upsertBlog({
        id: editing?.id,
        title,
        slug: slug || slugify(title),
        excerpt,
        content,
        featured_image: featuredImage,
        image_alt: imageAlt,
        category_id: categoryId || null,
        author_id: authorId || null,
        language,
        status,
        featured,
        reading_time_minutes: estimateReadingTime(JSON.stringify(content)),
        meta_title: metaTitle,
        meta_description: metaDescription,
        focus_keyword: focusKeyword,
      });
      setIsCreating(false);
      setStatusMsg("Saved successfully.");
      router.refresh();
    } catch (err) {
      setStatusMsg(err instanceof Error ? err.message : "Failed to save.");
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id: string) => {
    if (!window.confirm("Delete this blog post permanently?")) return;
    await deleteRecord("blogs", id);
    router.refresh();
  };

  if (isCreating) {
    return (
      <div className="space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <h1 className="font-display text-3xl font-medium">
            {editing ? "Edit Blog Post" : "New Blog Post"}
          </h1>
          <div className="flex gap-2.5">
            <button
              type="button"
              onClick={() => setPreview((p) => !p)}
              className="px-4 py-2 border border-[#E8E5DF] bg-white text-sm rounded-sm hover:border-[#14666B]"
            >
              {preview ? "Back to Editor" : "Preview"}
            </button>
            <button
              type="button"
              onClick={() => setIsCreating(false)}
              className="px-4 py-2 border border-[#E8E5DF] bg-white text-sm rounded-sm hover:border-[#C2643F]"
            >
              Cancel
            </button>
          </div>
        </div>

        {preview ? (
          <div className="bg-white border border-[#E8E5DF] rounded-sm p-8 max-w-3xl">
            <h2 className="font-display text-4xl font-medium mb-4">{title || "Untitled"}</h2>
            <ArticleRenderer content={content} lang={language} />
          </div>
        ) : (
          <form onSubmit={handleSave} className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            <div className="lg:col-span-8 space-y-5 bg-white border border-[#E8E5DF] rounded-sm p-6">
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-[#777777] mb-1">
                  Title *
                </label>
                <input
                  type="text"
                  required
                  value={title}
                  onChange={(e) => {
                    setTitle(e.target.value);
                    if (!editing && !slug) setSlug(slugify(e.target.value));
                  }}
                  className="w-full px-3.5 py-2.5 border border-[#E8E5DF] rounded-sm text-base focus:outline-none focus:border-[#14666B]"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-[#777777] mb-1">
                  Slug
                </label>
                <input
                  type="text"
                  value={slug}
                  onChange={(e) => setSlug(e.target.value)}
                  className="w-full px-3.5 py-2 border border-[#E8E5DF] rounded-sm text-sm focus:outline-none focus:border-[#14666B]"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-[#777777] mb-1">
                  Excerpt
                </label>
                <textarea
                  rows={2}
                  value={excerpt}
                  onChange={(e) => setExcerpt(e.target.value)}
                  className="w-full px-3.5 py-2 border border-[#E8E5DF] rounded-sm text-sm focus:outline-none focus:border-[#14666B]"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-[#777777] mb-1.5">
                  Content (Tiptap Rich Text)
                </label>
                <TiptapEditor content={content} onChange={setContent} />
              </div>
            </div>

            <div className="lg:col-span-4 space-y-5">
              <div className="bg-white border border-[#E8E5DF] rounded-sm p-5 space-y-4">
                <h2 className="font-display text-xl font-medium">Publishing</h2>
                <div>
                  <label className="block text-xs font-medium text-[#777777] mb-1">
                    Status
                  </label>
                  <select
                    value={status}
                    onChange={(e) => setStatus(e.target.value as PublishStatus)}
                    className="w-full px-3 py-2 border border-[#E8E5DF] rounded-sm text-sm bg-white"
                  >
                    <option value="draft">Draft</option>
                    <option value="published">Published</option>
                    <option value="scheduled">Scheduled</option>
                    <option value="archived">Archived</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-medium text-[#777777] mb-1">
                    Language
                  </label>
                  <select
                    value={language}
                    onChange={(e) => setLanguage(e.target.value as Language)}
                    className="w-full px-3 py-2 border border-[#E8E5DF] rounded-sm text-sm bg-white"
                  >
                    <option value="en">English</option>
                    <option value="hi">Hindi (हिन्दी)</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-medium text-[#777777] mb-1">
                    Category
                  </label>
                  <select
                    value={categoryId}
                    onChange={(e) => setCategoryId(e.target.value)}
                    className="w-full px-3 py-2 border border-[#E8E5DF] rounded-sm text-sm bg-white"
                  >
                    <option value="">None</option>
                    {categories.map((c) => (
                      <option key={c.id} value={c.id}>
                        {c.name}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-medium text-[#777777] mb-1">
                    Author
                  </label>
                  <select
                    value={authorId}
                    onChange={(e) => setAuthorId(e.target.value)}
                    className="w-full px-3 py-2 border border-[#E8E5DF] rounded-sm text-sm bg-white"
                  >
                    <option value="">Default (Saumitra Saxena)</option>
                    {authors.map((a) => (
                      <option key={a.id} value={a.id}>
                        {a.name}
                      </option>
                    ))}
                  </select>
                </div>

                <label className="flex items-center gap-2 text-sm">
                  <input
                    type="checkbox"
                    checked={featured}
                    onChange={(e) => setFeatured(e.target.checked)}
                  />
                  <span>Featured Article</span>
                </label>

                <button
                  type="submit"
                  disabled={saving}
                  className="w-full py-2.5 bg-[#14666B] text-white text-sm font-medium rounded-sm hover:bg-[#0E4B4F] disabled:opacity-60"
                >
                  {saving ? "Saving..." : "Save Article"}
                </button>
              </div>

              <div className="bg-white border border-[#E8E5DF] rounded-sm p-5 space-y-3">
                <h2 className="font-display text-xl font-medium">Featured Image & SEO</h2>
                <input
                  type="text"
                  placeholder="Featured Image URL"
                  value={featuredImage}
                  onChange={(e) => setFeaturedImage(e.target.value)}
                  className="w-full px-3 py-2 border border-[#E8E5DF] rounded-sm text-sm"
                />
                <input
                  type="text"
                  placeholder="Image Alt Text"
                  value={imageAlt}
                  onChange={(e) => setImageAlt(e.target.value)}
                  className="w-full px-3 py-2 border border-[#E8E5DF] rounded-sm text-sm"
                />
                <input
                  type="text"
                  placeholder="SEO Meta Title"
                  value={metaTitle}
                  onChange={(e) => setMetaTitle(e.target.value)}
                  className="w-full px-3 py-2 border border-[#E8E5DF] rounded-sm text-sm"
                />
                <textarea
                  rows={2}
                  placeholder="SEO Meta Description"
                  value={metaDescription}
                  onChange={(e) => setMetaDescription(e.target.value)}
                  className="w-full px-3 py-2 border border-[#E8E5DF] rounded-sm text-sm"
                />
                <input
                  type="text"
                  placeholder="Focus Keyword"
                  value={focusKeyword}
                  onChange={(e) => setFocusKeyword(e.target.value)}
                  className="w-full px-3 py-2 border border-[#E8E5DF] rounded-sm text-sm"
                />
              </div>
            </div>
          </form>
        )}
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between gap-4">
        <div>
          <h1 className="font-display text-3xl font-medium">Blogs</h1>
          <p className="text-sm text-[#777777]">
            Manage Science Blog and Literature Blog articles.
          </p>
        </div>
        <button
          type="button"
          onClick={openNew}
          className="px-4 py-2 bg-[#14666B] text-white text-sm font-medium rounded-sm hover:bg-[#0E4B4F]"
        >
          + New Blog Post
        </button>
      </div>

      {statusMsg && (
        <div className="p-3 bg-[#14666B]/10 border border-[#14666B]/20 text-[#14666B] text-sm rounded-sm">
          {statusMsg}
        </div>
      )}

      <div className="bg-white border border-[#E8E5DF] rounded-sm overflow-x-auto">
        <table className="w-full text-left text-sm">
          <thead className="bg-[#FAF9F6] border-b border-[#E8E5DF] text-xs uppercase tracking-wider text-[#777777]">
            <tr>
              <th className="py-3 px-4">Title</th>
              <th className="py-3 px-4">Language</th>
              <th className="py-3 px-4">Status</th>
              <th className="py-3 px-4 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#E8E5DF]">
            {initialPosts.map((post) => (
              <tr key={post.id} className="hover:bg-[#FAF9F6]/60">
                <td className="py-3 px-4 font-medium">{post.title}</td>
                <td className="py-3 px-4 uppercase text-xs">{post.language}</td>
                <td className="py-3 px-4 capitalize">{post.status}</td>
                <td className="py-3 px-4 text-right space-x-3">
                  <button
                    type="button"
                    onClick={() => openEdit(post)}
                    className="text-[#14666B] hover:underline"
                  >
                    Edit
                  </button>
                  <button
                    type="button"
                    onClick={() => handleDelete(post.id)}
                    className="text-[#C2643F] hover:underline"
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
            {initialPosts.length === 0 && (
              <tr>
                <td colSpan={4} className="py-8 text-center text-[#777777]">
                  No blog posts found. Create your first article above.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
