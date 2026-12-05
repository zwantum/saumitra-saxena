"use client";

import React, { useEffect, useRef } from "react";
import type { TravelStory, Language } from "@/types/database";
import { Header } from "@/components/website/Header";
import { Footer } from "@/components/website/Footer";
import { TRAVELS_HTML_EN, TRAVELS_HTML_HI } from "./travels-html";
import "./travels.css";

export function TravelsView({
  lang,
}: {
  travels?: TravelStory[];
  lang: Language;
}) {
  const isHi = lang === "hi";
  const html = isHi ? TRAVELS_HTML_HI : TRAVELS_HTML_EN;
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    if (!root || root.dataset.jsInit === lang) return;

    let cancelled = false;

    fetch("/assets/journeys/travels.js")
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
          className="ss-trv no-js"
          lang={lang}
          data-lang={lang}
          data-t-prev={isHi ? "पिछली तस्वीर" : "Previous photograph"}
          data-t-next={isHi ? "अगली तस्वीर" : "Next photograph"}
          data-t-close={isHi ? "बंद करें" : "Close"}
          data-t-viewer={isHi ? "तस्वीरें" : "Photographs"}
          data-t-of="/"
          dangerouslySetInnerHTML={{ __html: html }}
        />
      </div>
      <Footer lang={lang} />
    </div>
  );
}
