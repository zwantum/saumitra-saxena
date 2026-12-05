import React from "react";
import Link from "next/link";
import type { Language } from "@/types/database";
import { AUTHOR_PROFILE } from "@/data/author-content";
import { localizePath } from "@/lib/i18n/dictionary";
import { Header } from "@/components/website/Header";
import { Footer } from "@/components/website/Footer";

export function AboutView({ lang }: { lang: Language }) {
  const isHi = lang === "hi";
  const paragraphs = isHi
    ? AUTHOR_PROFILE.bioParagraphs_hi
    : AUTHOR_PROFILE.bioParagraphs_en;

  const facts = isHi
    ? [
        { num: "2006", label: "भारतीय ज्ञानपीठ नवलेखन पुरस्कार" },
        { num: "200+", label: "प्रकाशित कविताएँ व कहानियाँ" },
        { num: "7", label: "प्रकाशित पुस्तकें" },
        { num: "3", label: "ऑडियोबुक (हरीश भिमानी के स्वर में)" },
      ]
    : [
        { num: "2006", label: "Bharatiya Jnanpith Navlekhan Award" },
        { num: "200+", label: "poems published in leading journals" },
        { num: "7", label: "published books" },
        { num: "3", label: "audiobooks narrated by Harish Bhimani" },
      ];

  const milestones = isHi
    ? [
        {
          title: "अमरचित्र — भाग 1 : वैष्णवी",
          meta: "उपन्यास · वाणी प्रकाशन, 2026",
          line: "बंगाल की वैष्णव परंपरा की पृष्ठभूमि पर 21 पर्वों और 658 पृष्ठों का उपन्यास।",
          href: "/amar-chitra",
        },
        {
          title: "सबसे पहले सन्देश",
          meta: "कहानी-संग्रह · वाणी प्रकाशन, 2026",
          line: "नौ कहानियाँ — मेरठ 1914 से समकालीन स्मृति तक।",
          href: "/sabse-pahle-sandesh",
        },
        {
          title: "मित्र",
          meta: "कविता-संग्रह · भारतीय ज्ञानपीठ, 2008",
          line: "ज्ञानपीठ नवलेखन पुरस्कार से सम्मानित और लाइब्रेरी ऑफ़ कांग्रेस में संग्रहीत।",
          href: "/mitra",
        },
        {
          title: "ऑडियोबुक",
          meta: "श्रवण-कक्ष · हरीश भिमानी",
          line: "महाभारत के ‘समय’ की आवाज़ में तीन काव्य-कृतियाँ।",
          href: "/audiobooks",
        },
      ]
    : [
        {
          title: "Amarchitra — Part One: Vaishnavi",
          meta: "Novel · Vani Prakashan, 2026",
          line: "Saumitra’s first novel, set against Bengal’s Vaishnava tradition — 658 pages in 21 parvas.",
          href: "/amar-chitra",
        },
        {
          title: "Sabse Pahle Sandesh",
          meta: "Stories · Vani Prakashan, 2026",
          line: "Nine stories. The title story: Meerut, 1914 — pigeons, a love, and the First World War.",
          href: "/sabse-pahle-sandesh",
        },
        {
          title: "Mitra",
          meta: "Poems · Bharatiya Jnanpith, 2008",
          line: "Recipient of the Bharatiya Jnanpith Navlekhan Award (2006); held in the Library of Congress.",
          href: "/mitra",
        },
        {
          title: "Audiobooks",
          meta: "Listening Room · Harish Bhimani",
          line: "Three books of poetry narrated by Harish Bhimani — the voice of Time in Mahabharat.",
          href: "/audiobooks",
        },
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
                "radial-gradient(ellipse at 75% 35%, rgba(201,162,74,0.16) 0%, transparent 58%)",
            }}
          />
          <div className="relative z-10 max-w-[1400px] mx-auto px-5 sm:px-9 lg:px-12 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            <div className="lg:col-span-7">
              <p className="inline-flex items-center gap-3.5 text-xs sm:text-sm uppercase tracking-[0.22em] text-[#dcbd6c] font-semibold">
                <span className="w-7 h-px bg-[#c9a24a]" aria-hidden="true" />
                <span>
                  {isHi
                    ? "कवि · कथाकार · वैज्ञानिक"
                    : "Poet · storyteller · scientist"}
                </span>
              </p>

              <h1 className="font-display text-5xl sm:text-6xl lg:text-[4.5rem] font-medium leading-[1.05] mt-4 text-[#f5f1e8]">
                {isHi ? "सौमित्र" : "Saumitra Saxena"}{" "}
                {!isHi && (
                  <span
                    lang="hi"
                    aria-hidden="true"
                    className="block sm:inline font-hi-display text-3xl sm:text-4xl text-[#dcbd6c] sm:ml-3 font-normal"
                  >
                    सौमित्र
                  </span>
                )}
              </h1>

              <p className="mt-5 text-lg sm:text-xl text-[#f5f1e8]/85 max-w-2xl leading-relaxed">
                {isHi
                  ? "तीस बरसों से हिन्दी कविता और कथा-लेखन; भारतीय ज्ञानपीठ नवलेखन पुरस्कार से सम्मानित और स्वच्छ ऊर्जा व जलवायु विज्ञान के वरिष्ठ शोधकर्ता।"
                  : "Thirty years of Hindi poetry and fiction. Recipient of the Bharatiya Jnanpith Navlekhan Award, and a senior research scientist working on clean energy and climate-change mitigation."}
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <Link
                  href={localizePath("/books", lang)}
                  className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-full bg-[#c9a24a] hover:bg-[#dcbd6c] text-[#0f1418] font-medium text-base transition-colors"
                >
                  <span>{isHi ? "सभी पुस्तकें देखें" : "Explore the books"}</span>
                  <span aria-hidden="true">→</span>
                </Link>
                <Link
                  href={localizePath("/contact", lang)}
                  className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full border border-[#f5f1e8]/60 text-[#f5f1e8] hover:bg-[#f5f1e8]/10 font-medium text-base transition-colors"
                >
                  <span>{isHi ? "सौमित्र को लिखिए" : "Write to Saumitra"}</span>
                </Link>
              </div>
            </div>

            <div className="lg:col-span-5">
              <figure className="relative mx-auto max-w-[420px] lg:ml-auto">
                <div className="overflow-hidden rounded-sm border border-[#c9a24a]/30 bg-[#1b2430] shadow-2xl">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src="/assets/amarchitra/img/author-800.webp"
                    alt={
                      isHi
                        ? "सौमित्र, जयदेव पीठ, केन्दुली में"
                        : "Saumitra at Jayadeva Peeth, Kenduli, Odisha"
                    }
                    className="w-full h-auto object-cover"
                  />
                </div>
                <figcaption className="mt-3 text-sm text-[#f5f1e8]/65 italic">
                  {isHi
                    ? "जयदेव पीठ, केन्दुबिल्व (केन्दुली), ओडिशा"
                    : "At Jayadeva Peeth, Kendubilva (Kenduli), Odisha"}
                </figcaption>
              </figure>
            </div>
          </div>
        </section>
      </div>

      {/* Main Biography Band on Warm Paper */}
      <main className="flex-1">
        <section className="py-20 sm:py-28 bg-[#f5f1e8] border-b border-[#dcd3c1]">
          <div className="max-w-[1400px] mx-auto px-5 sm:px-9 lg:px-12 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
            <div className="lg:col-span-7">
              <p className="inline-flex items-center gap-3.5 text-xs uppercase tracking-[0.22em] text-[#7a5a16] font-semibold">
                <span className="w-7 h-px bg-[#7a5a16]/70" aria-hidden="true" />
                <span>{isHi ? "परिचय" : "Biography"}</span>
              </p>
              <h2 className="font-display text-3xl sm:text-5xl font-medium mt-3 text-[#1c1b19] leading-[1.12]">
                {isHi ? "दो दुनियाओं के बीच" : "A poet between two worlds"}
              </h2>

              <div className="mt-8 space-y-6 text-lg sm:text-[1.1875rem] leading-[1.78] text-[#3b3933]">
                {paragraphs.map((p, idx) => (
                  <p key={idx}>{p}</p>
                ))}
                <p>
                  {isHi
                    ? "मेरठ में जन्मे सौमित्र केमिकल इंजीनियरिंग में पीएच.डी. के लिए शिकागो गए और तब से अधिकतर भारत से बाहर रहे हैं। आज वे मध्य-पूर्व के एक अग्रणी विश्वविद्यालय में वैज्ञानिक हैं और स्वच्छ ऊर्जा तथा जलवायु-परिवर्तन शमन पर शोध करते हैं।"
                    : "Born in Meerut, he went to Chicago for a PhD in chemical engineering and has lived mostly outside India since. Today he is a scientist at a leading university in the Middle East, working on clean energy and climate-change mitigation."}
                </p>
              </div>
            </div>

            <div className="lg:col-span-5 lg:pt-14">
              <ul className="border-t border-[#dcd3c1]">
                {facts.map((fact) => (
                  <li
                    key={fact.num}
                    className="py-6 border-b border-[#dcd3c1] flex items-baseline gap-6"
                  >
                    <b className="font-display text-4xl sm:text-5xl font-medium text-[#7a5a16] min-w-[96px]">
                      {fact.num}
                    </b>
                    <span className="text-base sm:text-lg text-[#3b3933]">
                      {fact.label}
                    </span>
                  </li>
                ))}
              </ul>

              <div className="mt-8 p-6 sm:p-8 bg-[#ebe4d4] border border-[#dcd3c1]">
                <p className="text-xs uppercase tracking-[0.2em] text-[#7a5a16] font-semibold">
                  {isHi ? "संग्रह और सम्मान" : "Recognition & Archive"}
                </p>
                <p className="mt-3 text-base sm:text-lg text-[#3b3933] leading-relaxed">
                  {isHi
                    ? "उनका पहला कविता-संग्रह ‘मित्र’ वाशिंगटन डी.सी. स्थित लाइब्रेरी ऑफ़ कांग्रेस में संग्रहीत है, और हरीश भिमानी ने उनकी तीन काव्य-पुस्तकों को अपनी आवाज़ दी है।"
                    : "His debut collection Mitra is held in the Library of Congress in Washington, D.C., and Harish Bhimani — the voice of Time in Mahabharat — has narrated three of his books of poetry."}
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Selected Works Band */}
        <section className="py-20 sm:py-28 bg-[#ebe4d4]">
          <div className="max-w-[1400px] mx-auto px-5 sm:px-9 lg:px-12">
            <p className="inline-flex items-center gap-3.5 text-xs uppercase tracking-[0.22em] text-[#7a5a16] font-semibold">
              <span className="w-7 h-px bg-[#7a5a16]/70" aria-hidden="true" />
              <span>{isHi ? "प्रमुख कृतियाँ" : "Selected Works"}</span>
            </p>
            <h2 className="font-display text-3xl sm:text-5xl font-medium mt-3 text-[#1c1b19]">
              {isHi ? "रचनाएँ और आवाज़" : "Books, stories and voice"}
            </h2>

            <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {milestones.map((item) => (
                <Link
                  key={item.href}
                  href={localizePath(item.href, lang)}
                  className="group bg-[#fbf9f4] border border-[#dcd3c1] p-7 flex flex-col hover:border-[#7a5a16] transition-colors"
                >
                  <p className="text-xs uppercase tracking-[0.16em] text-[#5f5a50]">
                    {item.meta}
                  </p>
                  <h3 className="font-display text-2xl font-medium mt-2.5 text-[#1c1b19] group-hover:text-[#7a5a16] transition-colors">
                    {item.title}
                  </h3>
                  <p className="mt-3 text-base text-[#3b3933] leading-relaxed flex-1">
                    {item.line}
                  </p>
                  <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-medium text-[#7a5a16]">
                    <span>{isHi ? "पृष्ठ खोलें" : "Explore"}</span>
                    <span
                      className="transition-transform group-hover:translate-x-1"
                      aria-hidden="true"
                    >
                      →
                    </span>
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* Closing Dark Band */}
        <section className="py-20 sm:py-24 bg-[#0f1418] text-[#f5f1e8]">
          <div className="max-w-[1400px] mx-auto px-5 sm:px-9 lg:px-12 flex flex-col lg:flex-row lg:items-end justify-between gap-8">
            <div>
              <p className="inline-flex items-center gap-3.5 text-xs uppercase tracking-[0.22em] text-[#dcbd6c] font-semibold">
                <span className="w-7 h-px bg-[#c9a24a]" aria-hidden="true" />
                <span>{isHi ? "अतिथि-पुस्तिका" : "Visitors’ Book"}</span>
              </p>
              <h2 className="font-display text-3xl sm:text-5xl font-medium mt-3">
                {isHi ? "सौमित्र को लिखिए" : "Write to Saumitra"}
              </h2>
              <p className="mt-4 text-lg text-[#f5f1e8]/78 max-w-xl">
                {isHi
                  ? "किसी कविता पर अपनी बात, कोई याद, कोई सवाल — हर संदेश सीधे सौमित्र तक पहुँचता है।"
                  : "Leave a note for the author — a response to a poem, a memory, a question. Every message reaches Saumitra directly."}
              </p>
            </div>
            <Link
              href={localizePath("/contact", lang)}
              className="self-start lg:self-end inline-flex items-center gap-2.5 px-7 py-3.5 rounded-full bg-[#c9a24a] hover:bg-[#dcbd6c] text-[#0f1418] font-medium text-base transition-colors"
            >
              <span>{isHi ? "संदेश लिखें" : "Write a message"}</span>
              <span aria-hidden="true">→</span>
            </Link>
          </div>
        </section>
      </main>

      <Footer lang={lang} />
    </div>
  );
}
