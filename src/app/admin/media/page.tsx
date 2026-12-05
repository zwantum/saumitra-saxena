import React from "react";
import { requireAdmin } from "@/lib/auth/admin";
import { SimpleCrudClient } from "@/components/admin/SimpleCrudClient";

export default async function AdminMediaPage() {
  const { supabase } = await requireAdmin();
  const { data } = await supabase
    .from("media")
    .select("*")
    .order("created_at", { ascending: false });

  return (
    <SimpleCrudClient
      title="Media Library"
      subtitle="Manage uploaded images, audio files, and documents stored in Supabase Storage."
      table="media"
      rows={(data || []) as Record<string, unknown>[]}
      columns={[
        { key: "filename", label: "Filename" },
        { key: "media_type", label: "Type" },
        { key: "url", label: "Public URL" },
      ]}
      fields={[
        { name: "filename", label: "Filename", type: "text", required: true },
        { name: "url", label: "File URL", type: "text", required: true },
        {
          name: "media_type",
          label: "Media Type",
          type: "select",
          options: [
            { value: "image", label: "Image" },
            { value: "audio", label: "Audio" },
            { value: "document", label: "Document" },
            { value: "video", label: "Video" },
          ],
        },
        { name: "alt_text", label: "Alt Text", type: "text" },
      ]}
    />
  );
}
