import { NextResponse } from "next/server";
import { z } from "zod";
import { createPublicClient } from "@/lib/supabase/server";

const newsletterSchema = z.object({
  email: z.string().email().max(180),
  name: z.string().max(120).optional(),
  language: z.enum(["en", "hi"]).default("en"),
});

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const parsed = newsletterSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        { error: "Please provide a valid email address." },
        { status: 400 }
      );
    }

    const supabase = createPublicClient();
    if (!supabase) {
      return NextResponse.json(
        { error: "Database connection is not configured yet." },
        { status: 503 }
      );
    }

    const { error } = await supabase.from("newsletter_subscribers").upsert(
      {
        email: parsed.data.email.toLowerCase(),
        name: parsed.data.name || null,
        language: parsed.data.language,
        status: "active",
      },
      { onConflict: "email" }
    );

    if (error) {
      return NextResponse.json(
        { error: "Could not complete subscription." },
        { status: 500 }
      );
    }

    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  }
}
