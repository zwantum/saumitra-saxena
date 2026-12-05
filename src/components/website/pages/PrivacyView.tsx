import React from "react";
import type { Language } from "@/types/database";
import { localizePath } from "@/lib/i18n/dictionary";
import { Header } from "@/components/website/Header";
import { Footer } from "@/components/website/Footer";
import { PageHeading } from "@/components/website/PageHeading";

export function PrivacyView({ lang }: { lang: Language }) {
  const isHi = lang === "hi";

  return (
    <div lang={lang} className="min-h-screen flex flex-col bg-[#FAF9F6] text-[#242424]">
      <Header lang={lang} variant="light" />

      <PageHeading
        lang={lang}
        kicker={isHi ? "विधिक सूचना" : "Legal"}
        title={isHi ? "गोपनीयता नीति" : "Privacy Policy"}
        breadcrumbs={[
          { label: isHi ? "मुख्य पृष्ठ" : "Home", href: localizePath("/", lang) },
          { label: isHi ? "गोपनीयता नीति" : "Privacy Policy" },
        ]}
      />

      <main className="flex-1 py-14 sm:py-20">
        <div className="max-w-3xl mx-auto px-5 sm:px-7 bg-white border border-[#E8E5DF] rounded-sm p-7 sm:p-11 editorial-prose" lang={lang}>
          {isHi ? (
            <>
              <h2>जानकारी का संग्रह</h2>
              <p>
                यह वेबसाइट केवल वही जानकारी एकत्र करती है जो आप स्वेच्छा से सम्पर्क फ़ॉर्म या न्यूज़लेटर सदस्यता के माध्यम से प्रदान करते हैं (जैसे आपका नाम और ईमेल पता)।
              </p>
              <h2>जानकारी का उपयोग</h2>
              <p>
                आपकी जानकारी का उपयोग केवल आपके संदेशों का उत्तर देने या नयी पुस्तकों व लेखों की सूचना भेजने के लिए किया जाता है। इसे किसी तीसरे पक्ष को बेचा या साझा नहीं किया जाता।
              </p>
              <h2>कॉपीराइट</h2>
              <p>
                इस वेबसाइट पर प्रकाशित सभी कविताएँ, कहानियाँ, उपन्यास-अंश और छायाचित्र सौमित्र सक्सेना के कॉपीराइट के अधीन हैं।
              </p>
            </>
          ) : (
            <>
              <h2>Information We Collect</h2>
              <p>
                This website collects only the information you voluntarily submit through the contact form or newsletter subscription (such as your name and email address).
              </p>
              <h2>How Information Is Used</h2>
              <p>
                Information submitted via the contact form is used solely to respond to your inquiry. Email addresses submitted for updates are used only to send literary announcements and can be unsubscribed at any time. We do not sell or rent personal information to third parties.
              </p>
              <h2>Copyright</h2>
              <p>
                All poems, stories, excerpts, essays, and original photographs published on this site are the copyrighted work of Saumitra Saxena.
              </p>
            </>
          )}
        </div>
      </main>

      <Footer lang={lang} />
    </div>
  );
}
