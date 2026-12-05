import React from "react";
import { requireAdmin } from "@/lib/auth/admin";
import { SimpleCrudClient } from "@/components/admin/SimpleCrudClient";

export default async function AdminCommentsPage() {
  const { supabase } = await requireAdmin();
  const { data } = await supabase
    .from("comments")
    .select("*")
    .order("created_at", { ascending: false });

  return (
    <SimpleCrudClient
      title="Comments"
      subtitle="Moderate blog comments. Comments are disabled by default until enabled in Settings."
      table="comments"
      moderationMode="comments"
      allowCreate={false}
      rows={(data || []) as Record<string, unknown>[]}
      columns={[
        { key: "author_name", label: "Author" },
        { key: "content", label: "Comment" },
        { key: "approved", label: "Approved" },
      ]}
      fields={[]}
    />
  );
}
