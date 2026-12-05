import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";

export async function getAdminSession() {
  const supabase = await createClient();
  if (!supabase) return null;

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) return null;

  const { data: roleRow } = await supabase
    .from("user_roles")
    .select("role")
    .eq("user_id", user.id)
    .in("role", ["admin", "editor"])
    .maybeSingle();

  if (!roleRow) return null;

  return {
    user,
    role: roleRow.role as "admin" | "editor",
    supabase,
  };
}

export async function requireAdmin() {
  const session = await getAdminSession();
  if (!session) {
    redirect("/admin-login");
  }
  return session;
}
