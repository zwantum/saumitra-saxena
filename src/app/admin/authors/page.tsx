import React from "react";
import { requireAdmin } from "@/lib/auth/admin";
import { SimpleCrudClient } from "@/components/admin/SimpleCrudClient";

export default async function AdminAuthorsPage() {
  const { supabase } = await requireAdmin();
  const { data } = await supabase.from("blog_authors").select("*").order("name");

  return (
    <SimpleCrudClient
      title="Authors"
      subtitle="Manage author profiles."
      table="blog_authors"
      rows={(data || []) as Record<string, unknown>[]}
      columns={[
        { key: "name", label: "Name" },
        { key: "designation", label: "Designation" },
        { key: "language", label: "Language" },
      ]}
      fields={[
        { name: "name", label: "Name", type: "text", required: true },
        { name: "name_hi", label: "Hindi Name", type: "text" },
        { name: "slug", label: "Slug", type: "text", required: true, autoSlugFrom: "name" },
        { name: "designation", label: "Designation", type: "text" },
        { name: "bio", label: "Biography", type: "textarea" },
        { name: "avatar_url", label: "Profile Image URL", type: "text" },
        {
          name: "language",
          label: "Language",
          type: "select",
          options: [
            { value: "en", label: "English" },
            { value: "hi", label: "Hindi" },
          ],
        },
      ]}
    />
  );
}
