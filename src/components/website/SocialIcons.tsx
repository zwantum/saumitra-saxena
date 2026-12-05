import React from "react";
import { SOCIAL_LINKS } from "@/lib/i18n/dictionary";

function SocialSvg({
  iconKey,
  iconClassName = "w-[18px] h-[18px]",
}: {
  iconKey: string;
  iconClassName?: string;
}) {
  switch (iconKey) {
    case "facebook":
      return (
        <svg viewBox="0 0 24 24" className={`${iconClassName} block`} aria-hidden="true">
          <path
            fill="currentColor"
            d="M14 8h3V4h-3c-2.8 0-4 1.8-4 4.2V10H7.5v4H10v7h4v-7h2.8l.7-4H14V8.6c0-.4.3-.6.6-.6z"
          />
        </svg>
      );
    case "linkedin":
      return (
        <svg viewBox="0 0 24 24" className={`${iconClassName} block`} aria-hidden="true">
          <path
            fill="currentColor"
            d="M6.9 8.5a2.1 2.1 0 1 1 0-4.2 2.1 2.1 0 0 1 0 4.2zM5 10h3.8v10H5V10zm6.2 0h3.6v1.4h.1c.5-.9 1.7-1.8 3.5-1.8 3.7 0 4.4 2.4 4.4 5.6V20H19v-4.2c0-1 0-2.3-1.4-2.3s-1.6 1.1-1.6 2.2V20h-3.8V10z"
          />
        </svg>
      );
    case "x":
      return (
        <svg viewBox="0 0 24 24" className={`${iconClassName} block`} aria-hidden="true">
          <path
            fill="currentColor"
            d="M17.8 3h3.1l-6.8 7.8L22 21h-6.2l-4.9-6.4L5.3 21H2.2l7.3-8.3L2 3h6.4l4.4 5.8zm-1.1 16.2h1.7L7.4 4.7H5.6z"
          />
        </svg>
      );
    case "amazon":
      return (
        <svg viewBox="0 0 24 24" className={`${iconClassName} block`} aria-hidden="true">
          <path
            fill="currentColor"
            d="M15.8 14.5c-.5 0-.8-.3-.8-.8V9.2c0-2-.1-3.8-1.6-4.9-1-.7-2.4-1-3.6-1-2.4 0-4.7.9-5.2 3.5-.1.3.2.5.4.6l2.6.3c.3 0 .5-.3.5-.5.2-1 .9-1.4 1.8-1.4.6 0 1.2.2 1.5.7.3.5.3 1.2.3 1.8v.4c-1.5.2-3.5.3-4.9 1-1.7.7-2.8 2.1-2.8 4 0 2.5 1.6 3.7 3.6 3.7 1.7 0 2.7-.4 4-1.7.4.6.6 1 1.4 1.6.2.1.5.1.6 0l1.9-1.7c.2-.1.2-.4 0-.6-.2-.2-.5-.4-.6-.5zm-4.1-2.6c0 1.1 0 2-.6 2.7-.5.6-1.2 1-2 1-.9 0-1.5-.7-1.5-1.7 0-2 1.8-2.4 4.1-2.4v.4zm7.8 5.9c-2.6 1.9-6.3 2.9-9.5 2.9-4.5 0-8.6-1.7-11.7-4.5-.2-.2 0-.5.3-.3 3.4 2 7.5 3.1 11.8 3.1 2.9 0 6.1-.6 9-1.9.4-.1.8.4.1.7zm1-1.2c-.3-.4-2.1-.2-2.9-.1-.2 0-.3-.2-.1-.3 1.4-1 3.7-.7 4-.4.3.3-.1 2.7-1.4 3.8-.2.2-.4.1-.3-.1.3-.7.9-2.5.7-2.9z"
          />
        </svg>
      );
    case "audible":
      return (
        <svg viewBox="0 0 24 24" className={`${iconClassName} block`} aria-hidden="true">
          <path
            fill="currentColor"
            d="M12 4.5a9.5 9.5 0 0 0-7.6 3.8l1.6 1.2a7.5 7.5 0 0 1 12 0l1.6-1.2A9.5 9.5 0 0 0 12 4.5zm0 4a5.5 5.5 0 0 0-4.4 2.2l1.6 1.2a3.5 3.5 0 0 1 5.6 0l1.6-1.2A5.5 5.5 0 0 0 12 8.5zM2 15.5l10 5.5 10-5.5-1.4-1.4L12 18.8l-8.6-4.7L2 15.5z"
          />
        </svg>
      );
    default:
      return null;
  }
}

export function SocialIcons({
  className = "",
  linkClassName = "",
  iconClassName,
}: {
  className?: string;
  linkClassName?: string;
  iconClassName?: string;
}) {
  return (
    <div className={`flex items-center gap-4 ${className}`} aria-label="Social links">
      {SOCIAL_LINKS.map((item) => (
        <a
          key={item.key}
          href={item.url}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={item.label}
          className={`inline-flex items-center justify-center transition-colors duration-200 ${linkClassName}`}
        >
          <SocialSvg iconKey={item.key} iconClassName={iconClassName} />
        </a>
      ))}
    </div>
  );
}
