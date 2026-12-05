"use client";

import React, { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import type { Language } from "@/types/database";

const contactSchema = z.object({
  name: z.string().min(2, "Please enter your name"),
  email: z.string().email("Please enter a valid email address"),
  subject: z.string().min(2, "Please enter a subject"),
  message: z.string().min(10, "Please write at least 10 characters"),
  website: z.string().optional(), // honeypot
});

type ContactFormValues = z.infer<typeof contactSchema>;

export function ContactForm({ lang = "en" }: { lang?: Language }) {
  const [serverState, setServerState] = useState<{
    type: "idle" | "success" | "error";
    text?: string;
  }>({ type: "idle" });

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ContactFormValues>({
    resolver: zodResolver(contactSchema),
  });

  const onSubmit = async (values: ContactFormValues) => {
    setServerState({ type: "idle" });
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });
      const data = await res.json();
      if (!res.ok) {
        setServerState({
          type: "error",
          text:
            data.error ||
            (lang === "hi"
              ? "संदेश भेजने में समस्या हुई।"
              : "Failed to send message. Please try again."),
        });
      } else {
        reset();
        setServerState({
          type: "success",
          text:
            lang === "hi"
              ? "आपका संदेश प्राप्त हुआ। धन्यवाद।"
              : "Thank you. Your message has been received.",
        });
      }
    } catch {
      setServerState({
        type: "error",
        text:
          lang === "hi"
            ? "नेटवर्क त्रुटि। कृपया पुनः प्रयास करें।"
            : "Network error. Please try again.",
      });
    }
  };

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="bg-white border border-[#E8E5DF] rounded-sm p-6 sm:p-8 space-y-5"
      noValidate
    >
      {/* Honeypot field for spam protection */}
      <input
        type="text"
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
        className="hidden"
        {...register("website")}
      />

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div>
          <label
            htmlFor="contact-name"
            className="block font-sans text-sm font-medium text-[#242424] mb-1.5"
          >
            {lang === "hi" ? "नाम" : "Name"}
          </label>
          <input
            id="contact-name"
            type="text"
            {...register("name")}
            className="w-full px-3.5 py-2.5 bg-[#FAF9F6] border border-[#E8E5DF] rounded-sm text-[#242424] font-sans text-sm focus:outline-none focus:border-[#14666B]"
          />
          {errors.name && (
            <p className="mt-1 text-xs font-sans text-[#C2643F]">
              {errors.name.message}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="contact-email"
            className="block font-sans text-sm font-medium text-[#242424] mb-1.5"
          >
            {lang === "hi" ? "ईमेल" : "Email"}
          </label>
          <input
            id="contact-email"
            type="email"
            {...register("email")}
            className="w-full px-3.5 py-2.5 bg-[#FAF9F6] border border-[#E8E5DF] rounded-sm text-[#242424] font-sans text-sm focus:outline-none focus:border-[#14666B]"
          />
          {errors.email && (
            <p className="mt-1 text-xs font-sans text-[#C2643F]">
              {errors.email.message}
            </p>
          )}
        </div>
      </div>

      <div>
        <label
          htmlFor="contact-subject"
          className="block font-sans text-sm font-medium text-[#242424] mb-1.5"
        >
          {lang === "hi" ? "विषय" : "Subject"}
        </label>
        <input
          id="contact-subject"
          type="text"
          {...register("subject")}
          className="w-full px-3.5 py-2.5 bg-[#FAF9F6] border border-[#E8E5DF] rounded-sm text-[#242424] font-sans text-sm focus:outline-none focus:border-[#14666B]"
        />
        {errors.subject && (
          <p className="mt-1 text-xs font-sans text-[#C2643F]">
            {errors.subject.message}
          </p>
        )}
      </div>

      <div>
        <label
          htmlFor="contact-message"
          className="block font-sans text-sm font-medium text-[#242424] mb-1.5"
        >
          {lang === "hi" ? "संदेश" : "Message"}
        </label>
        <textarea
          id="contact-message"
          rows={5}
          {...register("message")}
          className="w-full px-3.5 py-2.5 bg-[#FAF9F6] border border-[#E8E5DF] rounded-sm text-[#242424] font-sans text-sm focus:outline-none focus:border-[#14666B]"
        />
        {errors.message && (
          <p className="mt-1 text-xs font-sans text-[#C2643F]">
            {errors.message.message}
          </p>
        )}
      </div>

      {serverState.type !== "idle" && (
        <div
          role="status"
          className={`p-3.5 rounded-sm font-sans text-sm ${
            serverState.type === "success"
              ? "bg-[#14666B]/10 text-[#14666B] border border-[#14666B]/20"
              : "bg-[#C2643F]/10 text-[#C2643F] border border-[#C2643F]/20"
          }`}
        >
          {serverState.text}
        </div>
      )}

      <button
        type="submit"
        disabled={isSubmitting}
        className="px-6 py-3 bg-[#14666B] text-white font-sans text-sm font-medium rounded-sm hover:bg-[#0E4B4F] transition-colors disabled:opacity-60"
      >
        {isSubmitting
          ? lang === "hi"
            ? "भेजा जा रहा है..."
            : "Sending..."
          : lang === "hi"
            ? "संदेश भेजें"
            : "Send Message"}
      </button>
    </form>
  );
}
