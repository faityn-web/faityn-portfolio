import { createClient } from "@supabase/supabase-js";

const supabaseUrl =
  process.env.NEXT_PUBLIC_SUPABASE_URL ?? "http://localhost:54321"; // fallback for local development
const supabaseAnonKey =
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY ?? "anon-key-placeholder";

if (
  !process.env.NEXT_PUBLIC_SUPABASE_URL ||
  !process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY
) {
  console.warn(
    "Supabase URL or ANON key is missing. Set NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_ANON_KEY in your environment.",
  );
}

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

export async function sendContactMessage(data: {
  name: string;
  email: string;
  message: string;
  phone?: string;
}) {
  const { error } = await supabase.from("contact_messages").insert({
    name: data.name,
    email: data.email,
    message: data.message,
    phone: data.phone,
    created_at: new Date().toISOString(),
  });

  return { error };
}
export const signOut = async () => {
  await supabase.auth.signOut();
};
