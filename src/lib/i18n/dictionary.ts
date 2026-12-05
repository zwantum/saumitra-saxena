import type { Language } from "@/types/database";

export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL || "https://mitrasaumitra.com";

export const SOCIAL_LINKS = [
  {
    key: "facebook",
    label: "Facebook",
    url: "https://www.facebook.com/saumitra.saxena.7",
  },
  {
    key: "linkedin",
    label: "LinkedIn",
    url: "https://www.linkedin.com/in/saumitra-saxena-453195a",
  },
  {
    key: "x",
    label: "X",
    url: "https://x.com/saumitrasaxena",
  },
  {
    key: "amazon",
    label: "Amazon Author",
    url: "https://www.amazon.com/stores/author/B0862DJXYR",
  },
  {
    key: "audible",
    label: "Audible",
    url: "https://www.audible.com/author/Saumitra-Saxena/B0862DJXYR",
  },
] as const;

export interface NavLabels {
  home: string;
  about: string;
  books: string;
  poetry: string;
  stories: string;
  audiobooks: string;
  videos: string;
  amarChitra: string;
  travels: string;
  blogs: string;
  allBlogs: string;
  scienceBlog: string;
  literatureBlog: string;
  contact: string;
  privacyPolicy: string;
  languageLabel: string;
}

const enNav: NavLabels = {
  home: "Home",
  about: "About",
  books: "Books",
  poetry: "Poetry",
  stories: "Stories",
  audiobooks: "Audiobooks",
  videos: "Videos",
  amarChitra: "Amar Chitra",
  travels: "Travels",
  blogs: "Blogs",
  allBlogs: "All Blogs",
  scienceBlog: "Science Blog",
  literatureBlog: "Literature Blog",
  contact: "Contact Us",
  privacyPolicy: "Privacy Policy",
  languageLabel: "English",
};

const hiNav: NavLabels = {
  home: "मुख्य पृष्ठ",
  about: "परिचय",
  books: "पुस्तकें",
  poetry: "कविताएँ",
  stories: "कहानियाँ",
  audiobooks: "ऑडियोबुक",
  videos: "वीडियो",
  amarChitra: "अमरचित्र",
  travels: "यात्राएँ",
  blogs: "ब्लॉग",
  allBlogs: "सभी लेख",
  scienceBlog: "विज्ञान ब्लॉग",
  literatureBlog: "साहित्य ब्लॉग",
  contact: "सम्पर्क",
  privacyPolicy: "गोपनीयता नीति",
  languageLabel: "हिन्दी",
};

export function getNavLabels(lang: Language): NavLabels {
  return lang === "hi" ? hiNav : enNav;
}

export function localizePath(path: string, lang: Language): string {
  const clean = path.startsWith("/") ? path : `/${path}`;
  if (lang === "hi") {
    if (clean === "/") return "/hi";
    if (clean.startsWith("/hi/") || clean === "/hi") return clean;
    return `/hi${clean}`;
  }
  if (clean === "/hi") return "/";
  if (clean.startsWith("/hi/")) return clean.slice(3);
  return clean;
}

export const FOOTER_COPY = {
  en: {
    bio: "Hindi poet and writer. Scientist working on clean energy and climate-change mitigation.",
    copyright:
      "© 2026 Saumitra Saxena. All rights reserved. · All poems and texts on this site are the author’s copyrighted work.",
    poweredBy: "Powered by",
  },
  hi: {
    bio: "हिन्दी कवि, कथाकार और उपन्यासकार। स्वच्छ ऊर्जा तथा जलवायु-परिवर्तन पर कार्यरत वरिष्ठ वैज्ञानिक।",
    copyright:
      "© 2026 सौमित्र सक्सेना। सर्वाधिकार सुरक्षित। · इस वेबसाइट पर प्रकाशित सभी कविताएँ एवं रचनाएँ लेखक के कॉपीराइट के अधीन हैं।",
    poweredBy: "प्रायोजक",
  },
} as const;
