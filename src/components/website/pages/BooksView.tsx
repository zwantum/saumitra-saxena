import React from "react";
import Link from "next/link";
import type { Book, Language } from "@/types/database";
import { localizePath } from "@/lib/i18n/dictionary";
import { Header } from "@/components/website/Header";
import { Footer } from "@/components/website/Footer";

function resolveBookRoute(book: Book): string {
  if (book.detail_route) return book.detail_route;
  switch (book.slug) {
    case "mitra":
      return "/mitra";
    case "i-like-to-wash-my-face-with-seawater":
      return "/i-like-to-wash-my-face-with-seawater";
    case "kahin-door-jakar-dam-todne-ka-man-hota-hai":
      return "/kahin-door-jakar";
    case "ek-swapnadrashta-ka-romanticism":
    case "dreams-of-a-psychopath":
      return "/ek-swapnadrashta-ka-romanticism";
    default:
      return `/books/${book.slug}`;
  }
}

export function BooksView({ books, lang }: { books: Book[]; lang: Language }) {
  const isHi = lang === "hi";
  const featuredBook = books.find((b) => b.featured) || books[0];
  const otherBooks = books.filter((b) => b.id !== featuredBook?.id);

  return (
    <div
      lang={lang}
      className="min-h-screen flex flex-col bg-[#f5f1e8] text-[#1c1b19]"
    >
      {/* Dark Editorial Hero */}
      <div className="relative bg-[#0f1418] text-[#f5f1e8]">
        <Header lang={lang} variant="overlay" />

        <section className="relative pt-44 sm:pt-48 pb-16 sm:pb-24 overflow-hidden">
          <div
            className="pointer-events-none absolute inset-0 opacity-35"
            style={{
              background:
                "radial-gradient(ellipse at 25% 40%, rgba(201,162,74,0.16) 0%, transparent 58%)",
            }}
          />
          <div className="relative z-10 max-w-[1400px] mx-auto px-5 sm:px-9 lg:px-12 flex flex-col lg:flex-row lg:items-end justify-between gap-8">
            <div>
              <p className="inline-flex items-center gap-3.5 text-xs sm:text-sm uppercase tracking-[0.22em] text-[#dcbd6c] font-semibold">
                <span className="w-7 h-px bg-[#c9a24a]" aria-hidden="true" />
                <span>
                  {isHi
                    ? "पुस्तक-संग्रह · 2008–2026"
                    : "The Library · 2008–2026"}
                </span>
              </p>
              <h1 className="font-display text-5xl sm:text-6xl lg:text-[4.5rem] font-medium leading-[1.06] mt-4 text-[#f5f1e8]">
                {isHi ? "पुस्तकें" : "Books"}
              </h1>
              <p className="mt-4 text-lg sm:text-xl text-[#f5f1e8]/82 max-w-2xl leading-relaxed">
                {isHi
                  ? "उपन्यास, कहानी-संग्रह, कविता-संग्रह और उनके अंग्रेज़ी अनुवाद।"
                  : "Novels, short story collections, poetry volumes, and their English translations."}
              </p>
            </div>

            <div className="flex flex-wrap gap-8 border-t lg:border-t-0 border-[#f5f1e8]/15 pt-6 lg:pt-0 text-sm">
              <div>
                <b className="block font-display text-3xl text-[#dcbd6c] font-medium">
                  7
                </b>
                <span className="text-[#f5f1e8]/75">
                  {isHi ? "पुस्तकें" : "books"}
                </span>
              </div>
              <div>
                <b className="block font-display text-3xl text-[#dcbd6c] font-medium">
                  3
                </b>
                <span className="text-[#f5f1e8]/75">
                  {isHi ? "ऑडियोबुक" : "audiobooks"}
                </span>
              </div>
              <div>
                <b className="block font-display text-3xl text-[#dcbd6c] font-medium">
                  2006
                </b>
                <span className="text-[#f5f1e8]/75">
                  {isHi ? "ज्ञानपीठ पुरस्कार" : "Jnanpith Award"}
                </span>
              </div>
            </div>
          </div>
        </section>
      </div>

      <main className="flex-1">
        {/* Featured Book on Warm Paper */}
        {featuredBook && (
          <section className="py-20 sm:py-28 bg-[#f5f1e8] border-b border-[#dcd3c1]">
            <div className="max-w-[1400px] mx-auto px-5 sm:px-9 lg:px-12 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
              <div className="lg:col-span-5">
                <div className="bg-gradient-to-b from-[#ebe4d4] to-[#e2d9c6] p-10 sm:p-14 flex items-center justify-center">
                  {featuredBook.cover_image && (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      src={featuredBook.cover_image}
                      alt={
                        isHi && featuredBook.title_hi
                          ? featuredBook.title_hi
                          : featuredBook.title
                      }
                      className="w-56 sm:w-64 h-auto shadow-[0_24px_44px_-14px_rgba(28,27,25,0.45)]"
                    />
                  )}
                </div>
              </div>

              <div className="lg:col-span-7">
                <p className="inline-flex items-center gap-3.5 text-xs uppercase tracking-[0.22em] text-[#7a5a16] font-semibold">
                  <span
                    className="w-7 h-px bg-[#7a5a16]/70"
                    aria-hidden="true"
                  />
                  <span>
                    {isHi ? "प्रमुख कृति" : "Featured"}
                    {featuredBook.category
                      ? ` · ${
                          isHi && featuredBook.category_hi
                            ? featuredBook.category_hi
                            : featuredBook.category
                        }`
                      : ""}
                  </span>
                </p>

                <h2 className="font-display text-3xl sm:text-5xl font-medium mt-3 text-[#1c1b19] leading-[1.1]">
                  {isHi && featuredBook.title_hi
                    ? featuredBook.title_hi
                    : featuredBook.title}
                </h2>

                <p className="mt-5 text-lg sm:text-xl text-[#3b3933] leading-relaxed max-w-2xl">
                  {isHi && featuredBook.description_hi
                    ? featuredBook.description_hi
                    : featuredBook.description}
                </p>

                <div className="mt-5 flex flex-wrap gap-x-6 gap-y-2 text-sm text-[#5f5a50]">
                  {(featuredBook.publisher || featuredBook.publisher_hi) && (
                    <span>
                      {isHi && featuredBook.publisher_hi
                        ? featuredBook.publisher_hi
                        : featuredBook.publisher}
                    </span>
                  )}
                  {featuredBook.publication_year && (
                    <span>{featuredBook.publication_year}</span>
                  )}
                  {featuredBook.pages && (
                    <span>
                      {featuredBook.pages} {isHi ? "पृष्ठ" : "pages"}
                    </span>
                  )}
                  {featuredBook.isbn && <span>ISBN {featuredBook.isbn}</span>}
                </div>

                <div className="mt-8 flex flex-wrap gap-3.5">
                  <Link
                    href={localizePath(resolveBookRoute(featuredBook), lang)}
                    className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-full bg-[#c9a24a] hover:bg-[#dcbd6c] text-[#0f1418] font-medium text-base transition-colors"
                  >
                    <span>{isHi ? "विस्तार से देखें" : "Explore the book"}</span>
                    <span aria-hidden="true">→</span>
                  </Link>
                  {featuredBook.purchase_links?.map((link, idx) => (
                    <a
                      key={idx}
                      href={link.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full border border-[#1c1b19]/30 text-[#1c1b19] hover:border-[#7a5a16] hover:text-[#7a5a16] font-medium text-base transition-colors"
                    >
                      <span>
                        {isHi && link.label_hi ? link.label_hi : link.label}
                      </span>
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </section>
        )}

        {/* All Published Books on Wall Tone */}
        <section className="py-20 sm:py-28 bg-[#ebe4d4]">
          <div className="max-w-[1400px] mx-auto px-5 sm:px-9 lg:px-12">
            <p className="inline-flex items-center gap-3.5 text-xs uppercase tracking-[0.22em] text-[#7a5a16] font-semibold">
              <span className="w-7 h-px bg-[#7a5a16]/70" aria-hidden="true" />
              <span>{isHi ? "सभी कृतियाँ" : "Complete Shelf"}</span>
            </p>
            <h2 className="font-display text-3xl sm:text-5xl font-medium mt-3 text-[#1c1b19]">
              {isHi ? "सभी पुस्तकें" : "All published books"}
            </h2>

            <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-10">
              {otherBooks.map((book) => {
                const route = localizePath(resolveBookRoute(book), lang);
                const title =
                  isHi && book.title_hi ? book.title_hi : book.title;
                const desc =
                  isHi && book.description_hi
                    ? book.description_hi
                    : book.description;

                return (
                  <article
                    key={book.id}
                    className="group relative flex flex-col"
                  >
                    <Link
                      href={route}
                      className="block bg-gradient-to-b from-[#e2d9c6] to-[#d6ccb6] p-8 sm:p-10 flex items-end justify-center min-h-[300px]"
                    >
                      {book.cover_image && (
                        // eslint-disable-next-line @next/next/no-img-element
                        <img
                          src={book.cover_image}
                          alt={title}
                          loading="lazy"
                          className="h-56 w-auto object-contain shadow-[0_22px_38px_-14px_rgba(28,27,25,0.45)] transition-transform duration-300 group-hover:-translate-y-1.5"
                        />
                      )}
                    </Link>

                    <div className="pt-5 flex-1 flex flex-col">
                      <p className="text-xs uppercase tracking-[0.16em] text-[#5f5a50]">
                        {isHi && book.category_hi
                          ? book.category_hi
                          : book.category}
                        {book.publication_year
                          ? ` · ${book.publication_year}`
                          : ""}
                      </p>
                      <h3 className="font-display text-2xl font-medium mt-2 leading-snug text-[#1c1b19] group-hover:text-[#7a5a16] transition-colors">
                        <Link href={route}>{title}</Link>
                      </h3>
                      {(book.publisher || book.publisher_hi) && (
                        <p className="mt-1 text-sm text-[#5f5a50]">
                          {isHi && book.publisher_hi
                            ? book.publisher_hi
                            : book.publisher}
                        </p>
                      )}
                      <p className="mt-3 text-base text-[#3b3933] leading-relaxed flex-1">
                        {desc}
                      </p>
                      <div className="mt-4 pt-3 border-t border-[#dcd3c1]">
                        <Link
                          href={route}
                          className="inline-flex items-center gap-1.5 text-sm font-medium text-[#7a5a16]"
                        >
                          <span>{isHi ? "पुस्तक देखें" : "View book"}</span>
                          <span
                            className="transition-transform group-hover:translate-x-1"
                            aria-hidden="true"
                          >
                            →
                          </span>
                        </Link>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </section>
      </main>

      <Footer lang={lang} />
    </div>
  );
}
