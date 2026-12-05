import React from "react";
import { buildPageMetadata } from "@/lib/seo/metadata";
import { ContactView } from "@/components/website/pages/ContactView";

export const metadata = buildPageMetadata({
  title: "सम्पर्क — सौमित्र सक्सेना",
  description: "सौमित्र सक्सेना को संदेश लिखें।",
  path: "/hi/contact",
  lang: "hi",
});

export default function HindiContactPage() {
  return <ContactView lang="hi" />;
}
