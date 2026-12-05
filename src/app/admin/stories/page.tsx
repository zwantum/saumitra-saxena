import React from "react";
import { requireAdmin } from "@/lib/auth/admin";
import { SimpleCrudClient } from "@/components/admin/SimpleCrudClient";

export default async function AdminStoriesPage() {
  const { supabase } = await requireAdmin();
  const { data } = await supabase
    .from("stories")
    .select("*")
    .order("created_at", { ascending: false });

  return (
    <SimpleCrudClient
      title="Stories"
      subtitle="Manage short stories."
      table="stories"
      rows={(data || []) as Record<string, unknown>[]}
      columns={[
        { key: "title", label: "Title" },
        { key: "language", label: "Language" },
        { key: "status", label: "Status" },
      ]}
      fields={[
        { name: "title", label: "Title", type: "text", required: true },
        { name: "title_hi", label: "Hindi Title", type: "text" },
        { name: "slug", label: "Slug", type: "text", required: true, autoSlugFrom: "title" },
        { name: "excerpt", label: "Short Description", type: "textarea" },
        { name: "content", label: "Story Content", type: "textarea", required: true },
        { name: "cover_image", label: "Cover Image URL", type: "text" },
        {
          name: "language",
          label: "Language",
          type: "select",
          options: [
            { value: "hi", label: "Hindi" },
            { value: "en", label: "English" },
          ],
        },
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
