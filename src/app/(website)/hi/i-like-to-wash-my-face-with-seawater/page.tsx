import React from "react";
import { buildPageMetadata } from "@/lib/seo/metadata";
import { ThreeBooksView } from "@/components/website/pages/ThreeBooksView";

export const revalidate = 60;

export const metadata = buildPageMetadata({
  title: "I Like to Wash My Face with Seawater — ‘मित्र’ का अंग्रेज़ी अनुवाद",
  description:
    "धीरज सिंह द्वारा अनूदित ‘मित्र’ का अंग्रेज़ी संस्करण और हरीश भिमानी के स्वर में ऑडियोबुक।",
  path: "/hi/i-like-to-wash-my-face-with-seawater",
  lang: "hi",
  type: "book",
  image: "https://mitrasaumitra.com/assets/books/og-sea-hi.jpg",
});

export default function HindiSeawaterPage() {
  return <ThreeBooksView bookKey="sea" lang="hi" />;
}
