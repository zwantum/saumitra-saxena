import React from "react";
import { buildPageMetadata } from "@/lib/seo/metadata";
import { SwapnadrashtaView } from "@/components/website/pages/SwapnadrashtaView";

export const revalidate = 60;

export const metadata = buildPageMetadata({
  title: "Dreams of a Psychopath (Ek Swapnadrashta ka Romanticism) — a long poem by Saumitra",
  description:
    "Saumitra’s long Hindi poem Ek Swapnadrashta ka Romanticism, translated into English by Dhiraj Singh as Dreams of a Psychopath. Read excerpts, listen to Harish Bhimani’s reading, and order the book.",
  path: "/ek-swapnadrashta-ka-romanticism",
  lang: "en",
  type: "book",
  image: "https://mitrasaumitra.com/assets/swapnadrashta/og-swapnadrashta.jpg",
});

export default function EkSwapnadrashtaPage() {
  return <SwapnadrashtaView lang="en" />;
}
