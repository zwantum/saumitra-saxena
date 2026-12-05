import React from "react";
import { buildPageMetadata } from "@/lib/seo/metadata";
import { SwapnadrashtaView } from "@/components/website/pages/SwapnadrashtaView";

export const revalidate = 60;

export const metadata = buildPageMetadata({
  title: "एक स्वप्नद्रष्टा का रोमांटिसिज़्म (Dreams of a Psychopath) — सौमित्र की लंबी कविता",
  description:
    "सौमित्र की चर्चित लंबी कविता ‘एक स्वप्नद्रष्टा का रोमांटिसिज़्म’ और उसका अंग्रेज़ी अनुवाद ‘Dreams of a Psychopath’। अंश पढ़ें, हरीश भिमानी के स्वर में सुनें और पुस्तक प्राप्त करें।",
  path: "/hi/ek-swapnadrashta-ka-romanticism",
  lang: "hi",
  type: "book",
  image: "https://mitrasaumitra.com/assets/swapnadrashta/og-swapnadrashta.jpg",
});

export default function HindiEkSwapnadrashtaPage() {
  return <SwapnadrashtaView lang="hi" />;
}
