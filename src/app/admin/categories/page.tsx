import React from "react";
import { requireAdmin } from "@/lib/auth/admin";
import { SimpleCrudClient } from "@/components/admin/SimpleCrudClient";

export default async function AdminCategoriesPage() {
  const { supabase } = await requireAdmin();
  const { data } = await supabase.from("blog_categories").select("*").order("name");

  return (
    <SimpleCrudClient
      title="Categories"
      subtitle="Manage blog categories (Science Blog, Literature Blog, etc.)."
      table="blog_categories"
      rows={(data || []) as Record<string, unknown>[]}
      columns={[
        { key: "name", label: "Name" },
        { key: "name_hi", label: "Hindi Name" },
        { key: "slug", label: "Slug" },
      ]}
      fields={[
        { name: "name", label: "Name", type: "text", required: true },
        { name: "name_hi", label: "Hindi Name", type: "text" },
        { name: "slug", label: "Slug", type: "text", required: true, autoSlugFrom: "name" },
        { name: "description", label: "Description", type: "textarea" },
        { name: "meta_title", label: "SEO Meta Title", type: "text" },
        { name: "meta_description", label: "SEO Meta Description", type: "textarea" },
      ]}
    />
  );
}
