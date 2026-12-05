import React from "react";
import Link from "next/link";
import { ArrowLeft, MapPin } from "lucide-react";
import type { TravelStory, Language } from "@/types/database";
import { localizePath } from "@/lib/i18n/dictionary";
import { formatDate } from "@/lib/utils";
import { Header } from "@/components/website/Header";
import { Footer } from "@/components/website/Footer";
import { ArticleRenderer } from "@/components/website/ArticleRenderer";

export function TravelDetailView({
  travel,
  relatedTravels,
  lang,
}: {
  travel: TravelStory;
  relatedTravels: TravelStory[];
  lang: Language;
}) {
  const isHi = lang === "hi";
  const title = isHi && travel.title_hi ? travel.title_hi : travel.title;
  const location = isHi && travel.location_hi ? travel.location_hi : travel.location;

  return (
    <div lang={lang} className="min-h-screen flex flex-col bg-[#FAF9F6] text-[#242424]">
      <Header lang={lang} variant="light" />

      <main className="flex-1 py-14 sm:py-20">
        <article className="max-w-4xl mx-auto px-5 sm:px-7">
          <Link
            href={localizePath("/travels", lang)}
            className="inline-flex items-center gap-1.5 font-sans text-sm text-[#777777] hover:text-[#14666B] mb-8"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>{isHi ? "सभी यात्राएँ" : "All Travels"}</span>
          </Link>

          <header className="mb-8">
            {location && (
              <p className="inline-flex items-center gap-1.5 font-sans text-xs uppercase tracking-[0.2em] text-[#C2643F] font-semibold">
                <MapPin className="w-3.5 h-3.5" />
                <span>{location}</span>
              </p>
            )}
            <h1 className="font-display text-4xl sm:text-5xl font-medium text-[#242424] leading-tight mt-2">
              {title}
            </h1>
            {travel.published_at && (
              <p className="mt-3 font-sans text-sm text-[#777777]">
                {formatDate(travel.published_at, lang)}
              </p>
            )}
          </header>

          {travel.featured_image && (
            <figure className="mb-10">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={travel.featured_image}
                alt={title}
                className="w-full max-h-[540px] object-cover rounded-sm border border-[#E8E5DF]"
              />
            </figure>
          )}

          <div className="bg-white border border-[#E8E5DF] rounded-sm p-7 sm:p-11">
            <ArticleRenderer content={travel.content} lang={lang} />
          </div>

          {travel.gallery && travel.gallery.length > 0 && (
            <section className="mt-12">
              <h2 className="font-display text-2xl font-medium mb-6">
                {isHi ? "छायाचित्र दीर्घा" : "Photo Gallery"}
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                {travel.gallery.map((photo, idx) => (
                  <figure
                    key={idx}
                    className="bg-white border border-[#E8E5DF] rounded-sm overflow-hidden"
                  >
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={photo.url}
                      alt={
                        (isHi && photo.caption_hi ? photo.caption_hi : photo.caption) ||
                        title
                      }
                      className="w-full h-64 object-cover"
                      loading="lazy"
                    />
                    {(photo.caption || photo.caption_hi) && (
                      <figcaption className="p-3 text-sm text-[#555555]">
                        {isHi && photo.caption_hi ? photo.caption_hi : photo.caption}
                      </figcaption>
                    )}
                  </figure>
                ))}
              </div>
            </section>
          )}

          {relatedTravels.length > 0 && (
            <section className="mt-14 pt-10 border-t border-[#E8E5DF]">
              <h2 className="font-display text-2xl font-medium mb-6">
                {isHi ? "अन्य यात्राएँ" : "More Travel Stories"}
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                {relatedTravels.slice(0, 2).map((rel) => (
                  <Link
                    key={rel.id}
                    href={localizePath(`/travels/${rel.slug}`, lang)}
                    className="p-5 bg-white border border-[#E8E5DF] rounded-sm hover:border-[#14666B]"
                  >
                    <h3 className="font-display text-xl font-medium">
                      {isHi && rel.title_hi ? rel.title_hi : rel.title}
                    </h3>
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
