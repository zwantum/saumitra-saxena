"use client";

import React, { useState, useRef, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronDown, Menu, X } from "lucide-react";
import type { Language } from "@/types/database";
import { getNavLabels, localizePath } from "@/lib/i18n/dictionary";
import { SocialIcons } from "./SocialIcons";

interface HeaderProps {
  lang?: Language;
  variant?: "overlay" | "light";
}

export function Header({ lang = "en", variant = "light" }: HeaderProps) {
  const pathname = usePathname() || "/";
  const labels = getNavLabels(lang);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileBlogsOpen, setMobileBlogsOpen] = useState(false);
  const [blogsOpen, setBlogsOpen] = useState(false);
  const [langOpen, setLangOpen] = useState(false);
  const blogsRef = useRef<HTMLDivElement>(null);
  const langRef = useRef<HTMLDivElement>(null);

  const isOverlay = variant === "overlay";

  useEffect(() => {
    setMobileOpen(false);
    setBlogsOpen(false);
    setLangOpen(false);
  }, [pathname]);

  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (blogsRef.current && !blogsRef.current.contains(e.target as Node)) {
        setBlogsOpen(false);
      }
      if (langRef.current && !langRef.current.contains(e.target as Node)) {
        setLangOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const navItems = [
    { href: "/", label: labels.home },
    { href: "/about-us", label: labels.about },
    { href: "/books", label: labels.books },
    { href: "/poetry", label: labels.poetry },
    { href: "/sabse-pahle-sandesh", label: labels.stories },
    { href: "/audiobooks", label: labels.audiobooks },
    { href: "/videos", label: labels.videos },
    { href: "/amar-chitra", label: labels.amarChitra },
    { href: "/travels", label: labels.travels },
  ];

  const isActive = (href: string) => {
    const localized = localizePath(href, lang);
    if (localized === "/" || localized === "/hi") {
      return pathname === localized;
    }
    return pathname === localized || pathname.startsWith(`${localized}/`);
  };

  const isBlogActive =
    pathname.includes("/blogs") ||
    pathname.includes("/science-blog") ||
    pathname.includes("/literature-blog");

  const enTarget = localizePath(pathname, "en");
  const hiTarget = localizePath(pathname, "hi");

  return (
    <header
      className={
        isOverlay
          ? "absolute top-0 left-0 right-0 z-30 text-[#fbf6e9]"
          : "relative z-30 bg-[#FAF9F6] text-[#242424] border-b border-[#E8E5DF]"
      }
    >
      <div className="max-w-[1400px] mx-auto px-5 sm:px-7 py-4 lg:pt-5 lg:pb-3">
        {/* Top Row: Centered Brand Logo on desktop */}
        <div
          className={`hidden lg:flex justify-center items-center pb-4 border-b ${
            isOverlay ? "border-[#fbf6e9]/40" : "border-[#E8E5DF]"
          }`}
        >
          <Link
            href={localizePath("/", lang)}
            className="inline-flex items-center leading-none focus:outline-none focus-visible:ring-2 focus-visible:ring-[#14666B] rounded"
            aria-label="Saumitra Saxena — Home"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={
                isOverlay
                  ? "/assets/amarchitra/img/SaumitraSaxena_Logo.svg"
                  : "/assets/amarchitra/img/SaumitraSaxena_Logo_Light.svg"
              }
              alt="Saumitra Saxena"
              className="h-9 sm:h-[38px] w-auto block"
            />
          </Link>
        </div>

        {/* Main Row: (Mobile: Logo left | Language + Hamburger right) (Desktop: Social | Nav | Language) */}
        <div className="flex items-center justify-between gap-4 lg:pt-4 relative">
          {/* Mobile Brand Logo (Left) */}
          <Link
            href={localizePath("/", lang)}
            className="lg:hidden inline-flex items-center leading-none focus:outline-none focus-visible:ring-2 focus-visible:ring-[#14666B] rounded min-w-0"
            aria-label="Saumitra Saxena — Home"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={
                isOverlay
                  ? "/assets/amarchitra/img/SaumitraSaxena_Logo.svg"
                  : "/assets/amarchitra/img/SaumitraSaxena_Logo_Light.svg"
              }
              alt="Saumitra Saxena"
              className="h-7 sm:h-8 w-auto block"
            />
          </Link>

          {/* Left: Social Links (Desktop) */}
          <div className="hidden lg:flex flex-none">
            <SocialIcons
              iconClassName="w-5 h-5"
              linkClassName={
                isOverlay
                  ? "text-[#fbf6e9]/85 hover:text-[#f0c33c]"
                  : "text-[#242424]/75 hover:text-[#14666B]"
              }
            />
          </div>

          {/* Desktop Navigation */}
          <nav
            aria-label="Main"
            className="hidden lg:flex items-center justify-center gap-6 xl:gap-7 font-serif text-[18px]"
          >
            {navItems.map((item) => {
              const active = isActive(item.href);
              return (
                <Link
                  key={item.href}
                  href={localizePath(item.href, lang)}
                  aria-current={active ? "page" : undefined}
                  className={`whitespace-nowrap transition-colors duration-150 ${
                    isOverlay
                      ? active
                        ? "text-[#f0c33c] opacity-100"
                        : "text-[#fbf6e9]/88 hover:text-[#f0c33c]"
                      : active
                        ? "text-[#14666B] font-medium"
                        : "text-[#242424]/85 hover:text-[#14666B]"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}

            {/* Blogs Dropdown (links to /blogs, opens submenu on hover) */}
            <div
              className="relative"
              ref={blogsRef}
              onMouseEnter={() => setBlogsOpen(true)}
              onMouseLeave={() => setBlogsOpen(false)}
            >
              <Link
                href={localizePath("/blogs", lang)}
                aria-expanded={blogsOpen}
                aria-current={pathname === localizePath("/blogs", lang) ? "page" : undefined}
                className={`inline-flex items-center gap-1 whitespace-nowrap transition-colors duration-150 ${
                  isOverlay
                    ? isBlogActive
                      ? "text-[#f0c33c] opacity-100"
                      : "text-[#fbf6e9]/88 hover:text-[#f0c33c]"
                    : isBlogActive
                      ? "text-[#14666B] font-medium"
                      : "text-[#242424]/85 hover:text-[#14666B]"
                }`}
              >
                <span>{labels.blogs}</span>
                <ChevronDown
                  className={`w-3.5 h-3.5 transition-transform duration-200 ${
                    blogsOpen ? "rotate-180" : ""
                  }`}
                />
              </Link>

              {blogsOpen && (
                <div className="absolute top-full left-0 pt-3 min-w-[190px] z-40">
                  <div className="bg-white text-[#242424] border border-[#E8E5DF] shadow-lg rounded-sm flex flex-col text-left">
                    <Link
                      href={localizePath("/science-blog", lang)}
                      className="px-4 py-3 text-[15px] border-b border-[#E8E5DF] hover:bg-[#FAF9F6] hover:text-[#14666B] transition-colors"
                    >
                      {labels.scienceBlog}
                    </Link>
                    <Link
                      href={localizePath("/literature-blog", lang)}
                      className="px-4 py-3 text-[15px] hover:bg-[#FAF9F6] hover:text-[#14666B] transition-colors"
                    >
                      {labels.literatureBlog}
                    </Link>
                  </div>
                </div>
              )}
            </div>
          </nav>

          {/* Right: Language Switcher + Mobile Menu Button */}
          <div className="flex items-center gap-2.5 flex-none">
            <div className="relative" ref={langRef}>
            <button
              type="button"
              aria-expanded={langOpen}
              aria-haspopup="true"
              onClick={() => setLangOpen((prev) => !prev)}
              className={`inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full border text-sm transition-colors ${
                isOverlay
                  ? "border-[#fbf6e9]/40 text-[#fbf6e9] hover:border-[#f0c33c] hover:text-[#f0c33c]"
                  : "border-[#E8E5DF] text-[#242424] hover:border-[#14666B] hover:text-[#14666B] bg-white"
              }`}
            >
              <span lang={lang}>{labels.languageLabel}</span>
              <ChevronDown
                className={`w-3 h-3 transition-transform duration-200 ${
                  langOpen ? "rotate-180" : ""
                }`}
              />
            </button>

            {langOpen && (
              <div
                role="menu"
                className={`absolute right-0 top-full mt-2 min-w-[130px] rounded-md py-1 shadow-lg z-40 flex flex-col border ${
                  isOverlay
                    ? "bg-[#081107]/95 border-[#f0c33c]/35 text-[#fbf6e9]"
                    : "bg-white border-[#E8E5DF] text-[#242424]"
                }`}
              >
                <Link
                  href={hiTarget}
                  lang="hi"
                  role="menuitem"
                  aria-current={lang === "hi" ? "page" : undefined}
                  className={`px-4 py-2 text-sm transition-colors ${
                    lang === "hi"
                      ? isOverlay
                        ? "text-[#f0c33c] font-semibold"
                        : "text-[#14666B] font-semibold"
                      : isOverlay
                        ? "hover:bg-white/10"
                        : "hover:bg-[#FAF9F6]"
                  }`}
                >
                  हिन्दी
                </Link>
                <Link
                  href={enTarget}
                  lang="en"
                  role="menuitem"
                  aria-current={lang === "en" ? "page" : undefined}
                  className={`px-4 py-2 text-sm transition-colors ${
                    lang === "en"
                      ? isOverlay
                        ? "text-[#f0c33c] font-semibold"
                        : "text-[#14666B] font-semibold"
                      : isOverlay
                        ? "hover:bg-white/10"
                        : "hover:bg-[#FAF9F6]"
                  }`}
                >
                  English
                </Link>
              </div>
            )}
            </div>

            {/* Mobile Menu Button (Right of Translation) */}
            <button
              type="button"
              className={`lg:hidden inline-flex items-center justify-center p-1.5 rounded focus:outline-none focus-visible:ring-2 focus-visible:ring-[#14666B] ${
                isOverlay ? "text-[#fbf6e9]" : "text-[#242424]"
              }`}
              aria-expanded={mobileOpen}
              aria-controls="main-mobile-nav"
              aria-label="Toggle Menu"
              onClick={() => setMobileOpen((prev) => !prev)}
            >
              {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation Drawer (Always Light Version, Single Column + Submenu) */}
        {mobileOpen && (
          <nav
            id="main-mobile-nav"
            aria-label="Mobile Navigation"
            className="lg:hidden mt-3 rounded-md border border-[#dcd3c1] bg-[#FAF9F6] text-[#1c1b19] p-4 shadow-2xl"
          >
            <div className="flex flex-col divide-y divide-[#dcd3c1]/60 font-serif text-[18px]">
              {navItems.map((item) => {
                const active = isActive(item.href);
                return (
                  <Link
                    key={item.href}
                    href={localizePath(item.href, lang)}
                    className={`py-2.5 px-3 rounded transition-colors ${
                      active
                        ? "text-[#14666B] bg-[#14666B]/10 font-medium"
                        : "text-[#1c1b19] hover:bg-[#ebe4d4]/60 hover:text-[#14666B]"
                    }`}
                  >
                    {item.label}
                  </Link>
                );
              })}

              {/* Blogs with expandable submenu */}
              <div className="py-1">
                <div className="flex items-center justify-between">
                  <Link
                    href={localizePath("/blogs", lang)}
                    className={`flex-1 py-2 px-3 rounded transition-colors ${
                      isBlogActive
                        ? "text-[#14666B] font-medium"
                        : "text-[#1c1b19] hover:text-[#14666B]"
                    }`}
                  >
                    {labels.blogs}
                  </Link>
                  <button
                    type="button"
                    aria-expanded={mobileBlogsOpen}
                    aria-label="Toggle Blogs Submenu"
                    onClick={() => setMobileBlogsOpen((prev) => !prev)}
                    className="p-2.5 text-[#5f5a50] hover:text-[#14666B] rounded"
                  >
                    <ChevronDown
                      className={`w-4 h-4 transition-transform duration-200 ${
                        mobileBlogsOpen ? "rotate-180" : ""
                      }`}
                    />
                  </button>
                </div>

                {mobileBlogsOpen && (
                  <div className="mt-1 mb-1 ml-4 pl-3 border-l border-[#dcd3c1] flex flex-col space-y-1 text-[17px]">
                    <Link
                      href={localizePath("/science-blog", lang)}
                      className="py-2 px-3 rounded text-[#3b3933] hover:bg-[#ebe4d4]/60 hover:text-[#14666B] transition-colors"
                    >
                      {labels.scienceBlog}
                    </Link>
                    <Link
                      href={localizePath("/literature-blog", lang)}
                      className="py-2 px-3 rounded text-[#3b3933] hover:bg-[#ebe4d4]/60 hover:text-[#14666B] transition-colors"
                    >
                      {labels.literatureBlog}
                    </Link>
                  </div>
                )}
              </div>

              <Link
                href={localizePath("/contact", lang)}
                className="py-2.5 px-3 rounded text-[#14666B] font-medium hover:bg-[#ebe4d4]/60 transition-colors"
              >
                {labels.contact}
              </Link>
            </div>

            <div className="mt-3 pt-3.5 border-t border-[#dcd3c1] flex justify-center">
              <SocialIcons
                iconClassName="w-5 h-5"
                linkClassName="text-[#1c1b19]/75 hover:text-[#14666B]"
              />
            </div>
          </nav>
        )}
      </div>
    </header>
  );
}
