import React from "react";
import { requireAdmin } from "@/lib/auth/admin";
import { SimpleCrudClient } from "@/components/admin/SimpleCrudClient";

export default async function AdminSubscribersPage() {
  const { supabase } = await requireAdmin();
  const { data } = await supabase
    .from("newsletter_subscribers")
    .select("*")
    .order("subscribed_at", { ascending: false });

  return (
    <SimpleCrudClient
      title="Newsletter Subscribers"
      subtitle="View active and unsubscribed readers and export to CSV."
      table="newsletter_subscribers"
      allowCreate={false}
      csvExport={true}
      rows={(data || []) as Record<string, unknown>[]}
      columns={[
        { key: "email", label: "Email" },
        { key: "language", label: "Language" },
        { key: "status", label: "Status" },
        { key: "subscribed_at", label: "Subscribed" },
      ]}
      fields={[]}
    />
  );
}
