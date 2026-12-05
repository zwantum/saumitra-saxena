import React from "react";
import type { Language } from "@/types/database";
import { localizePath } from "@/lib/i18n/dictionary";
import { Header } from "@/components/website/Header";
import { Footer } from "@/components/website/Footer";
import { PageHeading } from "@/components/website/PageHeading";
import { ContactForm } from "@/components/website/ContactForm";
import { SocialIcons } from "@/components/website/SocialIcons";

export function ContactView({ lang }: { lang: Language }) {
  const isHi = lang === "hi";

  return (
    <div lang={lang} className="min-h-screen flex flex-col bg-[#FAF9F6] text-[#242424]">
      <Header lang={lang} variant="light" />

      <PageHeading
        lang={lang}
        kicker={isHi ? "संवाद" : "Get in Touch"}
        title={isHi ? "सम्पर्क" : "Contact"}
        description={
          isHi
            ? "किसी पुस्तक, कविता, पाठ-आयोजन, समीक्षा-प्रति या साक्षात्कार के लिए लेखक को लिखें।"
            : "Write to Saumitra regarding books, poetry, readings, review copies, or interviews."
        }
        breadcrumbs={[
          { label: isHi ? "मुख्य पृष्ठ" : "Home", href: localizePath("/", lang) },
          { label: isHi ? "सम्पर्क" : "Contact" },
        ]}
      />

      <main className="flex-1 py-14 sm:py-20">
        <div className="max-w-[1400px] mx-auto px-5 sm:px-7 grid grid-cols-1 lg:grid-cols-12 gap-12">
          <div className="lg:col-span-7">
            <ContactForm lang={lang} />
          </div>

          <aside className="lg:col-span-5 space-y-6">
            <div className="bg-white border border-[#E8E5DF] rounded-sm p-7">
              <h2 className="font-display text-2xl font-medium">
                {isHi ? "लेखक से जुड़ें" : "Connect with Saumitra"}
              </h2>
              <p className="mt-3 text-[#555555] leading-relaxed">
                {isHi
                  ? "समीक्षा-प्रति, साक्षात्कार या साहित्यिक आयोजनों के निमंत्रण के लिए बायीं ओर दिया गया फ़ॉर्म भरें।"
                  : "For review copies, literary invitations, or reader notes, please use the contact form."}
              </p>

              <div className="mt-6 pt-5 border-t border-[#E8E5DF]">
                <p className="font-sans text-xs uppercase tracking-wider text-[#777777] mb-3">
                  {isHi ? "अन्य मंच" : "Author Profiles"}
                </p>
                <SocialIcons linkClassName="text-[#242424]/75 hover:text-[#14666B]" />
              </div>
            </div>
          </aside>
        </div>
      </main>

      <Footer lang={lang} />
    </div>
  );
}
