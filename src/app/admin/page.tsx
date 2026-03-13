"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { supabase } from "@/lib/supabaseClient";
import { Button } from "@/components/ui/Button";

export default function AdminLoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "error" | "success">("idle");
  const [message, setMessage] = useState<string | null>(null);

  const handleLogin = async (event: React.FormEvent) => {
    event.preventDefault();
    setStatus("loading");
    setMessage(null);

    const { error } = await supabase.auth.signInWithPassword({
      email,
      password,
    });

    if (error) {
      setStatus("error");
      setMessage(error.message);
      return;
    }

    setStatus("success");
    router.push("/admin/dashboard");
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-[radial-gradient(circle_at_top,_rgba(83,121,255,0.35),transparent_55%),radial-gradient(circle_at_bottom,_rgba(21,255,250,0.14),transparent_55%),#05060a] text-white">
      <div className="w-full max-w-md rounded-3xl border border-white/10 bg-black/60 p-10 shadow-soft backdrop-blur-xl">
        <h1 className="text-2xl font-semibold">Админ нэвтрэх</h1>
        <p className="mt-2 text-sm text-white/70">
          Админ хэрэглэгчийн имэйл болон нууц үгээр нэвтрэнэ үү.
        </p>

        <form onSubmit={handleLogin} className="mt-8 space-y-4">
          <label className="block text-sm text-white/70">
            И-мэйл
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              className="mt-2 w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-white outline-none focus:border-brand-400 focus:ring-2 focus:ring-brand-400/30"
            />
          </label>
          <label className="block text-sm text-white/70">
            Нууц үг
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              className="mt-2 w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-white outline-none focus:border-brand-400 focus:ring-2 focus:ring-brand-400/30"
            />
          </label>
          {message && (
            <div className="rounded-xl bg-rose-500/20 px-4 py-3 text-sm text-rose-100">
              {message}
            </div>
          )}
          <Button type="submit" variant="primary" disabled={status === "loading"}>
            {status === "loading" ? "Хүлээх..." : "Нэвтрэх"}
          </Button>
        </form>

        <div className="mt-6 text-center text-sm text-white/60">
          <p>
            Анхны админ бүртгэхийн тулд Supabase консол руу очиж <strong>admin_users</strong> хүснэгтэнд
            хэрэглэгчийн id-г нэмнэ.
          </p>
        </div>
      </div>
    </div>
  );
}
