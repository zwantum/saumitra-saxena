"use client";

import React, { useEffect, useRef } from "react";
import type { Language } from "@/types/database";
import { Header } from "@/components/website/Header";
import { Footer } from "@/components/website/Footer";
import { BOOK_PAGES_HTML } from "./books-detail-html";
import "./books-detail.css";

export type ThreeBookKey = "mitra" | "sea" | "kdj";

export function ThreeBooksView({
  bookKey,
  lang,
}: {
  bookKey: ThreeBookKey;
  lang: Language;
}) {
  const isHi = lang === "hi";
  const html = BOOK_PAGES_HTML[bookKey][isHi ? "hi" : "en"];
  const rootRef = useRef<HTMLDivElement>(null);
  const initKey = `${bookKey}-${lang}`;

  useEffect(() => {
    const root = rootRef.current;
    if (!root || root.dataset.jsInit === initKey) return;

    let cancelled = false;

    fetch("/assets/books/books.js")
      .then((res) => res.text())
      .then((code) => {
        if (
          cancelled ||
          !rootRef.current ||
          rootRef.current.dataset.jsInit === initKey
        ) {
          return;
        }
        rootRef.current.dataset.jsInit = initKey;
        new Function(code)();
      })
      .catch(() => {});

    return () => {
      cancelled = true;
    };
  }, [initKey]);

  return (
    <div className="min-h-screen flex flex-col">
      <Header lang={lang} variant="light" />
      <div
        key={initKey}
        ref={rootRef}
        className={`ss-book is-${bookKey} no-js`}
        lang={lang}
        data-lang={lang}
        data-book={bookKey}
        data-t-play={isHi ? "सुनिए" : "Play"}
        data-t-pause={isHi ? "रोकें" : "Pause"}
        data-t-err={
          isHi
            ? "यह रिकॉर्डिंग अभी नहीं चल पा रही।"
            : "This recording can’t be played right now."
        }
        {...(isHi
          ? {
              "data-t-tr-show": "अंग्रेज़ी में",
              "data-t-tr-hide": "अंग्रेज़ी अनुवाद छिपाएँ",
              "data-t-tr-all-show": "सभी कविताओं का अंग्रेज़ी अनुवाद दिखाएँ",
              "data-t-tr-all-hide": "सभी अनुवाद छिपाएँ",
            }
          : {})}
        dangerouslySetInnerHTML={{ __html: html }}
      />
      <Footer lang={lang} />
    </div>
  );
}
