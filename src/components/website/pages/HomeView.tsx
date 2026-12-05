"use client";

import React, { useEffect, useRef } from "react";
import Link from "next/link";
import type { Language, Book, BlogPost, Poem } from "@/types/database";
import { localizePath } from "@/lib/i18n/dictionary";
import { Header } from "@/components/website/Header";
import { Footer } from "@/components/website/Footer";
import "./home.css";

interface HomeViewProps {
  lang: Language;
  books?: Book[];
  blogs?: BlogPost[];
  poems?: Poem[];
}

export function HomeView({ lang }: HomeViewProps) {
  const isHi = lang === "hi";
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    root.classList.remove("no-js");
    root.classList.add("js");

    const reduce = !!(
      window.matchMedia &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    );

    const early =
      !(window.performance && window.performance.now) ||
      window.performance.now() < 1500;
    if (!reduce && early) {
      root.classList.add("fx");
    }

    const shelf = root.querySelector<HTMLElement>(".shelf");
    const ctl = root.querySelector<HTMLElement>(".shelf-ctl");
    const prev = root.querySelector<HTMLButtonElement>(".sc-prev");
    const next = root.querySelector<HTMLButtonElement>(".sc-next");

    if (!shelf || !ctl || !prev || !next) return;

    let raf = 0;
    const update = () => {
      raf = 0;
      const max = shelf.scrollWidth - shelf.clientWidth;
      const over = max > 2;
      ctl.hidden = !over;
      shelf.tabIndex = over ? 0 : -1;
      prev.disabled = !over || shelf.scrollLeft <= 2;
      next.disabled = !over || shelf.scrollLeft >= max - 2;
    };

    const later = () => {
      if (!raf) {
        raf = window.requestAnimationFrame
          ? window.requestAnimationFrame(update)
          : window.setTimeout(update, 16);
      }
    };

    const step = (dir: number) => {
      const by = Math.max(140, shelf.clientWidth * 0.8) * dir;
      if (shelf.scrollBy) {
        try {
          shelf.scrollBy({
            left: by,
            behavior: reduce ? "auto" : "smooth",
          });
        } catch {
          shelf.scrollLeft += by;
        }
      } else {
        shelf.scrollLeft += by;
      }
      later();
    };

    const onPrev = () => step(-1);
    const onNext = () => step(1);

    prev.addEventListener("click", onPrev);
    next.addEventListener("click", onNext);
    shelf.addEventListener("scroll", later, { passive: true });
    window.addEventListener("load", later);

    let ro: ResizeObserver | null = null;
    if (window.ResizeObserver) {
      ro = new ResizeObserver(later);
      ro.observe(shelf);
    } else {
      window.addEventListener("resize", later);
    }

    update();

    return () => {
      if (raf && window.cancelAnimationFrame) {
        window.cancelAnimationFrame(raf);
      }
      prev.removeEventListener("click", onPrev);
      next.removeEventListener("click", onNext);
      shelf.removeEventListener("scroll", later);
      window.removeEventListener("load", later);
      if (ro) {
        ro.disconnect();
      } else {
        window.removeEventListener("resize", later);
      }
    };
  }, []);

  return (
    <div className="min-h-screen flex flex-col">
      <div className="relative">
        <Header lang={lang} variant="overlay" />

        <div ref={rootRef} className="ss-home no-js" lang={lang}>
          <main className="home-main">
            {/* ── 3.1 HERO ──────────────────────────────────────────── */}
            <section className="hero" id="top" aria-labelledby="hero-h">
              <div className="hero-media">
                <picture>
                  <source
                    media="(max-width: 759.98px)"
                    srcSet="/assets/home/img/hero-m-720.webp 720w, /assets/home/img/hero-m-1080.webp 1080w"
                    sizes="100vw"
                    width={720}
                    height={900}
                    data-slot="hero-m"
                  />
                  <img
                    data-slot="hero"
                    fetchPriority="high"
                    loading="eager"
                    alt={
                      isHi
                        ? "पहाड़ी झील के किनारे सौमित्र; पीछे ग्रेनाइट की ऊँची चट्टानें"
                        : "Saumitra beside a mountain lake, with granite cliffs rising behind him"
                    }
                    src="/assets/home/img/hero-1920.webp"
                    srcSet="/assets/home/img/hero-1280.webp 1280w, /assets/home/img/hero-1920.webp 1920w, /assets/home/img/hero-2560.webp 2560w"
                    sizes="100vw"
                    width={1920}
                    height={1092}
                  />
                </picture>
              </div>
              <div className="hero-txt">
                <p className="kicker">
                  {isHi
                    ? "कवि · कथाकार · वैज्ञानिक"
                    : "Poet · storyteller · scientist"}
                </p>
                <h1 className="h1" id="hero-h">
                  <span className="h1-name">
                    {isHi ? "सौमित्र" : "Saumitra Saxena"}
                  </span>{" "}
                  {isHi ? (
                    <span className="h1-sub" lang="en">
                      Saumitra Saxena
                    </span>
                  ) : (
                    <span className="h1-sig" lang="hi" aria-hidden="true">
                      सौमित्र
                    </span>
                  )}
                </h1>
                <p className="lead">
                  {isHi
                    ? "तीस बरसों की हिंदी कविता और कथा। भारतीय ज्ञानपीठ नवलेखन पुरस्कार से सम्मानित।"
                    : "Thirty years of Hindi poetry and fiction. Recipient of the Bharatiya Jnanpith Navlekhan Award."}
                </p>
                <div className="ctas">
                  <Link
                    className="btn btn-gold"
                    href={localizePath("/amar-chitra", lang)}
                  >
                    {isHi ? "नया उपन्यास — अमरचित्र" : "The new novel — Amarchitra"}{" "}
                    <span className="arr" aria-hidden="true">
                      →
                    </span>
                  </Link>
                  <Link
                    className="btn btn-ghost"
                    href={localizePath("/audiobooks", lang)}
                  >
                    <span>
                      {isHi ? "कविताएँ सुनिए" : "Listen to the poems"}
                    </span>{" "}
                    <svg
                      className="ic i-play"
                      viewBox="0 0 24 24"
                      fill="currentColor"
                      stroke="none"
                      aria-hidden="true"
                      focusable="false"
                    >
                      <path d="M8.4 5.6v12.8c0 .7.8 1.1 1.4.7l9.6-6.4c.5-.4.5-1.1 0-1.5L9.8 4.9c-.6-.4-1.4 0-1.4.7z" />
                    </svg>
                  </Link>
                  <Link className="tlink" href={localizePath("/books", lang)}>
                    {isHi ? "सभी पुस्तकें" : "All the books"}
                  </Link>
                </div>
              </div>
            </section>

            {/* ── 3.2 JUST OUT ──────────────────────────────────────── */}
            <section className="new pad" id="new" aria-labelledby="new-h">
              <div className="wrap">
                <div className="sec-head">
                  <p className="kicker">{isHi ? "नया" : "New"}</p>
                  <h2 className="h2" id="new-h">
                    {isHi ? "हाल में प्रकाशित" : "Just out"}
                  </h2>
                </div>
                <ul className="cards3">
                  <li className="card c-amarchitra">
                    <div className="plinth">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        data-slot="cover-amarchitra"
                        alt=""
                        src="/assets/home/img/cover-amarchitra-480.webp"
                        srcSet="/assets/home/img/cover-amarchitra-240.webp 240w, /assets/home/img/cover-amarchitra-480.webp 480w"
                        sizes="(min-width:1100px) 184px, (min-width:760px) 160px, 59px"
                        width={480}
                        height={782}
                        loading="lazy"
                        decoding="async"
                      />
                    </div>
                    <div className="c-body">
                      <p className="c-lbl">
                        {isHi
                          ? "उपन्यास · वाणी प्रकाशन, 2026"
                          : "Novel · Vani Prakashan, 2026"}
                      </p>
                      <h3 className="c-title">
                        <Link
                          className="stretch"
                          href={localizePath("/amar-chitra", lang)}
                        >
                          {isHi
                            ? "अमरचित्र — भाग 1: वैष्णवी"
                            : "Amarchitra — Part One: Vaishnavi"}
                        </Link>
                      </h3>
                      <p className="c-line">
                        {isHi
                          ? "बंगाल की वैष्णव परंपरा की पृष्ठभूमि पर सौमित्र का पहला उपन्यास — 658 पृष्ठ, 21 पर्व।"
                          : "Saumitra’s first novel, set against Bengal’s Vaishnava tradition — 658 pages in 21 parvas."}
                      </p>
                      <span className="arr c-go" aria-hidden="true">
                        →
                      </span>
                    </div>
                  </li>

                  <li className="card c-sandesh">
                    <div className="plinth">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        data-slot="cover-sandesh"
                        alt=""
                        src="/assets/home/img/cover-sandesh-306.webp"
                        srcSet="/assets/home/img/cover-sandesh-240.webp 240w, /assets/home/img/cover-sandesh-306.webp 306w"
                        sizes="(min-width:1100px) 176px, (min-width:760px) 152px, 56px"
                        width={306}
                        height={522}
                        loading="lazy"
                        decoding="async"
                      />
                    </div>
                    <div className="c-body">
                      <p className="c-lbl">
                        {isHi
                          ? "कहानी-संग्रह · वाणी प्रकाशन, 2026"
                          : "Stories · Vani Prakashan, 2026"}
                      </p>
                      <h3 className="c-title">
                        <Link
                          className="stretch"
                          href={localizePath("/sabse-pahle-sandesh", lang)}
                        >
                          {isHi ? "सबसे पहले सन्देश" : "Sabse Pahle Sandesh"}
                        </Link>
                      </h3>
                      <p className="c-line">
                        {isHi
                          ? "नौ कहानियाँ। शीर्षक कहानी: मेरठ, 1914 — कबूतर, एक प्रेम और प्रथम विश्वयुद्ध।"
                          : "Nine stories. The title story: Meerut, 1914 — pigeons, a love, and the First World War."}
                      </p>
                      <span className="arr c-go" aria-hidden="true">
                        →
                      </span>
                    </div>
                  </li>

                  <li className="card c-somewhere">
                    <div className="plinth">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        data-slot="cover-somewhere"
                        alt=""
                        src="/assets/home/img/cover-somewhere-480.webp"
                        srcSet="/assets/home/img/cover-somewhere-240.webp 240w, /assets/home/img/cover-somewhere-480.webp 480w"
                        sizes="(min-width:1100px) 300px, (min-width:760px) 260px, 96px"
                        width={480}
                        height={480}
                        loading="lazy"
                        decoding="async"
                      />
                    </div>
                    <div className="c-body">
                      <p className="c-lbl">
                        {isHi ? "ऑडियोबुक · 2026" : "Audiobook · 2026"}
                      </p>
                      <h3 className="c-title">
                        <Link
                          className="stretch"
                          href={localizePath("/audiobooks", lang)}
                        >
                          {isHi
                            ? "कहीं दूर जाकर… दम तोड़ने का मन होता है"
                            : "Somewhere Far Away, I Want to Breathe My Last"}
                        </Link>
                      </h3>
                      <p className="c-line">
                        {isHi
                          ? "61 कविताएँ, हरीश भिमानी की आवाज़ में।"
                          : "Sixty-one poems in Hindi, read by Harish Bhimani."}
                      </p>
                      <span className="arr c-go" aria-hidden="true">
                        →
                      </span>
                    </div>
                  </li>
                </ul>
              </div>
            </section>

            {/* ── 3.3 ABOUT ─────────────────────────────────────────── */}
            <section className="about pad" id="about" aria-labelledby="about-h">
              <div className="wrap">
                <div className="ab-grid">
                  <div className="ab-text">
                    <div className="sec-head">
                      <p className="kicker">{isHi ? "परिचय" : "About"}</p>
                      <h2 className="h2" id="about-h">
                        {isHi
                          ? "दो दुनियाओं के बीच"
                          : "A poet between two worlds"}
                      </h2>
                    </div>
                    {isHi ? (
                      <>
                        <p>
                          सौमित्र तीन दशकों से कविताएँ लिख रहे हैं। उनकी 200 से
                          अधिक कविताएँ और कई कहानियाँ प्रमुख साहित्यिक
                          पत्रिकाओं, संकलनों और समाचार-पत्रों में छपी हैं। उनके
                          पहले कविता-संग्रह ‘मित्र’ को 2006 में भारतीय ज्ञानपीठ
                          का नवलेखन पुरस्कार मिला; यह संग्रह वाशिंगटन डी.सी. की
                          लाइब्रेरी ऑफ़ कांग्रेस में भी है।
                        </p>
                        <p>
                          मेरठ में जन्मे सौमित्र केमिकल इंजीनियरिंग में पीएच.डी.
                          के लिए शिकागो गए और तब से अधिकतर भारत से बाहर रहे हैं।
                          आज वे मध्य-पूर्व के एक अग्रणी विश्वविद्यालय में
                          वैज्ञानिक हैं और स्वच्छ ऊर्जा तथा जलवायु-परिवर्तन शमन
                          पर शोध करते हैं। हरीश भिमानी ने उनकी तीन काव्य-पुस्तकों
                          को अपनी आवाज़ दी है।
                        </p>
                      </>
                    ) : (
                      <>
                        <p>
                          Saumitra has been writing poetry for three decades;
                          over 200 of his poems and many stories have appeared
                          in leading Hindi journals, anthologies and newspapers.
                          His first collection, <i>Mitra</i>, received the
                          Bharatiya Jnanpith Navlekhan Award in 2006 and is held
                          in the Library of Congress in Washington, D.C.
                        </p>
                        <p>
                          Born in Meerut, he went to Chicago for a PhD in
                          chemical engineering and has lived mostly outside India
                          since. Today he is a scientist at a leading university
                          in the Middle East, working on clean energy and
                          climate-change mitigation. Harish Bhimani — the voice
                          of Time in the television series <i>Mahabharat</i> —
                          has narrated three of his books of poetry.
                        </p>
                      </>
                    )}
                    <p className="more">
                      <Link href={localizePath("/about-us", lang)}>
                        {isHi ? "पूरा परिचय" : "The full story"}{" "}
                        <span className="arr" aria-hidden="true">
                          →
                        </span>
                      </Link>
                    </p>
                  </div>
                  <ul className="facts">
                    <li>
                      <b>2006</b>
                      <span>
                        {isHi
                          ? "ज्ञानपीठ नवलेखन पुरस्कार"
                          : "Jnanpith Navlekhan Award"}
                      </span>
                    </li>
                    <li>
                      <b>200+</b>
                      <span>
                        {isHi ? "प्रकाशित कविताएँ" : "poems published"}
                      </span>
                    </li>
                    <li>
                      <b>7</b>
                      <span>{isHi ? "पुस्तकें" : "books"}</span>
                    </li>
                    <li>
                      <b>3</b>
                      <span>{isHi ? "ऑडियोबुक" : "audiobooks"}</span>
                    </li>
                  </ul>
                </div>
              </div>
            </section>

            {/* ── 3.4 THE SEA ───────────────────────────────────────── */}
            <section className="sea" id="sea">
              <div className="sea-in">
                <figure className="sea-fig">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    data-slot="sea"
                    alt={
                      isHi
                        ? "चट्टानी समुद्र-तट पर सूर्यास्त; दाईं ओर सरू के पेड़, कोने में सौमित्र के हस्ताक्षर"
                        : "Sunset over a rocky coast, cypress trees on the right, signed by Saumitra in the corner"
                    }
                    src="/assets/home/img/sea-1920.webp"
                    srcSet="/assets/home/img/sea-1280.webp 1280w, /assets/home/img/sea-1920.webp 1920w, /assets/home/img/sea-2560.webp 2560w"
                    sizes="(min-width:1696px) 1600px, (min-width:1100px) calc(100vw - 96px), (min-width:760px) calc(100vw - 80px), 100vw"
                    width={1920}
                    height={1280}
                    loading="lazy"
                    decoding="async"
                  />
                  <div className="sea-q">
                    <blockquote>
                      {isHi ? (
                        <p>
                          मैं एक सीपी में बैठ कर
                          <br />
                          समुद्र यात्रा करना चाहता हूँ।
                        </p>
                      ) : (
                        <p>
                          I want to sit inside a seashell
                          <br />
                          and travel the sea.
                        </p>
                      )}
                    </blockquote>
                    <p className="cite">
                      {isHi ? (
                        "— ‘जल यात्रा’, ‘कहीं दूर जाकर… दम तोड़ने का मन होता है’ से"
                      ) : (
                        <>
                          — from the poem “Jal Yatra” (A Voyage on Water), in{" "}
                          <i>Somewhere Far Away</i>
                        </>
                      )}
                    </p>
                  </div>
                  <figcaption>
                    {isHi
                      ? "समुद्र-तट पर सूर्यास्त · छाया-चित्र: सौमित्र, 27 जून 2019"
                      : "Sunset on the coast · photograph by Saumitra, 27 June 2019"}
                  </figcaption>
                </figure>
                <p className="sea-links">
                  <Link href={localizePath("/travels", lang)}>
                    {isHi ? "यात्राएँ और तस्वीरें" : "Travels and photographs"}{" "}
                    <span className="arr" aria-hidden="true">
                      →
                    </span>
                  </Link>
                  <Link href={localizePath("/audiobooks", lang)}>
                    {isHi
                      ? "यह कविता सुनिए — ऑडियोबुक"
                      : "Hear the poems — audiobooks"}{" "}
                    <span className="arr" aria-hidden="true">
                      →
                    </span>
                  </Link>
                </p>
              </div>
            </section>

            {/* ── 3.5 THE BOOKSHELF ─────────────────────────────────── */}
            <section className="books pad" id="books" aria-labelledby="books-h">
              <div className="wrap">
                <div className="sec-head sh-row">
                  <div>
                    <p className="kicker">{isHi ? "पुस्तकें" : "Books"}</p>
                    <h2 className="h2" id="books-h">
                      {isHi ? "बुकशेल्फ़" : "The bookshelf"}
                    </h2>
                  </div>
                  <div className="shelf-ctl" hidden>
                    <button
                      type="button"
                      className="sc sc-prev"
                      aria-label={isHi ? "पिछली पुस्तकें" : "Previous books"}
                      aria-controls="home-shelf"
                    >
                      <span aria-hidden="true">‹</span>
                    </button>
                    <button
                      type="button"
                      className="sc sc-next"
                      aria-label={isHi ? "अगली पुस्तकें" : "Next books"}
                      aria-controls="home-shelf"
                    >
                      <span aria-hidden="true">›</span>
                    </button>
                  </div>
                </div>

                <div
                  className="shelf"
                  id="home-shelf"
                  tabIndex={0}
                  role="region"
                  aria-label={
                    isHi
                      ? "बुकशेल्फ़, बगल में स्क्रॉल करें"
                      : "Bookshelf, scrolls sideways"
                  }
                >
                  <ul className="shelf-list">
                    <li className="bk">
                      <div className="bk-cv">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                          data-slot="cover-amarchitra"
                          alt=""
                          src="/assets/home/img/cover-amarchitra-480.webp"
                          srcSet="/assets/home/img/cover-amarchitra-240.webp 240w, /assets/home/img/cover-amarchitra-480.webp 480w"
                          sizes="(min-width:1100px) 135px, (min-width:760px) 129px, 120px"
                          width={480}
                          height={782}
                          loading="lazy"
                          decoding="async"
                        />
                      </div>
                      <h3 className="bk-t">
                        <Link
                          className="stretch"
                          href={localizePath("/amar-chitra", lang)}
                        >
                          {isHi
                            ? "अमरचित्र — भाग 1: वैष्णवी"
                            : "Amarchitra — Part One: Vaishnavi"}
                        </Link>
                      </h3>
                      <p className="bk-l">
                        {isHi ? "उपन्यास · 2026" : "Novel · 2026"}
                      </p>
                    </li>

                    <li className="bk">
                      <div className="bk-cv">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                          data-slot="cover-sandesh"
                          alt=""
                          src="/assets/home/img/cover-sandesh-306.webp"
                          srcSet="/assets/home/img/cover-sandesh-240.webp 240w, /assets/home/img/cover-sandesh-306.webp 306w"
                          sizes="(min-width:1100px) 129px, (min-width:760px) 123px, 115px"
                          width={306}
                          height={522}
                          loading="lazy"
                          decoding="async"
                        />
                      </div>
                      <h3 className="bk-t">
                        <Link
                          className="stretch"
                          href={localizePath("/sabse-pahle-sandesh", lang)}
                        >
                          {isHi ? "सबसे पहले सन्देश" : "Sabse Pahle Sandesh"}
                        </Link>
                      </h3>
                      <p className="bk-l">
                        {isHi ? "कहानियाँ · 2026" : "Stories · 2026"}
                      </p>
                    </li>

                    <li className="bk">
                      <div className="bk-cv">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                          data-slot="cover-kahindoor"
                          alt=""
                          src="/assets/home/img/cover-kahindoor-480.webp"
                          srcSet="/assets/home/img/cover-kahindoor-240.webp 240w, /assets/home/img/cover-kahindoor-480.webp 480w"
                          sizes="(min-width:1100px) 139px, (min-width:760px) 133px, 124px"
                          width={480}
                          height={757}
                          loading="lazy"
                          decoding="async"
                        />
                      </div>
                      <h3 className="bk-t">
                        <Link
                          className="stretch"
                          href={localizePath("/kahin-door-jakar", lang)}
                        >
                          {isHi
                            ? "कहीं दूर जाकर… दम तोड़ने का मन होता है"
                            : "Kahin Door Jakar… Dam Todne Ka Man Hota Hai"}
                        </Link>
                      </h3>
                      <p className="bk-l">
                        {isHi ? "कविताएँ · 2023" : "Poems · 2023"}
                      </p>
                    </li>

                    <li className="bk">
                      <div className="bk-cv">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                          data-slot="cover-mitra"
                          alt=""
                          src="/assets/home/img/cover-mitra-480.webp"
                          srcSet="/assets/home/img/cover-mitra-240.webp 240w, /assets/home/img/cover-mitra-480.webp 480w"
                          sizes="(min-width:1100px) 138px, (min-width:760px) 132px, 123px"
                          width={480}
                          height={763}
                          loading="lazy"
                          decoding="async"
                        />
                      </div>
                      <h3 className="bk-t">
                        <Link
                          className="stretch"
                          href={localizePath("/mitra", lang)}
                        >
                          {isHi ? "मित्र" : "Mitra"}
                        </Link>
                      </h3>
                      <p className="bk-l">
                        {isHi
                          ? "कविताएँ · भारतीय ज्ञानपीठ, 2008"
                          : "Poems · Bharatiya Jnanpith, 2008"}
                      </p>
                    </li>

                    <li className="bk">
                      <div className="bk-cv">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                          data-slot="cover-swapnadrashta"
                          alt=""
                          src="/assets/home/img/cover-swapnadrashta-480.webp"
                          srcSet="/assets/home/img/cover-swapnadrashta-240.webp 240w, /assets/home/img/cover-swapnadrashta-480.webp 480w"
                          sizes="(min-width:1100px) 151px, (min-width:760px) 144px, 134px"
                          width={480}
                          height={701}
                          loading="lazy"
                          decoding="async"
                        />
                      </div>
                      <h3 className="bk-t">
                        <Link
                          className="stretch"
                          href={localizePath("/ek-swapnadrashta-ka-romanticism", lang)}
                        >
                          {isHi
                            ? "एक स्वप्नद्रष्टा का रोमांटिसिज़्म"
                            : "Ek Swapnadrashta ka Romanticism"}
                        </Link>
                      </h3>
                      <p className="bk-l">
                        {isHi ? "लंबी कविता · 2019" : "A long poem · 2019"}
                      </p>
                    </li>

                    <li className="bk">
                      <div className="bk-cv">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                          data-slot="cover-seawater"
                          alt=""
                          src="/assets/home/img/cover-seawater-480.webp"
                          srcSet="/assets/home/img/cover-seawater-240.webp 240w, /assets/home/img/cover-seawater-480.webp 480w"
                          sizes="(min-width:1100px) 142px, (min-width:760px) 136px, 127px"
                          width={480}
                          height={742}
                          loading="lazy"
                          decoding="async"
                        />
                      </div>
                      <h3 className="bk-t" lang="en">
                        <Link
                          className="stretch"
                          href={localizePath("/i-like-to-wash-my-face-with-seawater", lang)}
                        >
                          I Like to Wash My Face with Seawater
                        </Link>
                      </h3>
                      <p className="bk-l">
                        {isHi ? (
                          "‘मित्र’ का अंग्रेज़ी अनुवाद · 2020"
                        ) : (
                          <>
                            <i>Mitra</i> in English, translated by Dhiraj Singh ·
                            2020
                          </>
                        )}
                      </p>
                    </li>

                    <li className="bk">
                      <div className="bk-cv">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                          data-slot="cover-dreams"
                          alt=""
                          src="/assets/home/img/cover-dreams-480.webp"
                          srcSet="/assets/home/img/cover-dreams-240.webp 240w, /assets/home/img/cover-dreams-480.webp 480w"
                          sizes="(min-width:1100px) 140px, (min-width:760px) 133px, 124px"
                          width={480}
                          height={756}
                          loading="lazy"
                          decoding="async"
                        />
                      </div>
                      <h3 className="bk-t" lang="en">
                        <Link
                          className="stretch"
                          href={localizePath("/ek-swapnadrashta-ka-romanticism", lang)}
                        >
                          Dreams of a Psychopath
                        </Link>
                      </h3>
                      <p className="bk-l">
                        {isHi ? (
                          "‘एक स्वप्नद्रष्टा का रोमांटिसिज़्म’ अंग्रेज़ी में · 2024"
                        ) : (
                          <>
                            <i>Ek Swapnadrashta ka Romanticism</i> in English ·
                            2024
                          </>
                        )}
                      </p>
                    </li>
                  </ul>
                </div>

                <p className="more">
                  <Link href={localizePath("/books", lang)}>
                    {isHi ? "सभी पुस्तकें विस्तार से" : "All the books in detail"}{" "}
                    <span className="arr" aria-hidden="true">
                      →
                    </span>
                  </Link>
                </p>
              </div>
            </section>

            {/* ── 3.6 WRITING ───────────────────────────────────────── */}
            <section
              className="writing pad"
              id="writing"
              aria-labelledby="writing-h"
            >
              <div className="wrap">
                <div className="sec-head">
                  <p className="kicker">{isHi ? "लेखन" : "Writing"}</p>
                  <h2 className="h2" id="writing-h">
                    {isHi ? "ब्लॉग और यात्राएँ" : "Essays, notes and travels"}
                  </h2>
                </div>
                <ul className="cards-w">
                  <li className="wcard">
                    <span className="w-ic">
                      <svg
                        className="ic"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        aria-hidden="true"
                        focusable="false"
                      >
                        <path d="M15.6 4.4l4 4L9 19l-4.8 1 1-4.8z" />
                        <path d="M13.6 6.4l4 4" />
                        <path d="M5.2 15.2l3.6 3.6" />
                      </svg>
                    </span>
                    <h3 className="w-t">
                      <Link
                        className="stretch"
                        href={localizePath("/literature-blog", lang)}
                      >
                        {isHi ? "साहित्य ब्लॉग" : "Literature blog"}
                      </Link>
                    </h3>
                    <p className="w-l">
                      {isHi
                        ? "निबंध, संस्मरण और साहित्य पर विचार"
                        : "Essays, memoirs and thoughts on literature"}
                    </p>
                    <span className="arr w-go" aria-hidden="true">
                      →
                    </span>
                  </li>

                  <li className="wcard">
                    <span className="w-ic">
                      <svg
                        className="ic"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        aria-hidden="true"
                        focusable="false"
                      >
                        <path d="M9.5 3.5h5" />
                        <path d="M10.4 3.5v6L4.9 18.4A1.4 1.4 0 0 0 6.1 20.5h11.8a1.4 1.4 0 0 0 1.2-2.1l-5.5-8.9v-6" />
                        <path d="M7.6 14.5h8.8" />
                      </svg>
                    </span>
                    <h3 className="w-t">
                      <Link
                        className="stretch"
                        href={localizePath("/science-blog", lang)}
                      >
                        {isHi ? "विज्ञान ब्लॉग" : "Science blog"}
                      </Link>
                    </h3>
                    <p className="w-l">
                      {isHi
                        ? "ऊर्जा, जलवायु और विज्ञान पर लेख"
                        : "Writing on energy, climate and science"}
                    </p>
                    <span className="arr w-go" aria-hidden="true">
                      →
                    </span>
                  </li>

                  <li className="wcard">
                    <span className="w-ic">
                      <svg
                        className="ic"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        aria-hidden="true"
                        focusable="false"
                      >
                        <circle cx="12" cy="12" r="8.6" />
                        <path d="M15.4 8.6l-2 4.8-4.8 2 2-4.8z" />
                        <circle cx="12" cy="12" r=".6" fill="currentColor" />
                      </svg>
                    </span>
                    <h3 className="w-t">
                      <Link
                        className="stretch"
                        href={localizePath("/travels", lang)}
                      >
                        {isHi ? "यात्राएँ" : "Travels"}
                      </Link>
                    </h3>
                    <p className="w-l">
                      {isHi
                        ? "यात्रा-वृत्तांत और तस्वीरें"
                        : "Travelogues and photographs"}
                    </p>
                    <span className="arr w-go" aria-hidden="true">
                      →
                    </span>
                  </li>
                </ul>
              </div>
            </section>

            {/* ── 3.7 VISITORS' BOOK ────────────────────────────────── */}
            <section
              className="guest pad"
              id="guestbook"
              aria-labelledby="guest-h"
            >
              <div className="wrap">
                <p className="kicker">
                  {isHi ? "अतिथि-पुस्तिका" : "Visitors’ Book"}
                </p>
                <h2 className="h2" id="guest-h">
                  {isHi ? "सौमित्र को लिखिए" : "Write to Saumitra"}
                </h2>
                <p className="g-p">
                  {isHi
                    ? "किसी कविता पर अपनी बात, कोई याद, कोई सवाल — हर संदेश सीधे सौमित्र तक पहुँचता है।"
                    : "Leave a note for the author — a response to a poem, a memory, a question. Every message reaches Saumitra directly."}
                </p>
                <p className="g-cta">
                  <Link
                    className="btn btn-gold"
                    href={localizePath("/contact", lang)}
                  >
                    {isHi ? "संदेश लिखें" : "Write a message"}{" "}
                    <span className="arr" aria-hidden="true">
                      →
                    </span>
                  </Link>
                </p>
              </div>
            </section>
          </main>
        </div>
      </div>

      <Footer lang={lang} />
    </div>
  );
}
