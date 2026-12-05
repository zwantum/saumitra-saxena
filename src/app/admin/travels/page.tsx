import React from "react";
import { requireAdmin } from "@/lib/auth/admin";
import { SimpleCrudClient } from "@/components/admin/SimpleCrudClient";

export default async function AdminTravelsPage() {
  const { supabase } = await requireAdmin();
  const { data } = await supabase
    .from("travels")
    .select("*")
    .order("published_at", { ascending: false });

  return (
    <SimpleCrudClient
      title="Travels"
      subtitle="Manage travel stories and photography."
      table="travels"
      rows={(data || []) as Record<string, unknown>[]}
      columns={[
        { key: "title", label: "Title" },
        { key: "location", label: "Location" },
        { key: "language", label: "Language" },
        { key: "status", label: "Status" },
      ]}
      fields={[
        { name: "title", label: "Title", type: "text", required: true },
        { name: "title_hi", label: "Hindi Title", type: "text" },
        { name: "slug", label: "Slug", type: "text", required: true, autoSlugFrom: "title" },
        { name: "location", label: "Location", type: "text" },
        { name: "excerpt", label: "Short Description", type: "textarea" },
        { name: "featured_image", label: "Featured Photo URL", type: "text" },
        {
          name: "language",
          label: "Language",
          type: "select",
          options: [
            { value: "en", label: "English" },
            { value: "hi", label: "Hindi" },
          ],
        },
        { name: "featured", label: "Featured Travel Story", type: "checkbox" },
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
