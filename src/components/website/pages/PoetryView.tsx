"use client";

import React, { useState, useMemo } from "react";
import Link from "next/link";
import { Search, Feather, ArrowRight } from "lucide-react";
import type { Poem, PoemCategory, Language } from "@/types/database";
import { localizePath } from "@/lib/i18n/dictionary";
import { Header } from "@/components/website/Header";
import { Footer } from "@/components/website/Footer";
import { PageHeading } from "@/components/website/PageHeading";
import { PoetryRenderer } from "@/components/website/PoetryRenderer";

interface PoetryViewProps {
  poems: Poem[];
  categories: PoemCategory[];
  lang: Language;
}

export function PoetryView({ poems, categories, lang }: PoetryViewProps) {
  const isHi = lang === "hi";
  const [search, setSearch] = useState("");
  const [selectedCat, setSelectedCat] = useState<string>("all");

  const featuredPoem = useMemo(
    () => poems.find((p) => p.featured) || poems[0],
    [poems]
  );

  const filteredPoems = useMemo(() => {
    return poems.filter((poem) => {
      const matchesCat =
        selectedCat === "all" || poem.category?.slug === selectedCat;
      const q = search.trim().toLowerCase();
      const matchesSearch =
        !q ||
        poem.title.toLowerCase().includes(q) ||
        (poem.title_hi && poem.title_hi.toLowerCase().includes(q)) ||
        poem.content.toLowerCase().includes(q) ||
        (poem.content_hi && poem.content_hi.toLowerCase().includes(q));
      return matchesCat && matchesSearch;
    });
  }, [poems, selectedCat, search]);

  return (
    <div lang={lang} className="min-h-screen flex flex-col bg-[#FAF9F6] text-[#242424]">
      <Header lang={lang} variant="light" />

      <PageHeading
        lang={lang}
        kicker={isHi ? "काव्य-संकलन" : "Literary Collection"}
        title={isHi ? "कविताएँ" : "Poetry"}
        description={
          isHi
            ? "तीन दशकों की समकालीन हिन्दी कविताएँ, अनुवाद और छन्द-मुक्त रचनाएँ।"
            : "Selected Hindi poems and English translations from three decades of writing."
        }
        breadcrumbs={[
          { label: isHi ? "मुख्य पृष्ठ" : "Home", href: localizePath("/", lang) },
          { label: isHi ? "कविताएँ" : "Poetry" },
        ]}
      />

      <main className="flex-1 py-14 sm:py-20">
        <div className="max-w-[1400px] mx-auto px-5 sm:px-7 space-y-14">
          {/* Featured Poem */}
          {featuredPoem && (
            <section className="bg-white border border-[#E8E5DF] rounded-sm p-7 sm:p-11">
              <p className="font-sans text-xs uppercase tracking-[0.2em] text-[#C2643F] font-semibold">
                {isHi ? "प्रमुख कविता" : "Featured Poem"}
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-medium mt-2">
                <Link
                  href={localizePath(`/poetry/${featuredPoem.slug}`, lang)}
                  className="hover:text-[#14666B] transition-colors"
                >
                  {isHi && featuredPoem.title_hi
                    ? featuredPoem.title_hi
                    : featuredPoem.title}
                </Link>
              </h2>
              <div className="mt-6 max-w-2xl">
                <PoetryRenderer
                  content={
                    (isHi && featuredPoem.content_hi
                      ? featuredPoem.content_hi
                      : featuredPoem.content
                    )
                      .split(/\n{2,}/)
                      .slice(0, 2)
                      .join("\n\n")
                  }
                  lang={isHi && featuredPoem.content_hi ? "hi" : featuredPoem.language}
                />
              </div>
              <div className="mt-6">
                <Link
                  href={localizePath(`/poetry/${featuredPoem.slug}`, lang)}
                  className="inline-flex items-center gap-1.5 font-sans text-sm font-semibold text-[#14666B] hover:text-[#C2643F]"
                >
                  <span>{isHi ? "पूरी कविता पढ़ें" : "Read full poem"}</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </section>
          )}

          {/* Search & Category Filter */}
          <section className="flex flex-col sm:flex-row gap-4 justify-between items-stretch sm:items-center">
            <div className="relative max-w-sm w-full">
              <Search className="w-4 h-4 text-[#777777] absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="search"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder={isHi ? "कविता खोजें..." : "Search poems..."}
                className="w-full pl-10 pr-4 py-2.5 bg-white border border-[#E8E5DF] rounded-sm font-sans text-sm focus:outline-none focus:border-[#14666B]"
              />
            </div>

            {categories.length > 0 && (
              <div className="flex flex-wrap gap-2 font-sans text-sm">
                <button
                  type="button"
                  onClick={() => setSelectedCat("all")}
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
                    onClick={() => setSelectedCat(cat.slug)}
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
          </section>

          {/* Poems List */}
          {filteredPoems.length > 0 ? (
            <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredPoems.map((poem) => (
                <article
                  key={poem.id}
                  className="bg-white border border-[#E8E5DF] rounded-sm p-6 flex flex-col hover:border-[#14666B]/50 transition-colors"
                >
                  <div className="flex items-center justify-between gap-2 font-sans text-xs text-[#C2643F] uppercase tracking-wider font-semibold">
                    <span>
                      {(isHi && poem.category?.name_hi
                        ? poem.category.name_hi
                        : poem.category?.name) ||
                        (poem.language === "hi" ? "हिन्दी कविता" : "Poem")}
                    </span>
                    <Feather className="w-3.5 h-3.5 opacity-60" />
                  </div>
                  <h3 className="mt-2 font-display text-2xl font-medium">
                    <Link
                      href={localizePath(`/poetry/${poem.slug}`, lang)}
                      className="hover:text-[#14666B] transition-colors"
                    >
                      {isHi && poem.title_hi ? poem.title_hi : poem.title}
                    </Link>
                  </h3>
                  <p className="mt-3 text-sm text-[#555555] whitespace-pre-line line-clamp-4 flex-1 leading-relaxed">
                    {isHi && poem.content_hi ? poem.content_hi : poem.content}
                  </p>
                  <div className="mt-5 pt-3 border-t border-[#E8E5DF]">
                    <Link
                      href={localizePath(`/poetry/${poem.slug}`, lang)}
                      className="inline-flex items-center gap-1.5 font-sans text-sm font-medium text-[#14666B] hover:text-[#C2643F]"
                    >
                      <span>{isHi ? "पढ़ें" : "Read poem"}</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                </article>
              ))}
            </section>
          ) : (
            <div className="bg-white border border-[#E8E5DF] rounded-sm p-10 text-center">
              <p className="text-lg text-[#555555]">
                {poems.length === 0
                  ? isHi
                    ? "कविताएँ अभी डेटाबेस में जोड़ी जा रही हैं। इस बीच आप ऑडियोबुक पृष्ठ पर कविताएँ सुन सकते हैं।"
                    : "Poems are being added to the digital library via the CMS. In the meantime, you can listen to narrated poems on the Audiobooks page."
                  : isHi
                    ? "खोज के अनुरूप कोई कविता नहीं मिली।"
                    : "No poems match your search."}
              </p>
              <div className="mt-5">
                <Link
                  href={localizePath("/audiobooks", lang)}
                  className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#14666B] text-white font-sans text-sm font-medium rounded-sm hover:bg-[#0E4B4F]"
                >
                  {isHi ? "ऑडियोबुक सुनें" : "Listen to Audiobooks"}
                </Link>
              </div>
            </div>
          )}
        </div>
      </main>

      <Footer lang={lang} />
    </div>
  );
}
