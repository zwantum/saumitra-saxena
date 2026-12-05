import React from "react";
import { buildPageMetadata } from "@/lib/seo/metadata";
import { AboutView } from "@/components/website/pages/AboutView";

export const metadata = buildPageMetadata({
  title: "About Saumitra Saxena",
  description:
    "Biography of Saumitra Saxena (सौमित्र), Hindi poet, storyteller, novelist, and senior research scientist working on clean energy and climate change.",
  path: "/about-us",
  lang: "en",
  type: "profile",
});

export default function AboutPage() {
  return <AboutView lang="en" />;
}
