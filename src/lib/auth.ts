import { supabase } from "@/lib/supabaseClient";

export async function getCurrentUser() {
  const { data, error } = await supabase.auth.getUser();
  if (error) {
    console.warn("Failed to get current user", error);
    return null;
  }
  return data.user;
}

export async function isAdmin(userId: string) {
  const { data, error } = await supabase
    .from("admin_users")
    .select("user_id")
    .eq("user_id", userId)
    .limit(1)
    .single();

  if (error) {
    console.warn("Failed to query admin_users", error);
    return false;
  }

  return Boolean(data?.user_id);
}

export async function signOut() {
  await supabase.auth.signOut();
}
