import React from "react";
import { requireAdmin } from "@/lib/auth/admin";
import { SimpleCrudClient } from "@/components/admin/SimpleCrudClient";

export default async function AdminVideosPage() {
  const { supabase } = await requireAdmin();
  const { data } = await supabase
    .from("videos")
    .select("*")
    .order("published_at", { ascending: false });

  return (
    <SimpleCrudClient
      title="Videos"
      subtitle="Manage YouTube videos and readings."
      table="videos"
      rows={(data || []) as Record<string, unknown>[]}
      columns={[
        { key: "title", label: "Title" },
        { key: "platform", label: "Platform" },
        { key: "featured", label: "Featured" },
        { key: "status", label: "Status" },
      ]}
      fields={[
        { name: "title", label: "Video Title", type: "text", required: true },
        { name: "title_hi", label: "Hindi Title", type: "text" },
        { name: "youtube_url", label: "YouTube URL", type: "text", required: true },
        { name: "thumbnail_url", label: "Thumbnail URL", type: "text" },
        { name: "description", label: "Description", type: "textarea" },
        { name: "featured", label: "Featured Video", type: "checkbox" },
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
