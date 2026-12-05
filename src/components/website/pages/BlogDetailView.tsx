import React from "react";
import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";
import type { BlogPost, Language } from "@/types/database";
import { localizePath, SITE_URL } from "@/lib/i18n/dictionary";
import { formatDate } from "@/lib/utils";
import { Header } from "@/components/website/Header";
import { Footer } from "@/components/website/Footer";
import { ArticleRenderer } from "@/components/website/ArticleRenderer";
import { ShareButtons } from "@/components/website/ShareButtons";

export function BlogDetailView({
  post,
  relatedPosts,
  prevPost,
  nextPost,
  lang,
}: {
  post: BlogPost;
  relatedPosts: BlogPost[];
  prevPost?: BlogPost | null;
  nextPost?: BlogPost | null;
  lang: Language;
}) {
  const isHi = lang === "hi";
  const shareUrl = `${SITE_URL}${localizePath(`/blogs/${post.slug}`, lang)}`;

  return (
    <div lang={lang} className="min-h-screen flex flex-col bg-[#FAF9F6] text-[#242424]">
      <Header lang={lang} variant="light" />

      <main className="flex-1 py-14 sm:py-20">
        <article className="max-w-3xl mx-auto px-5 sm:px-7">
          <Link
            href={localizePath("/blogs", lang)}
            className="inline-flex items-center gap-1.5 font-sans text-sm text-[#777777] hover:text-[#14666B] mb-8"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>{isHi ? "सभी लेख" : "All Blogs"}</span>
          </Link>

          <header className="mb-8">
            {post.category && (
              <Link
                href={localizePath(`/${post.category.slug}`, lang)}
                className="font-sans text-xs uppercase tracking-[0.2em] text-[#C2643F] font-semibold hover:underline"
              >
                {isHi && post.category.name_hi
                  ? post.category.name_hi
                  : post.category.name}
              </Link>
            )}

            <h1 className="font-display text-4xl sm:text-5xl font-medium text-[#242424] leading-[1.15] mt-2">
              {post.title}
            </h1>

            <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-1 font-sans text-sm text-[#777777]">
              <span>{post.author?.name || "Saumitra Saxena"}</span>
              {post.published_at && (
                <span>· {formatDate(post.published_at, lang)}</span>
              )}
              {post.reading_time_minutes && (
                <span>
                  · {post.reading_time_minutes}{" "}
                  {isHi ? "मिनट पठन" : "min read"}
                </span>
              )}
            </div>
          </header>

          {post.featured_image && (
            <figure className="mb-9">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={post.featured_image}
                alt={post.image_alt || post.title}
                className="w-full max-h-[480px] object-cover rounded-sm border border-[#E8E5DF]"
              />
            </figure>
          )}

          <div className="bg-white border border-[#E8E5DF] rounded-sm p-7 sm:p-11">
            <ArticleRenderer content={post.content} lang={post.language} />
          </div>

          <div className="mt-8 pt-6 border-t border-[#E8E5DF]">
            <ShareButtons title={post.title} url={shareUrl} lang={lang} />
          </div>

          {/* Prev / Next Navigation */}
          {(prevPost || nextPost) && (
            <nav
              aria-label="Article navigation"
              className="mt-10 pt-8 border-t border-[#E8E5DF] grid grid-cols-1 sm:grid-cols-2 gap-6"
            >
              {prevPost ? (
                <Link
                  href={localizePath(`/blogs/${prevPost.slug}`, lang)}
                  className="p-4 bg-white border border-[#E8E5DF] rounded-sm hover:border-[#14666B]"
                >
                  <span className="inline-flex items-center gap-1 font-sans text-xs text-[#777777]">
                    <ArrowLeft className="w-3.5 h-3.5" />
                    {isHi ? "पिछला लेख" : "Previous"}
                  </span>
                  <p className="mt-1 font-display text-lg font-medium">
                    {prevPost.title}
                  </p>
                </Link>
              ) : (
                <div />
              )}

              {nextPost && (
                <Link
                  href={localizePath(`/blogs/${nextPost.slug}`, lang)}
                  className="p-4 bg-white border border-[#E8E5DF] rounded-sm hover:border-[#14666B] text-right"
                >
                  <span className="inline-flex items-center gap-1 font-sans text-xs text-[#777777]">
                    {isHi ? "अगला लेख" : "Next"}
                    <ArrowRight className="w-3.5 h-3.5" />
                  </span>
                  <p className="mt-1 font-display text-lg font-medium">
                    {nextPost.title}
                  </p>
                </Link>
              )}
            </nav>
          )}

          {relatedPosts.length > 0 && (
            <section className="mt-14 pt-10 border-t border-[#E8E5DF]">
              <h2 className="font-display text-2xl font-medium mb-6">
                {isHi ? "संबंधित लेख" : "Related Articles"}
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                {relatedPosts.slice(0, 2).map((rel) => (
                  <Link
                    key={rel.id}
                    href={localizePath(`/blogs/${rel.slug}`, lang)}
                    className="p-5 bg-white border border-[#E8E5DF] rounded-sm hover:border-[#14666B]"
                  >
                    <h3 className="font-display text-xl font-medium">
                      {rel.title}
                    </h3>
                    {rel.excerpt && (
                      <p className="mt-2 text-sm text-[#555555] line-clamp-2">
                        {rel.excerpt}
                      </p>
                    )}
                  </Link>
                ))}
              </div>
            </section>
          )}
        </article>
      </main>

      <Footer lang={lang} />
    </div>
  );
}
