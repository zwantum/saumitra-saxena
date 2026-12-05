import React from "react";
import { buildPageMetadata } from "@/lib/seo/metadata";
import { AboutView } from "@/components/website/pages/AboutView";

export const metadata = buildPageMetadata({
  title: "सौमित्र सक्सेना — लेखक परिचय",
  description:
    "हिन्दी कवि, कथाकार, उपन्यासकार और स्वच्छ ऊर्जा व जलवायु विज्ञान के वरिष्ठ वैज्ञानिक सौमित्र सक्सेना का परिचय।",
  path: "/hi/about-us",
  lang: "hi",
  type: "profile",
});

export default function HindiAboutPage() {
  return <AboutView lang="hi" />;
}
