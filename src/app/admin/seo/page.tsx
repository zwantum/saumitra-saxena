import React from "react";
import { requireAdmin } from "@/lib/auth/admin";
import { SimpleCrudClient } from "@/components/admin/SimpleCrudClient";

export default async function AdminSeoPage() {
  const { supabase } = await requireAdmin();
  const { data } = await supabase.from("seo_metadata").select("*").order("route");

  return (
    <SimpleCrudClient
      title="SEO Settings"
      subtitle="Manage route-level meta titles, descriptions, canonicals, and Open Graph tags."
      table="seo_metadata"
      rows={(data || []) as Record<string, unknown>[]}
      columns={[
        { key: "route", label: "Route" },
        { key: "meta_title", label: "Meta Title" },
        { key: "robots", label: "Robots" },
      ]}
      fields={[
        { name: "route", label: "Route (e.g. /about-us)", type: "text", required: true },
        { name: "meta_title", label: "Meta Title", type: "text" },
        { name: "meta_description", label: "Meta Description", type: "textarea" },
        { name: "canonical_url", label: "Canonical URL", type: "text" },
        { name: "og_image", label: "Open Graph Image URL", type: "text" },
        { name: "robots", label: "Robots Directive", type: "text" },
      ]}
    />
  );
}
