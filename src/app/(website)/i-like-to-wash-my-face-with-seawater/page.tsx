import React from "react";
import { buildPageMetadata } from "@/lib/seo/metadata";
import { ThreeBooksView } from "@/components/website/pages/ThreeBooksView";

export const revalidate = 60;

export const metadata = buildPageMetadata({
  title: "I Like to Wash My Face with Seawater — Saumitra, translated by Dhiraj Singh",
  description:
    "Mitra in English, translated by Dhiraj Singh (2020), and narrated as an audiobook by Harish Bhimani.",
  path: "/i-like-to-wash-my-face-with-seawater",
  lang: "en",
  type: "book",
  image: "https://mitrasaumitra.com/assets/books/og-sea-en.jpg",
});

export default function SeawaterPage() {
  return <ThreeBooksView bookKey="sea" lang="en" />;
}
