import React from "react";
import { cn } from "@/lib/utils";

interface SectionHeadingProps {
  kicker?: string;
  title: string;
  subtitle?: string;
  align?: "left" | "center";
  dark?: boolean;
  className?: string;
}

export function SectionHeading({
  kicker,
  title,
  subtitle,
  align = "left",
  dark = false,
  className,
}: SectionHeadingProps) {
  return (
    <div
      className={cn(
        align === "center" ? "text-center mx-auto max-w-2xl" : "",
        className
      )}
    >
      {kicker && (
        <p
          className={cn(
            "font-sans text-xs font-semibold uppercase tracking-[0.2em]",
            dark ? "text-[#f0c33c]" : "text-[#C2643F]"
          )}
        >
          {kicker}
        </p>
      )}
      <h2
        className={cn(
          "font-display text-3xl sm:text-4xl lg:text-[2.65rem] font-medium leading-[1.18] mt-2",
          dark ? "text-[#fbf6e9]" : "text-[#242424]"
        )}
      >
        {title}
      </h2>
      {subtitle && (
        <p
          className={cn(
            "mt-3 text-lg leading-relaxed",
            dark ? "text-[#fbf6e9]/75" : "text-[#777777]"
          )}
        >
          {subtitle}
        </p>
      )}
    </div>
  );
}
