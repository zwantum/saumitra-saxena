import React from "react";
import Link from "next/link";
import { ChevronRight } from "lucide-react";

interface BreadcrumbItem {
  label: string;
  href?: string;
}

interface PageHeadingProps {
  kicker?: string;
  title: string;
  description?: string;
  breadcrumbs?: BreadcrumbItem[];
  lang?: "en" | "hi";
}

export function PageHeading({
  kicker,
  title,
  description,
  breadcrumbs,
  lang = "en",
}: PageHeadingProps) {
  return (
    <section className="border-b border-[#E8E5DF] bg-[#FAF9F6] py-12 sm:py-16">
      <div className="max-w-[1400px] mx-auto px-5 sm:px-7">
        {breadcrumbs && breadcrumbs.length > 0 && (
          <nav
            aria-label="Breadcrumb"
            className="flex flex-wrap items-center gap-1.5 text-sm font-sans text-[#777777] mb-5"
          >
            {breadcrumbs.map((crumb, idx) => (
              <React.Fragment key={idx}>
                {idx > 0 && <ChevronRight className="w-3.5 h-3.5 opacity-60" />}
                {crumb.href ? (
                  <Link
                    href={crumb.href}
                    className="hover:text-[#14666B] transition-colors"
                  >
                    {crumb.label}
                  </Link>
                ) : (
                  <span className="text-[#242424] font-medium">{crumb.label}</span>
                )}
              </React.Fragment>
            ))}
          </nav>
        )}

        {kicker && (
          <p className="font-sans text-xs font-semibold uppercase tracking-[0.2em] text-[#C2643F]">
            {kicker}
          </p>
        )}
        <h1
          lang={lang}
          className="font-display text-4xl sm:text-5xl lg:text-[3.25rem] font-medium text-[#242424] leading-[1.14] mt-2 max-w-4xl"
        >
          {title}
        </h1>
        {description && (
          <p
            lang={lang}
            className="mt-4 text-lg sm:text-xl text-[#555555] leading-relaxed max-w-3xl"
          >
            {description}
          </p>
        )}
      </div>
    </section>
  );
}
