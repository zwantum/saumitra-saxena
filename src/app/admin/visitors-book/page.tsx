import React from "react";
import { requireAdmin } from "@/lib/auth/admin";
import { SimpleCrudClient } from "@/components/admin/SimpleCrudClient";

export default async function AdminVisitorsBookPage() {
  const { supabase } = await requireAdmin();
  const { data } = await supabase
    .from("visitors_book")
    .select("*")
    .order("created_at", { ascending: false });

  return (
    <SimpleCrudClient
      title="Visitors’ Book"
      subtitle="Approve or remove visitor notes. Messages are hidden until approved."
      table="visitors_book"
      moderationMode="visitors_book"
      allowCreate={false}
      rows={(data || []) as Record<string, unknown>[]}
      columns={[
        { key: "name", label: "Name" },
        { key: "location", label: "Location" },
        { key: "message", label: "Message" },
        { key: "approved", label: "Approved" },
      ]}
      fields={[]}
    />
  );
}
