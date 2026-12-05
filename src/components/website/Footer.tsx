import React from "react";
import Link from "next/link";
import type { Language } from "@/types/database";
import { FOOTER_COPY, getNavLabels, localizePath } from "@/lib/i18n/dictionary";
import { SocialIcons } from "./SocialIcons";

export function Footer({ lang = "en" }: { lang?: Language }) {
  const labels = getNavLabels(lang);
  const copy = FOOTER_COPY[lang];

  const footerLinks = [
    { href: "/books", label: labels.books },
    { href: "/poetry", label: labels.poetry },
    { href: "/audiobooks", label: labels.audiobooks },
    { href: "/travels", label: labels.travels },
    { href: "/literature-blog", label: labels.blogs },
    { href: "/contact", label: labels.contact },
    { href: "/privacy-policy", label: labels.privacyPolicy },
  ];

  return (
    <footer className="bg-[#081107] text-[#fbf6e9]/75 pt-14 pb-7 font-serif">
      <div className="max-w-[1400px] mx-auto px-5 sm:px-7 flex flex-col">
        <div className="flex flex-col items-center text-center">
          <Link
            href={localizePath("/", lang)}
            className="inline-flex items-center leading-none"
            aria-label="Saumitra Saxena"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/assets/amarchitra/img/SaumitraSaxena_Logo.svg"
              alt="Saumitra Saxena"
              className="h-9 w-auto block"
            />
          </Link>

          <p className="max-w-[540px] mt-4 text-[#fbf6e9]/85 text-[19px] leading-relaxed">
            {copy.bio}
          </p>

          <nav
            aria-label="Footer"
            className="flex flex-wrap justify-center gap-x-8 gap-y-3 mt-6 text-[18px]"
          >
            {footerLinks.map((link) => (
              <Link
                key={link.href}
                href={localizePath(link.href, lang)}
                className="text-[#fbf6e9]/88 hover:text-[#f0c33c] transition-colors"
              >
                {link.label}
              </Link>
            ))}
          </nav>

          <div className="mt-6">
            <SocialIcons
              className="gap-5"
              linkClassName="text-[#fbf6e9]/85 hover:text-[#f0c33c]"
            />
          </div>
        </div>

        <div className="flex flex-col sm:flex-row justify-between items-center gap-3 mt-10 pt-5 border-t border-[#fbf6e9]/20 text-[16px] text-[#fbf6e9]/65 text-center sm:text-left">
          <span>{copy.copyright}</span>
          <span>
            {copy.poweredBy}{" "}
            <a
              href="https://zwantum.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#f0c33c] hover:underline"
            >
              Zwantum
            </a>
            .
          </span>
        </div>
      </div>
    </footer>
  );
}
