import React from "react";
import { buildPageMetadata } from "@/lib/seo/metadata";
import { getPublishedTravels } from "@/lib/supabase/queries";
import { TravelsView } from "@/components/website/pages/TravelsView";

export const revalidate = 60;

export const metadata = buildPageMetadata({
  title: "यात्राएँ — सौमित्र सक्सेना",
  description: "यात्रा-वृत्तान्त और लेखक द्वारा लिए गए छायाचित्र।",
  path: "/hi/travels",
  lang: "hi",
});

export default async function HindiTravelsPage() {
  const travels = await getPublishedTravels();
  return <TravelsView travels={travels} lang="hi" />;
}
