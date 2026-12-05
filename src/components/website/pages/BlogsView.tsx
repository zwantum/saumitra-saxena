"use client";

import React, { useState, useMemo } from "react";
import Link from "next/link";
import { Search, ArrowRight, BookOpen } from "lucide-react";
import type { BlogPost, BlogCategory, Language } from "@/types/database";
import { localizePath } from "@/lib/i18n/dictionary";
import { formatDate } from "@/lib/utils";
import { Header } from "@/components/website/Header";
import { Footer } from "@/components/website/Footer";
import { PageHeading } from "@/components/website/PageHeading";

interface BlogsViewProps {
  posts: BlogPost[];
  categories: BlogCategory[];
  lang: Language;
  fixedCategorySlug?: "science-blog" | "literature-blog";
}

const POSTS_PER_PAGE = 9;

export function BlogsView({
  posts,
  categories,
  lang,
  fixedCategorySlug,
}: BlogsViewProps) {
  const isHi = lang === "hi";
  const [search, setSearch] = useState("");
  const [selectedCat, setSelectedCat] = useState<string>(
    fixedCategorySlug || "all"
  );
  const [page, setPage] = useState(1);

  const pageMeta = useMemo(() => {
    if (fixedCategorySlug === "science-blog") {
      return {
        kicker: isHi ? "विज्ञान और ऊर्जा" : "Science & Climate",
        title: isHi ? "विज्ञान ब्लॉग" : "Science Blog",
        desc: isHi
          ? "स्वच्छ ऊर्जा, जलवायु-परिवर्तन और वैज्ञानिक शोध पर लेख।"
          : "Articles on clean energy, climate-change mitigation, and scientific inquiry.",
      };
    }
    if (fixedCategorySlug === "literature-blog") {
      return {
        kicker: isHi ? "साहित्य और संस्मरण" : "Literature & Essays",
        title: isHi ? "साहित्य ब्लॉग" : "Literature Blog",
        desc: isHi
          ? "साहित्य, कविता, रचना-प्रक्रिया और संस्मरणों पर लेख।"
          : "Essays, memoirs, and reflections on poetry, fiction, and literary culture.",
      };
    }
    return {
      kicker: isHi ? "लेख और निबन्ध" : "Essays & Articles",
      title: isHi ? "ब्लॉग" : "Blogs",
      desc: isHi
        ? "विज्ञान, साहित्य, संस्मरण और समसामयिक विषयों पर सौमित्र के लेख।"
        : "Essays and articles spanning literature, poetry, clean energy, and science.",
    };
  }, [fixedCategorySlug, isHi]);

  const filteredPosts = useMemo(() => {
    return posts.filter((post) => {
      const catMatches =
        selectedCat === "all" || post.category?.slug === selectedCat;
      const q = search.trim().toLowerCase();
      const searchMatches =
        !q ||
        post.title.toLowerCase().includes(q) ||
        (post.excerpt && post.excerpt.toLowerCase().includes(q));
      return catMatches && searchMatches;
    });
  }, [posts, selectedCat, search]);

  const featured = useMemo(
    () => filteredPosts.find((p) => p.featured) || filteredPosts[0],
    [filteredPosts]
  );

  const totalPages = Math.max(1, Math.ceil(filteredPosts.length / POSTS_PER_PAGE));
  const paginatedPosts = filteredPosts.slice(
    (page - 1) * POSTS_PER_PAGE,
    page * POSTS_PER_PAGE
  );

  return (
    <div lang={lang} className="min-h-screen flex flex-col bg-[#FAF9F6] text-[#242424]">
      <Header lang={lang} variant="light" />

      <PageHeading
        lang={lang}
        kicker={pageMeta.kicker}
        title={pageMeta.title}
        description={pageMeta.desc}
        breadcrumbs={[
          { label: isHi ? "मुख्य पृष्ठ" : "Home", href: localizePath("/", lang) },
          { label: pageMeta.title },
        ]}
      />

      <main className="flex-1 py-14 sm:py-20">
        <div className="max-w-[1400px] mx-auto px-5 sm:px-7 space-y-12">
          {/* Search & Category Filters */}
          <div className="flex flex-col sm:flex-row gap-4 justify-between items-stretch sm:items-center">
            <div className="relative max-w-sm w-full">
              <Search className="w-4 h-4 text-[#777777] absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="search"
                value={search}
                onChange={(e) => {
                  setSearch(e.target.value);
                  setPage(1);
                }}
                placeholder={isHi ? "लेख खोजें..." : "Search articles..."}
                className="w-full pl-10 pr-4 py-2.5 bg-white border border-[#E8E5DF] rounded-sm font-sans text-sm focus:outline-none focus:border-[#14666B]"
              />
            </div>

            {!fixedCategorySlug && (
              <div className="flex flex-wrap gap-2 font-sans text-sm">
                <button
                  type="button"
                  onClick={() => {
                    setSelectedCat("all");
                    setPage(1);
                  }}
                  className={`px-3.5 py-1.5 rounded-full border transition-colors ${
                    selectedCat === "all"
                      ? "bg-[#14666B] text-white border-[#14666B]"
                      : "bg-white text-[#242424] border-[#E8E5DF] hover:border-[#14666B]"
                  }`}
                >
                  {isHi ? "सभी" : "All"}
                </button>
                {categories.map((cat) => (
                  <button
                    key={cat.id}
                    type="button"
                    onClick={() => {
                      setSelectedCat(cat.slug);
                      setPage(1);
                    }}
                    className={`px-3.5 py-1.5 rounded-full border transition-colors ${
                      selectedCat === cat.slug
                        ? "bg-[#14666B] text-white border-[#14666B]"
                        : "bg-white text-[#242424] border-[#E8E5DF] hover:border-[#14666B]"
                    }`}
                  >
                    {isHi && cat.name_hi ? cat.name_hi : cat.name}
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Featured Article */}
          {featured && page === 1 && !search && (
            <article className="bg-white border border-[#E8E5DF] rounded-sm overflow-hidden grid grid-cols-1 lg:grid-cols-12">
              {featured.featured_image && (
                <div className="lg:col-span-6">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={featured.featured_image}
                    alt={featured.image_alt || featured.title}
                    className="w-full h-full max-h-[380px] object-cover"
                  />
                </div>
              )}
              <div
                className={`${
                  featured.featured_image ? "lg:col-span-6" : "lg:col-span-12"
                } p-7 sm:p-10 flex flex-col justify-center`}
              >
                <p className="font-sans text-xs uppercase tracking-[0.2em] text-[#C2643F] font-semibold">
                  {isHi ? "प्रमुख लेख" : "Featured Article"}
                  {featured.category ? ` · ${featured.category.name}` : ""}
                </p>
                <h2 className="font-display text-3xl font-medium mt-2">
                  <Link
                    href={localizePath(`/blogs/${featured.slug}`, lang)}
                    className="hover:text-[#14666B]"
                  >
                    {featured.title}
                  </Link>
                </h2>
                {featured.excerpt && (
                  <p className="mt-3 text-[#555555] leading-relaxed">
                    {featured.excerpt}
                  </p>
                )}
                <div className="mt-4 font-sans text-xs text-[#777777] flex flex-wrap gap-3">
                  <span>{featured.author?.name || "Saumitra Saxena"}</span>
                  {featured.published_at && (
                    <span>· {formatDate(featured.published_at, lang)}</span>
                  )}
                  {featured.reading_time_minutes && (
                    <span>
                      · {featured.reading_time_minutes}{" "}
                      {isHi ? "मिनट पठन" : "min read"}
                    </span>
                  )}
                </div>
                <div className="mt-6">
                  <Link
                    href={localizePath(`/blogs/${featured.slug}`, lang)}
                    className="inline-flex items-center gap-1.5 font-sans text-sm font-semibold text-[#14666B] hover:text-[#C2643F]"
                  >
                    <span>{isHi ? "पूरा लेख पढ़ें" : "Read article"}</span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>
            </article>
          )}

          {/* Articles Grid */}
          {paginatedPosts.length > 0 ? (
            <>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
                {paginatedPosts.map((post) => (
                  <article
                    key={post.id}
                    className="bg-white border border-[#E8E5DF] rounded-sm overflow-hidden flex flex-col hover:border-[#14666B]/40 transition-colors"
                  >
                    {post.featured_image && (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img
                        src={post.featured_image}
                        alt={post.image_alt || post.title}
                        className="w-full h-48 object-cover"
                        loading="lazy"
                      />
                    )}
                    <div className="p-6 flex-1 flex flex-col">
                      {post.category && (
                        <span className="font-sans text-xs uppercase tracking-wider text-[#C2643F] font-semibold">
                          {isHi && post.category.name_hi
                            ? post.category.name_hi
                            : post.category.name}
                        </span>
                      )}
                      <h3 className="mt-1.5 font-display text-2xl font-medium leading-snug">
                        <Link
                          href={localizePath(`/blogs/${post.slug}`, lang)}
                          className="hover:text-[#14666B]"
                        >
                          {post.title}
                        </Link>
                      </h3>
                      {post.excerpt && (
                        <p className="mt-2.5 text-sm text-[#555555] line-clamp-3 flex-1">
                          {post.excerpt}
                        </p>
                      )}
                      <div className="mt-5 pt-3 border-t border-[#E8E5DF] flex items-center justify-between font-sans text-xs text-[#777777]">
                        <span>{formatDate(post.published_at, lang)}</span>
                        {post.reading_time_minutes && (
                          <span>
                            {post.reading_time_minutes}{" "}
                            {isHi ? "मिनट" : "min read"}
                          </span>
                        )}
                      </div>
                    </div>
                  </article>
                ))}
              </div>

              {totalPages > 1 && (
                <div className="flex justify-center gap-2 pt-6 font-sans text-sm">
                  <button
                    type="button"
                    disabled={page === 1}
                    onClick={() => setPage((p) => Math.max(1, p - 1))}
                    className="px-4 py-2 border border-[#E8E5DF] bg-white rounded-sm disabled:opacity-40 hover:border-[#14666B]"
                  >
                    {isHi ? "पिछला" : "Previous"}
                  </button>
                  <span className="px-4 py-2 text-[#777777]">
                    {page} / {totalPages}
                  </span>
                  <button
                    type="button"
                    disabled={page === totalPages}
                    onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
                    className="px-4 py-2 border border-[#E8E5DF] bg-white rounded-sm disabled:opacity-40 hover:border-[#14666B]"
                  >
                    {isHi ? "अगला" : "Next"}
                  </button>
                </div>
              )}
            </>
          ) : (
            <div className="bg-white border border-[#E8E5DF] rounded-sm p-12 text-center max-w-2xl mx-auto">
              <BookOpen className="w-10 h-10 text-[#14666B] mx-auto opacity-80" />
              <h2 className="mt-4 font-display text-2xl font-medium">
                {isHi ? "कोई प्रकाशित लेख नहीं मिला" : "No Published Articles Yet"}
              </h2>
              <p className="mt-2 text-[#555555]">
                {isHi
                  ? "नए लेख एडमिन डैशबोर्ड के माध्यम से प्रकाशित किए जाने पर यहाँ दिखाई देंगे।"
                  : "Articles published through the CMS admin dashboard will appear here automatically."}
              </p>
            </div>
          )}
        </div>
      </main>

      <Footer lang={lang} />
    </div>
  );
}
