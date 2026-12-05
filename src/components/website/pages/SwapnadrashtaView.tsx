"use client";

import React, { useEffect, useRef } from "react";
import type { Language } from "@/types/database";
import { Header } from "@/components/website/Header";
import { Footer } from "@/components/website/Footer";
import {
  SWAPNADRASHTA_HTML_EN,
  SWAPNADRASHTA_HTML_HI,
} from "./swapnadrashta-html";
import "./swapnadrashta.css";

export function SwapnadrashtaView({ lang }: { lang: Language }) {
  const isHi = lang === "hi";
  const html = isHi ? SWAPNADRASHTA_HTML_HI : SWAPNADRASHTA_HTML_EN;
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    if (!root || root.dataset.jsInit === lang) return;

    let cancelled = false;

    fetch("/assets/swapnadrashta/swap.js")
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
          className="ss-swap no-js"
          lang={lang}
          data-lang={lang}
          data-fixed=""
          data-t-play-en="Play: the opening five minutes"
          data-t-pause-en="Pause"
          data-t-seek-en="Seek"
          data-t-vt-en="%t of %d"
          data-t-err-en="This sample can’t be played right now."
          data-t-player-en="Player"
          data-t-close-en="Close the player"
          data-t-copied-en="Link copied"
          data-t-prompt-en="Copy this link:"
          data-t-hero-play-en="Listen"
          data-t-hero-pause-en="Pause"
          data-t-play-hi="सुनिए: आरंभ के पाँच मिनट"
          data-t-pause-hi="रोकें"
          data-t-seek-hi="आगे-पीछे करें"
          data-t-vt-hi="%d में से %t"
          data-t-err-hi="यह नमूना अभी नहीं चल पा रहा।"
          data-t-player-hi="प्लेयर"
          data-t-close-hi="प्लेयर बंद करें"
          data-t-copied-hi="लिंक कॉपी हो गया"
          data-t-prompt-hi="यह लिंक कॉपी करें:"
          data-t-hero-play-hi="सुनिए"
          data-t-hero-pause-hi="रोकें"
          dangerouslySetInnerHTML={{ __html: html }}
        />
      </div>
      <Footer lang={lang} />
    </div>
  );
}
