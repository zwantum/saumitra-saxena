import React from "react";
import Link from "next/link";
import { ArrowLeft, ExternalLink } from "lucide-react";
import type { Book, Language } from "@/types/database";
import { localizePath } from "@/lib/i18n/dictionary";
import { Header } from "@/components/website/Header";
import { Footer } from "@/components/website/Footer";
import { PageHeading } from "@/components/website/PageHeading";

export function BookDetailView({
  book,
  relatedBooks,
  lang,
}: {
  book: Book;
  relatedBooks: Book[];
  lang: Language;
}) {
  const isHi = lang === "hi";
  const title = isHi && book.title_hi ? book.title_hi : book.title;
  const description =
    isHi && book.description_hi ? book.description_hi : book.description;

  return (
    <div lang={lang} className="min-h-screen flex flex-col bg-[#FAF9F6] text-[#242424]">
      <Header lang={lang} variant="light" />

      <PageHeading
        lang={lang}
        kicker={isHi && book.category_hi ? book.category_hi : book.category || undefined}
        title={title}
        breadcrumbs={[
          { label: isHi ? "मुख्य पृष्ठ" : "Home", href: localizePath("/", lang) },
          { label: isHi ? "पुस्तकें" : "Books", href: localizePath("/books", lang) },
          { label: title },
        ]}
      />

      <main className="flex-1 py-14 sm:py-20">
        <div className="max-w-[1400px] mx-auto px-5 sm:px-7">
          <div className="bg-white border border-[#E8E5DF] rounded-sm p-7 sm:p-11 grid grid-cols-1 md:grid-cols-12 gap-10">
            <div className="md:col-span-4">
              {book.cover_image && (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={book.cover_image}
                  alt={title}
                  className="w-full max-w-[320px] mx-auto rounded-sm shadow-md border border-[#E8E5DF]"
                />
              )}
            </div>

            <div className="md:col-span-8">
              <p className="font-sans text-sm text-[#777777]">
                {isHi ? "लेखक: सौमित्र सक्सेना" : "By Saumitra Saxena"}
              </p>

              <div className="mt-5 text-lg text-[#333333] leading-relaxed">
                <p>{description}</p>
              </div>

              <dl className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-4 border-t border-b border-[#E8E5DF] py-5 font-sans text-sm">
                {(book.publisher || book.publisher_hi) && (
                  <div>
                    <dt className="text-[#777777]">{isHi ? "प्रकाशक" : "Publisher"}</dt>
                    <dd className="font-medium mt-0.5">
                      {isHi && book.publisher_hi ? book.publisher_hi : book.publisher}
                    </dd>
                  </div>
                )}
                {book.publication_year && (
                  <div>
                    <dt className="text-[#777777]">{isHi ? "प्रकाशन वर्ष" : "Year"}</dt>
                    <dd className="font-medium mt-0.5">{book.publication_year}</dd>
                  </div>
                )}
                <div>
                  <dt className="text-[#777777]">{isHi ? "भाषा" : "Language"}</dt>
                  <dd className="font-medium mt-0.5">{book.language}</dd>
                </div>
                {book.isbn && (
                  <div>
                    <dt className="text-[#777777]">ISBN</dt>
                    <dd className="font-medium mt-0.5">{book.isbn}</dd>
                  </div>
                )}
                {book.pages && (
                  <div>
                    <dt className="text-[#777777]">{isHi ? "पृष्ठ" : "Pages"}</dt>
                    <dd className="font-medium mt-0.5">{book.pages}</dd>
                  </div>
                )}
                {book.price_inr && (
                  <div>
                    <dt className="text-[#777777]">{isHi ? "मूल्य" : "Price"}</dt>
                    <dd className="font-medium mt-0.5">₹{book.price_inr}</dd>
                  </div>
                )}
              </dl>

              {book.purchase_links && book.purchase_links.length > 0 && (
                <div className="mt-7 flex flex-wrap gap-3">
                  {book.purchase_links.map((link, idx) => (
                    <a
                      key={idx}
                      href={link.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#14666B] text-white font-sans text-sm font-medium rounded-sm hover:bg-[#0E4B4F] transition-colors"
                    >
                      <span>{isHi && link.label_hi ? link.label_hi : link.label}</span>
                      <ExternalLink className="w-4 h-4" />
                    </a>
                  ))}
                </div>
              )}

              <div className="mt-8">
                <Link
                  href={localizePath("/books", lang)}
                  className="inline-flex items-center gap-1.5 font-sans text-sm text-[#777777] hover:text-[#14666B]"
                >
                  <ArrowLeft className="w-4 h-4" />
                  <span>{isHi ? "सभी पुस्तकें" : "Back to all books"}</span>
                </Link>
              </div>
            </div>
          </div>

          {relatedBooks.length > 0 && (
            <section className="mt-16">
              <h2 className="font-display text-2xl font-medium mb-6">
                {isHi ? "अन्य पुस्तकें" : "More Books"}
              </h2>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-6">
                {relatedBooks.slice(0, 4).map((rel) => (
                  <Link
                    key={rel.id}
                    href={localizePath(rel.detail_route || `/books/${rel.slug}`, lang)}
                    className="group bg-white border border-[#E8E5DF] p-4 rounded-sm hover:border-[#14666B]"
                  >
                    {rel.cover_image && (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img
                        src={rel.cover_image}
                        alt={isHi && rel.title_hi ? rel.title_hi : rel.title}
                        className="w-full aspect-[2/3] object-cover rounded-sm"
                        loading="lazy"
                      />
                    )}
                    <h3 className="mt-3 font-display text-lg font-medium group-hover:text-[#14666B]">
                      {isHi && rel.title_hi ? rel.title_hi : rel.title}
                    </h3>
                  </Link>
                ))}
              </div>
            </section>
          )}
        </div>
      </main>

      <Footer lang={lang} />
    </div>
  );
}
