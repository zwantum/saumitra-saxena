"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { createClient } from "@/lib/supabase/client";

export default function AdminLoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    const supabase = createClient();
    if (!supabase) {
      setError(
        "Supabase environment variables are not configured. Set NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_ANON_KEY in .env.local."
      );
      setLoading(false);
      return;
    }

    const { error: authError } = await supabase.auth.signInWithPassword({
      email,
      password,
    });

    if (authError) {
      setError(authError.message);
      setLoading(false);
      return;
    }

    router.push("/admin");
    router.refresh();
  };

  return (
    <div className="min-h-screen bg-[#FAF9F6] flex flex-col justify-center items-center px-5 font-sans">
      <div className="w-full max-w-md bg-white border border-[#E8E5DF] rounded-sm p-8 shadow-sm">
        <div className="text-center mb-7">
          <h1 className="font-display text-3xl font-medium text-[#242424]">
            Admin Sign In
          </h1>
          <p className="text-sm text-[#777777] mt-1">
            Mitra Saumitra Editorial CMS
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label
              htmlFor="admin-email"
              className="block text-sm font-medium text-[#242424] mb-1"
            >
              Email
            </label>
            <input
              id="admin-email"
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full px-3.5 py-2.5 bg-[#FAF9F6] border border-[#E8E5DF] rounded-sm text-sm focus:outline-none focus:border-[#14666B]"
            />
          </div>

          <div>
            <label
              htmlFor="admin-password"
              className="block text-sm font-medium text-[#242424] mb-1"
            >
              Password
            </label>
            <input
              id="admin-password"
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full px-3.5 py-2.5 bg-[#FAF9F6] border border-[#E8E5DF] rounded-sm text-sm focus:outline-none focus:border-[#14666B]"
            />
          </div>

          {error && (
            <div className="p-3 bg-[#C2643F]/10 border border-[#C2643F]/25 text-[#C2643F] text-xs rounded-sm">
              {error}
            </div>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full py-2.5 bg-[#14666B] text-white text-sm font-medium rounded-sm hover:bg-[#0E4B4F] transition-colors disabled:opacity-60"
          >
            {loading ? "Signing in..." : "Sign In"}
          </button>
        </form>

        <div className="mt-6 text-center">
          <Link href="/" className="text-xs text-[#777777] hover:text-[#14666B]">
            ← Back to Public Website
          </Link>
        </div>
      </div>
    </div>
  );
}
