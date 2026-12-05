import React from "react";
import { buildPageMetadata } from "@/lib/seo/metadata";
import { ThreeBooksView } from "@/components/website/pages/ThreeBooksView";

export const revalidate = 60;

export const metadata = buildPageMetadata({
  title: "Kahin Door Jakar… Dam Todne Ka Man Hota Hai — poems by Saumitra",
  description:
    "Sixty-one Hindi poems by Saumitra (2023), and an audiobook narrated by Harish Bhimani (Somewhere Far Away, I Want to Breathe My Last).",
  path: "/kahin-door-jakar",
  lang: "en",
  type: "book",
  image: "https://mitrasaumitra.com/assets/books/og-kdj-en.jpg",
});

export default function KahinDoorPage() {
  return <ThreeBooksView bookKey="kdj" lang="en" />;
}
