import React from "react";
import { buildPageMetadata } from "@/lib/seo/metadata";
import { ContactView } from "@/components/website/pages/ContactView";

export const metadata = buildPageMetadata({
  title: "Contact — Saumitra Saxena",
  description:
    "Write to Saumitra Saxena regarding books, poetry, readings, review copies, or interviews.",
  path: "/contact",
  lang: "en",
});

export default function ContactPage() {
  return <ContactView lang="en" />;
}
