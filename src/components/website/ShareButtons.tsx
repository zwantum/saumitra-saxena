"use client";

import React, { useState } from "react";
import { Check, Link as LinkIcon } from "lucide-react";

interface ShareButtonsProps {
  title: string;
  url: string;
  lang?: "en" | "hi";
}

export function ShareButtons({ title, url, lang = "en" }: ShareButtonsProps) {
  const [copied, setCopied] = useState(false);

  const encodedUrl = encodeURIComponent(url);
  const encodedTitle = encodeURIComponent(title);

  const copyLink = async () => {
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      // ignore clipboard errors in restricted contexts
    }
  };

  return (
    <div className="flex flex-wrap items-center gap-3 font-sans text-sm">
      <span className="text-[#777777] mr-1">
        {lang === "hi" ? "साझा करें:" : "Share:"}
      </span>
      <a
        href={`https://wa.me/?text=${encodedTitle}%20${encodedUrl}`}
        target="_blank"
        rel="noopener noreferrer"
        className="px-3 py-1.5 rounded-full border border-[#E8E5DF] bg-white text-[#242424] hover:border-[#14666B] hover:text-[#14666B] transition-colors"
      >
        WhatsApp
      </a>
      <a
        href={`https://www.facebook.com/sharer/sharer.php?u=${encodedUrl}`}
        target="_blank"
        rel="noopener noreferrer"
        className="px-3 py-1.5 rounded-full border border-[#E8E5DF] bg-white text-[#242424] hover:border-[#14666B] hover:text-[#14666B] transition-colors"
      >
        Facebook
      </a>
      <a
        href={`https://twitter.com/intent/tweet?text=${encodedTitle}&url=${encodedUrl}`}
        target="_blank"
        rel="noopener noreferrer"
        className="px-3 py-1.5 rounded-full border border-[#E8E5DF] bg-white text-[#242424] hover:border-[#14666B] hover:text-[#14666B] transition-colors"
      >
        X
      </a>
      <button
        type="button"
        onClick={copyLink}
        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-[#E8E5DF] bg-white text-[#242424] hover:border-[#14666B] hover:text-[#14666B] transition-colors"
      >
        {copied ? (
          <>
            <Check className="w-3.5 h-3.5 text-[#14666B]" />
            <span>{lang === "hi" ? "कॉपी हो गया" : "Copied"}</span>
          </>
        ) : (
          <>
            <LinkIcon className="w-3.5 h-3.5" />
            <span>{lang === "hi" ? "लिंक कॉपी करें" : "Copy link"}</span>
          </>
        )}
      </button>
    </div>
  );
}
