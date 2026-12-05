import React from "react";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import type { Poem, Language } from "@/types/database";
import { localizePath, SITE_URL } from "@/lib/i18n/dictionary";
import { Header } from "@/components/website/Header";
import { Footer } from "@/components/website/Footer";
import { PoetryRenderer } from "@/components/website/PoetryRenderer";
import { ShareButtons } from "@/components/website/ShareButtons";

export function PoemDetailView({
  poem,
  relatedPoems,
  lang,
}: {
  poem: Poem;
  relatedPoems: Poem[];
  lang: Language;
}) {
  const isHi = lang === "hi";
  const title = isHi && poem.title_hi ? poem.title_hi : poem.title;
  const content = isHi && poem.content_hi ? poem.content_hi : poem.content;
  const shareUrl = `${SITE_URL}${localizePath(`/poetry/${poem.slug}`, lang)}`;

  return (
    <div lang={lang} className="min-h-screen flex flex-col bg-[#FAF9F6] text-[#242424]">
      <Header lang={lang} variant="light" />

      <main className="flex-1 py-14 sm:py-20">
        <article className="max-w-3xl mx-auto px-5 sm:px-7">
          <Link
            href={localizePath("/poetry", lang)}
            className="inline-flex items-center gap-1.5 font-sans text-sm text-[#777777] hover:text-[#14666B] mb-8"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>{isHi ? "सभी कविताएँ" : "All Poetry"}</span>
          </Link>

          <header className="border-b border-[#E8E5DF] pb-7 mb-9">
            {poem.collection_name && (
              <p className="font-sans text-xs uppercase tracking-[0.2em] text-[#C2643F] font-semibold">
                {isHi && poem.collection_name_hi
                  ? poem.collection_name_hi
                  : poem.collection_name}
              </p>
            )}
            <h1 className="font-display text-4xl sm:text-5xl font-medium text-[#242424] leading-tight mt-2">
              {title}
            </h1>
            <p className="mt-3 font-sans text-sm text-[#777777]">
              {isHi ? "सौमित्र सक्सेना" : "By Saumitra Saxena"}
            </p>
          </header>

          <div className="bg-white border border-[#E8E5DF] rounded-sm p-7 sm:p-11">
            <PoetryRenderer
              content={content}
              lang={isHi && poem.content_hi ? "hi" : poem.language}
            />
          </div>

          <div className="mt-8 pt-6 border-t border-[#E8E5DF]">
            <ShareButtons title={title} url={shareUrl} lang={lang} />
          </div>

          {relatedPoems.length > 0 && (
            <section className="mt-14 pt-10 border-t border-[#E8E5DF]">
              <h2 className="font-display text-2xl font-medium mb-6">
                {isHi ? "अन्य कविताएँ" : "Related Poems"}
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                {relatedPoems.slice(0, 4).map((rel) => (
                  <Link
                    key={rel.id}
                    href={localizePath(`/poetry/${rel.slug}`, lang)}
                    className="p-5 bg-white border border-[#E8E5DF] rounded-sm hover:border-[#14666B]"
                  >
                    <h3 className="font-display text-xl font-medium">
                      {isHi && rel.title_hi ? rel.title_hi : rel.title}
                    </h3>
                    <p className="mt-2 text-sm text-[#555555] line-clamp-2 whitespace-pre-line">
                      {isHi && rel.content_hi ? rel.content_hi : rel.content}
                    </p>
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
