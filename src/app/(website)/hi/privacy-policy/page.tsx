import React from "react";
import { buildPageMetadata } from "@/lib/seo/metadata";
import { PrivacyView } from "@/components/website/pages/PrivacyView";

export const metadata = buildPageMetadata({
  title: "गोपनीयता नीति — सौमित्र सक्सेना",
  description: "गोपनीयता नीति एवं कॉपीराइट सूचना।",
  path: "/hi/privacy-policy",
  lang: "hi",
});

export default function HindiPrivacyPage() {
  return <PrivacyView lang="hi" />;
}
