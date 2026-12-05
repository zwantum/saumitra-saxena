import React from "react";
import { buildPageMetadata } from "@/lib/seo/metadata";
import { AmarChitraView } from "@/components/website/pages/AmarChitraView";

export const metadata = buildPageMetadata({
  title: "अमरचित्र भाग-1 : वैष्णवी — सौमित्र का उपन्यास",
  description:
    "बारहवीं सदी के जयदेव के पुरी से 1897 के कलकत्ता तक — इक्कीस पर्वों में रचा गया हिन्दी उपन्यास। वाणी प्रकाशन, 2026।",
  path: "/hi/amar-chitra",
  lang: "hi",
  image: "https://mitrasaumitra.com/assets/amarchitra/og-amarchitra-hi.jpg",
  type: "book",
});

export default function HindiAmarChitraPage() {
  return <AmarChitraView lang="hi" />;
}
