import React from "react";
import Link from "next/link";
import { Video as VideoIcon } from "lucide-react";
import type { VideoItem, Language } from "@/types/database";
import { localizePath } from "@/lib/i18n/dictionary";
import { Header } from "@/components/website/Header";
import { Footer } from "@/components/website/Footer";

function extractYouTubeId(url: string): string | null {
  const match = url.match(/(?:v=|youtu\.be\/|embed\/)([A-Za-z0-9_-]{11})/);
  return match ? match[1] : null;
}

export function VideosView({
  videos,
  lang,
}: {
  videos: VideoItem[];
  lang: Language;
}) {
  const isHi = lang === "hi";
  const featured = videos.find((v) => v.featured) || videos[0];

  const placeholderSlots = isHi
    ? [
        { title: "अमरचित्र विमोचन", sub: "वीडियो शीघ्र" },
        { title: "कविता-पाठ और संवाद", sub: "वीडियो शीघ्र" },
        { title: "सबसे पहले सन्देश — पाठ", sub: "वीडियो शीघ्र" },
      ]
    : [
        { title: "Amarchitra launch reading", sub: "Video soon" },
        { title: "Poetry reading & conversation", sub: "Video soon" },
        { title: "Reading from Sabse Pahle Sandesh", sub: "Video soon" },
      ];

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
                "radial-gradient(ellipse at 70% 35%, rgba(201,162,74,0.16) 0%, transparent 58%)",
            }}
          />
          <div className="relative z-10 max-w-[1400px] mx-auto px-5 sm:px-9 lg:px-12 flex flex-col lg:flex-row lg:items-end justify-between gap-8">
            <div>
              <p className="inline-flex items-center gap-3.5 text-xs sm:text-sm uppercase tracking-[0.22em] text-[#dcbd6c] font-semibold">
                <span className="w-7 h-px bg-[#c9a24a]" aria-hidden="true" />
                <span>
                  {isHi
                    ? "संवाद और पाठ"
                    : "Readings & conversations"}
                </span>
              </p>
              <h1 className="font-display text-5xl sm:text-6xl lg:text-[4.5rem] font-medium leading-[1.06] mt-4 text-[#f5f1e8]">
                {isHi ? "वीडियो" : "Videos"}
              </h1>
              <p className="mt-4 text-lg sm:text-xl text-[#f5f1e8]/82 max-w-2xl leading-relaxed">
                {isHi
                  ? "कविता-पाठ, पुस्तक विमोचन, साक्षात्कार और साहित्यिक संवाद।"
                  : "Poetry readings, book launches, interviews, and literary conversations."}
              </p>
            </div>

            <Link
              href={localizePath("/audiobooks", lang)}
              className="self-start lg:self-end inline-flex items-center gap-2.5 px-7 py-3.5 rounded-full border border-[#f5f1e8]/60 text-[#f5f1e8] hover:bg-[#f5f1e8]/10 font-medium text-base transition-colors"
            >
              <span>
                {isHi ? "ऑडियोबुक सुनिए" : "Listen to audiobooks"}
              </span>
              <span aria-hidden="true">→</span>
            </Link>
          </div>
        </section>
      </div>

      <main className="flex-1">
        {videos.length > 0 ? (
          <>
            {featured && (
              <section className="py-20 sm:py-28 bg-[#f5f1e8] border-b border-[#dcd3c1]">
                <div className="max-w-[1400px] mx-auto px-5 sm:px-9 lg:px-12">
                  <p className="inline-flex items-center gap-3.5 text-xs uppercase tracking-[0.22em] text-[#7a5a16] font-semibold">
                    <span
                      className="w-7 h-px bg-[#7a5a16]/70"
                      aria-hidden="true"
                    />
                    <span>{isHi ? "प्रमुख वीडियो" : "Featured Video"}</span>
                  </p>
                  <h2 className="font-display text-3xl sm:text-5xl font-medium mt-3 text-[#1c1b19]">
                    {isHi && featured.title_hi
                      ? featured.title_hi
                      : featured.title}
                  </h2>

                  {extractYouTubeId(featured.youtube_url) && (
                    <div className="mt-8 aspect-video w-full overflow-hidden border border-[#dcd3c1] bg-[#0f1418]">
                      <iframe
                        src={`https://www.youtube-nocookie.com/embed/${extractYouTubeId(
                          featured.youtube_url
                        )}`}
                        title={featured.title}
                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                        allowFullScreen
                        className="w-full h-full"
                      />
                    </div>
                  )}

                  {(featured.description || featured.description_hi) && (
                    <p className="mt-6 text-lg text-[#3b3933] max-w-3xl leading-relaxed">
                      {isHi && featured.description_hi
                        ? featured.description_hi
                        : featured.description}
                    </p>
                  )}
                </div>
              </section>
            )}

            <section className="py-20 sm:py-28 bg-[#ebe4d4]">
              <div className="max-w-[1400px] mx-auto px-5 sm:px-9 lg:px-12">
                <p className="inline-flex items-center gap-3.5 text-xs uppercase tracking-[0.22em] text-[#7a5a16] font-semibold">
                  <span
                    className="w-7 h-px bg-[#7a5a16]/70"
                    aria-hidden="true"
                  />
                  <span>{isHi ? "सभी रिकॉर्डिंग" : "Archive"}</span>
                </p>
                <h2 className="font-display text-3xl sm:text-5xl font-medium mt-3 text-[#1c1b19]">
                  {isHi ? "सभी वीडियो" : "All recordings"}
                </h2>

                <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                  {videos.map((vid) => {
                    const ytId = extractYouTubeId(vid.youtube_url);
                    const title =
                      isHi && vid.title_hi ? vid.title_hi : vid.title;
                    return (
                      <article
                        key={vid.id}
                        className="bg-[#fbf9f4] border border-[#dcd3c1] overflow-hidden flex flex-col"
                      >
                        {ytId ? (
                          <div className="aspect-video bg-[#0f1418]">
                            <iframe
                              src={`https://www.youtube-nocookie.com/embed/${ytId}`}
                              title={title}
                              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                              allowFullScreen
                              className="w-full h-full"
                              loading="lazy"
                            />
                          </div>
                        ) : vid.thumbnail_url ? (
                          // eslint-disable-next-line @next/next/no-img-element
                          <img
                            src={vid.thumbnail_url}
                            alt={title}
                            className="w-full aspect-video object-cover"
                            loading="lazy"
                          />
                        ) : null}
                        <div className="p-6 flex-1 flex flex-col">
                          <h3 className="font-display text-2xl font-medium text-[#1c1b19]">
                            {title}
                          </h3>
                          {(vid.description || vid.description_hi) && (
                            <p className="mt-2.5 text-base text-[#3b3933] line-clamp-2 flex-1">
                              {isHi && vid.description_hi
                                ? vid.description_hi
                                : vid.description}
                            </p>
                          )}
                          <a
                            href={vid.youtube_url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="mt-5 inline-flex items-center gap-1.5 text-sm font-medium text-[#7a5a16] hover:underline"
                          >
                            <span>
                              {isHi
                                ? `${vid.platform} पर देखें`
                                : `Watch on ${vid.platform}`}
                            </span>
                            <span aria-hidden="true">→</span>
                          </a>
                        </div>
                      </article>
                    );
                  })}
                </div>
              </div>
            </section>
          </>
        ) : (
          <section className="py-20 sm:py-28 bg-[#f5f1e8]">
            <div className="max-w-[1400px] mx-auto px-5 sm:px-9 lg:px-12">
              <p className="inline-flex items-center gap-3.5 text-xs uppercase tracking-[0.22em] text-[#7a5a16] font-semibold">
                <span className="w-7 h-px bg-[#7a5a16]/70" aria-hidden="true" />
                <span>{isHi ? "शीघ्र" : "Coming Soon"}</span>
              </p>
              <h2 className="font-display text-3xl sm:text-5xl font-medium mt-3 text-[#1c1b19]">
                {isHi
                  ? "पाठ, विमोचन और बातचीत"
                  : "Readings, launches and conversations"}
              </h2>
              <p className="mt-4 text-lg text-[#3b3933] max-w-2xl">
                {isHi
                  ? "विमोचन समारोह, कविता-पाठ और साक्षात्कार के वीडियो यहाँ प्रकाशित किए जाएँगे।"
                  : "Author readings, book launch recordings, and interviews will be published here."}
              </p>

              <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6">
                {placeholderSlots.map((slot) => (
                  <div
                    key={slot.title}
                    className="aspect-video border-[1.5px] border-dashed border-[#7a5a16]/70 rounded-xl p-6 flex flex-col items-center justify-center text-center gap-2.5 text-[#7a5a16]"
                    style={{
                      background:
                        "repeating-linear-gradient(135deg, rgba(201,162,74,0.08) 0 12px, transparent 12px 24px)",
                    }}
                  >
                    <VideoIcon className="w-8 h-8 opacity-80" />
                    <b className="font-display text-lg font-medium text-[#3b3933]">
                      {slot.title}
                    </b>
                    <small className="text-xs uppercase tracking-[0.16em] text-[#5f5a50]">
                      {slot.sub}
                    </small>
                  </div>
                ))}
              </div>
            </div>
          </section>
        )}
      </main>

      <Footer lang={lang} />
    </div>
  );
}
