"use client";

import React, { useState } from "react";
import type { Language } from "@/types/database";

export function NewsletterForm({ lang = "en" }: { lang?: Language }) {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [message, setMessage] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setStatus("loading");
    setMessage("");

    try {
      const res = await fetch("/api/newsletter", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: email.trim(), language: lang }),
      });
      const data = await res.json();
      if (!res.ok) {
        setStatus("error");
        setMessage(
          data.error ||
            (lang === "hi"
              ? "सदस्यता दर्ज करने में त्रुटि हुई।"
              : "Could not subscribe. Please try again.")
        );
      } else {
        setStatus("success");
        setEmail("");
        setMessage(
          lang === "hi"
            ? "धन्यवाद! नयी रचनाओं की सूचना आपको भेजी जाएगी।"
            : "Thank you. You will receive updates on new books and essays."
        );
      }
    } catch {
      setStatus("error");
      setMessage(
        lang === "hi"
          ? "नेटवर्क त्रुटि। कृपया पुनः प्रयास करें।"
          : "Network error. Please try again."
      );
    }
  };

  return (
    <form onSubmit={handleSubmit} className="max-w-md mx-auto mt-6">
      <div className="flex flex-col sm:flex-row gap-2.5">
        <label htmlFor="newsletter-email" className="sr-only">
          {lang === "hi" ? "ईमेल पता" : "Email address"}
        </label>
        <input
          id="newsletter-email"
          type="email"
          required
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder={lang === "hi" ? "आपका ईमेल पता" : "Your email address"}
          className="flex-1 px-4 py-2.5 bg-white border border-[#E8E5DF] rounded-sm text-[#242424] font-sans text-sm focus:outline-none focus:border-[#14666B]"
        />
        <button
          type="submit"
          disabled={status === "loading"}
          className="px-5 py-2.5 bg-[#14666B] text-white font-sans text-sm font-medium rounded-sm hover:bg-[#0E4B4F] transition-colors disabled:opacity-60 whitespace-nowrap"
        >
          {status === "loading"
            ? lang === "hi"
              ? "जारी है..."
              : "Subscribing..."
            : lang === "hi"
              ? "सदस्य बनें"
              : "Subscribe"}
        </button>
      </div>
      {message && (
        <p
          role="status"
          className={`mt-2.5 text-sm font-sans ${
            status === "error" ? "text-[#C2643F]" : "text-[#14666B]"
          }`}
        >
          {message}
        </p>
      )}
    </form>
  );
}
