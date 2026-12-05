"use client";

import React, { useEffect, useRef } from "react";
import type { Audiobook, Language } from "@/types/database";
import { Header } from "@/components/website/Header";
import { Footer } from "@/components/website/Footer";
import { AUDIOBOOKS_HTML_EN, AUDIOBOOKS_HTML_HI } from "./audiobooks-html";
import "./audiobooks.css";

export function AudiobooksView({
  lang,
}: {
  audiobooks?: Audiobook[];
  lang: Language;
}) {
  const isHi = lang === "hi";
  const html = isHi ? AUDIOBOOKS_HTML_HI : AUDIOBOOKS_HTML_EN;
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    if (!root || root.dataset.jsInit === lang) return;

    let cancelled = false;

    fetch("/assets/audiobooks/audiobooks.js")
      .then((res) => res.text())
      .then((code) => {
        if (
          cancelled ||
          !rootRef.current ||
          rootRef.current.dataset.jsInit === lang
        ) {
          return;
        }
        rootRef.current.dataset.jsInit = lang;
        new Function(code)();
      })
      .catch(() => {});

    return () => {
      cancelled = true;
    };
  }, [lang]);

  return (
    <div className="min-h-screen flex flex-col">
      <div className="relative">
        <Header lang={lang} variant="overlay" />
        <div
          key={lang}
          ref={rootRef}
          className="audiobooks no-js"
          lang={lang}
          data-t-pause={isHi ? "रोकें" : "Pause"}
          data-t-seek={isHi ? "आगे-पीछे करें — %s" : "Seek — %s"}
          data-t-vt={isHi ? "%d में से %t" : "%t of %d"}
          data-t-err={
            isHi
              ? "यह नमूना अभी नहीं चल पा रहा।"
              : "This sample can’t be played right now."
          }
          data-t-artist="Saumitra · Harish Bhimani"
          dangerouslySetInnerHTML={{ __html: html }}
        />
      </div>
      <Footer lang={lang} />
    </div>
  );
}
