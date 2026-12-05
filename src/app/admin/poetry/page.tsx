import React from "react";
import { requireAdmin } from "@/lib/auth/admin";
import { SimpleCrudClient } from "@/components/admin/SimpleCrudClient";

export default async function AdminPoetryPage() {
  const { supabase } = await requireAdmin();
  const { data } = await supabase
    .from("poems")
    .select("*")
    .order("created_at", { ascending: false });

  return (
    <SimpleCrudClient
      title="Poetry"
      subtitle="Manage poems. Line breaks and blank-line stanza breaks are strictly preserved."
      table="poems"
      rows={(data || []) as Record<string, unknown>[]}
      columns={[
        { key: "title", label: "Title" },
        { key: "language", label: "Language" },
        { key: "featured", label: "Featured" },
        { key: "status", label: "Status" },
      ]}
      fields={[
        { name: "title", label: "Title", type: "text", required: true },
        { name: "title_hi", label: "Hindi Title", type: "text" },
        { name: "slug", label: "Slug", type: "text", required: true, autoSlugFrom: "title" },
        { name: "collection_name", label: "Collection Name", type: "text" },
        { name: "content", label: "Poem Text (use blank lines between stanzas)", type: "textarea", required: true },
        { name: "content_hi", label: "Hindi Poem Text", type: "textarea" },
        {
          name: "language",
          label: "Primary Language",
          type: "select",
          options: [
            { value: "hi", label: "Hindi" },
            { value: "en", label: "English" },
          ],
        },
        { name: "featured", label: "Featured Poem", type: "checkbox" },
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
