"use client";

import React, { useEffect, useRef } from "react";
import type { Language } from "@/types/database";
import { Header } from "@/components/website/Header";
import { Footer } from "@/components/website/Footer";
import { AMARCHITRA_HTML_EN, AMARCHITRA_HTML_HI } from "./amarchitra-html";
import "./amarchitra.css";

export function AmarChitraView({ lang }: { lang: Language }) {
  const html = lang === "hi" ? AMARCHITRA_HTML_HI : AMARCHITRA_HTML_EN;
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    if (!root || root.dataset.jsInit === lang) return;

    let cancelled = false;

    fetch("/assets/amarchitra/amarchitra.js")
      .then((res) => res.text())
      .then((code) => {
        if (cancelled || !rootRef.current || rootRef.current.dataset.jsInit === lang) {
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
          className="amarchitra no-js"
          lang={lang}
          dangerouslySetInnerHTML={{ __html: html }}
        />
      </div>
      <Footer lang={lang} />
    </div>
  );
}
