import React from "react";
import { buildPageMetadata } from "@/lib/seo/metadata";
import { PrivacyView } from "@/components/website/pages/PrivacyView";

export const metadata = buildPageMetadata({
  title: "Privacy Policy — Saumitra Saxena",
  description: "Privacy policy and copyright notice for mitrasaumitra.com.",
  path: "/privacy-policy",
  lang: "en",
});

export default function PrivacyPage() {
  return <PrivacyView lang="en" />;
}
