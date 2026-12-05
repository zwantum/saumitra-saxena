import React from "react";
import { requireAdmin } from "@/lib/auth/admin";
import { SimpleCrudClient } from "@/components/admin/SimpleCrudClient";

export default async function AdminTagsPage() {
  const { supabase } = await requireAdmin();
  const { data } = await supabase.from("blog_tags").select("*").order("name");

  return (
    <SimpleCrudClient
      title="Tags"
      subtitle="Manage tags for blogs."
      table="blog_tags"
      rows={(data || []) as Record<string, unknown>[]}
      columns={[
        { key: "name", label: "Tag Name" },
        { key: "name_hi", label: "Hindi Name" },
        { key: "slug", label: "Slug" },
      ]}
      fields={[
        { name: "name", label: "Name", type: "text", required: true },
        { name: "name_hi", label: "Hindi Name", type: "text" },
        { name: "slug", label: "Slug", type: "text", required: true, autoSlugFrom: "name" },
      ]}
    />
  );
}
