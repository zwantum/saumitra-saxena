import React from "react";
import { buildPageMetadata } from "@/lib/seo/metadata";
import { AmarChitraView } from "@/components/website/pages/AmarChitraView";

export const metadata = buildPageMetadata({
  title: "Amarchitra, Part One: Vaishnavi — a novel by Saumitra",
  description:
    "From Jayadeva’s twelfth-century Puri to the Calcutta of 1897 — a Hindi novel in twenty-one parvas, each named for a woman. Vani Prakashan, 2026.",
  path: "/amar-chitra",
  lang: "en",
  image: "https://mitrasaumitra.com/assets/amarchitra/og-amarchitra.jpg",
  type: "book",
});

export default function AmarChitraPage() {
  return <AmarChitraView lang="en" />;
}
