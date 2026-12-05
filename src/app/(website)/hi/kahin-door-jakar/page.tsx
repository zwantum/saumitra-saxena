import React from "react";
import { buildPageMetadata } from "@/lib/seo/metadata";
import { ThreeBooksView } from "@/components/website/pages/ThreeBooksView";

export const revalidate = 60;

export const metadata = buildPageMetadata({
  title: "कहीं दूर जाकर… दम तोड़ने का मन होता है — सौमित्र की कविताएँ",
  description:
    "सौमित्र का कविता-संग्रह ‘कहीं दूर जाकर… दम तोड़ने का मन होता है’ (2023) और हरीश भिमानी की आवाज़ में ऑडियोबुक।",
  path: "/hi/kahin-door-jakar",
  lang: "hi",
  type: "book",
  image: "https://mitrasaumitra.com/assets/books/og-kdj-hi.jpg",
});

export default function HindiKahinDoorPage() {
  return <ThreeBooksView bookKey="kdj" lang="hi" />;
}
