import React from "react";
import Link from "next/link";
import { Plus } from "lucide-react";
import { requireAdmin } from "@/lib/auth/admin";

export default async function AdminOverviewPage() {
  const { supabase } = await requireAdmin();

  const [
    publishedBlogs,
    draftBlogs,
    books,
    poems,
    stories,
    visitorsBook,
    subscribers,
    recentBlogs,
  ] = await Promise.all([
    supabase
      .from("blogs")
      .select("*", { count: "exact", head: true })
      .eq("status", "published"),
    supabase
      .from("blogs")
      .select("*", { count: "exact", head: true })
      .eq("status", "draft"),
    supabase.from("books").select("*", { count: "exact", head: true }),
    supabase.from("poems").select("*", { count: "exact", head: true }),
    supabase.from("stories").select("*", { count: "exact", head: true }),
    supabase.from("visitors_book").select("*", { count: "exact", head: true }),
    supabase
      .from("newsletter_subscribers")
      .select("*", { count: "exact", head: true })
      .eq("status", "active"),
    supabase
      .from("blogs")
      .select("id, title, status, updated_at")
      .order("updated_at", { ascending: false })
      .limit(5),
  ]);

  const stats = [
    { label: "Published Blogs", value: publishedBlogs.count ?? 0, href: "/admin/blogs" },
    { label: "Draft Blogs", value: draftBlogs.count ?? 0, href: "/admin/blogs" },
    { label: "Books", value: books.count ?? 0, href: "/admin/books" },
    { label: "Poems", value: poems.count ?? 0, href: "/admin/poetry" },
    { label: "Stories", value: stories.count ?? 0, href: "/admin/stories" },
    { label: "Visitors’ Book", value: visitorsBook.count ?? 0, href: "/admin/visitors-book" },
    { label: "Subscribers", value: subscribers.count ?? 0, href: "/admin/subscribers" },
  ];

  return (
    <div className="space-y-8">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="font-display text-3xl font-medium">Overview</h1>
          <p className="text-sm text-[#777777] mt-1">
            Live summary of your literary archive and publishing platform.
          </p>
        </div>

        <div className="flex flex-wrap gap-2.5">
          <Link
            href="/admin/blogs"
            className="inline-flex items-center gap-1.5 px-4 py-2 bg-[#14666B] text-white text-sm font-medium rounded-sm hover:bg-[#0E4B4F]"
          >
            <Plus className="w-4 h-4" />
            <span>New Blog Post</span>
          </Link>
          <Link
            href="/admin/poetry"
            className="inline-flex items-center gap-1.5 px-4 py-2 border border-[#E8E5DF] bg-white text-sm font-medium rounded-sm hover:border-[#14666B]"
          >
            <Plus className="w-4 h-4" />
            <span>Add Poem</span>
          </Link>
        </div>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
        {stats.map((s) => (
          <Link
            key={s.label}
            href={s.href}
            className="bg-white border border-[#E8E5DF] rounded-sm p-5 hover:border-[#14666B] transition-colors"
          >
            <p className="text-xs font-medium uppercase tracking-wider text-[#777777]">
              {s.label}
            </p>
            <p className="mt-2 font-display text-3xl font-semibold text-[#14666B]">
              {s.value}
            </p>
          </Link>
        ))}
      </div>

      <section className="bg-white border border-[#E8E5DF] rounded-sm p-6">
        <h2 className="font-display text-xl font-medium mb-4">
          Recent Blog Activity
        </h2>
        {recentBlogs.data && recentBlogs.data.length > 0 ? (
          <div className="divide-y divide-[#E8E5DF]">
            {recentBlogs.data.map((b) => (
              <div
                key={b.id}
                className="py-3 flex items-center justify-between gap-4 text-sm"
              >
                <span className="font-medium text-[#242424]">{b.title}</span>
                <span className="px-2.5 py-0.5 text-xs rounded-full bg-[#FAF9F6] border border-[#E8E5DF] capitalize">
                  {b.status}
                </span>
              </div>
            ))}
          </div>
        ) : (
          <p className="text-sm text-[#777777]">
            No blog posts created yet. Click &ldquo;New Blog Post&rdquo; to begin.
          </p>
        )}
      </section>
    </div>
  );
}
