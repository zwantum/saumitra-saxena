import React from "react";
import { requireAdmin } from "@/lib/auth/admin";
import { SimpleCrudClient } from "@/components/admin/SimpleCrudClient";

export default async function AdminSettingsPage() {
  const { supabase } = await requireAdmin();
  const { data } = await supabase.from("site_settings").select("*");

  return (
    <SimpleCrudClient
      title="Website Settings"
      subtitle="Configure global site identity, default language, comments, and newsletter."
      table="site_settings"
      allowCreate={false}
      rows={(data || []) as Record<string, unknown>[]}
      columns={[
        { key: "site_name", label: "Site Name" },
        { key: "default_language", label: "Default Language" },
        { key: "comments_enabled", label: "Comments Enabled" },
        { key: "newsletter_enabled", label: "Newsletter Enabled" },
      ]}
      fields={[
        { name: "site_name", label: "Site Name", type: "text", required: true },
        { name: "site_name_hi", label: "Site Name (Hindi)", type: "text" },
        { name: "site_description", label: "Site Description", type: "textarea" },
        { name: "comments_enabled", label: "Enable Blog Comments", type: "checkbox" },
        { name: "newsletter_enabled", label: "Enable Newsletter", type: "checkbox" },
        {
          name: "default_language",
          label: "Default Language",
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
