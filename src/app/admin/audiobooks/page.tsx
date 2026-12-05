import React from "react";
import { requireAdmin } from "@/lib/auth/admin";
import { SimpleCrudClient } from "@/components/admin/SimpleCrudClient";

export default async function AdminAudiobooksPage() {
  const { supabase } = await requireAdmin();
  const { data } = await supabase.from("audiobooks").select("*").order("sort_order");

  return (
    <SimpleCrudClient
      title="Audiobooks"
      subtitle="Manage audiobooks and audio URLs."
      table="audiobooks"
      rows={(data || []) as Record<string, unknown>[]}
      columns={[
        { key: "title", label: "Title" },
        { key: "narrator", label: "Narrator" },
        { key: "duration_label", label: "Duration" },
        { key: "status", label: "Status" },
      ]}
      fields={[
        { name: "title", label: "Title", type: "text", required: true },
        { name: "title_hi", label: "Hindi Title", type: "text" },
        { name: "slug", label: "Slug", type: "text", required: true, autoSlugFrom: "title" },
        { name: "narrator", label: "Narrator", type: "text" },
        { name: "duration_label", label: "Duration", type: "text" },
        { name: "cover_image", label: "Cover Image URL", type: "text" },
        { name: "audio_url", label: "Audio File URL", type: "text" },
        { name: "description", label: "Description", type: "textarea" },
        {
          name: "status",
          label: "Status",
          type: "select",
          options: [
            { value: "published", label: "Published" },
            { value: "draft", label: "Draft" },
          ],
        },
      ]}
    />
  );
}
