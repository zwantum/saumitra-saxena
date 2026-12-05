import React from "react";
import { buildPageMetadata } from "@/lib/seo/metadata";
import { ThreeBooksView } from "@/components/website/pages/ThreeBooksView";

export const revalidate = 60;

export const metadata = buildPageMetadata({
  title: "मित्र — सौमित्र का पहला कविता-संग्रह (भारतीय ज्ञानपीठ नवलेखन पुरस्कार)",
  description:
    "सौमित्र का पहला कविता-संग्रह ‘मित्र’ — भारतीय ज्ञानपीठ नवलेखन पुरस्कार (2006) से सम्मानित, भारतीय ज्ञानपीठ से प्रकाशित (2008)।",
  path: "/hi/mitra",
  lang: "hi",
  type: "book",
  image: "https://mitrasaumitra.com/assets/books/og-mitra-hi.jpg",
});

export default function HindiMitraPage() {
  return <ThreeBooksView bookKey="mitra" lang="hi" />;
}
