"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { signOut, supabase } from "@/lib/supabaseClient";

const navItems = [
  { label: "Dashboard", href: "/admin/dashboard" },
  { label: "Портфолио", href: "/admin/portfolio" },
  { label: "Бэлэн сайт", href: "/admin/ready-websites" },
  { label: "Үйлчилгээ", href: "/admin/services" },
  { label: "Үнийн төлөвлөгөө", href: "/admin/pricing" },
  { label: "Сайт контент", href: "/admin/content" },
];

export function AdminLayout({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const [loading, setLoading] = useState(true);
  const [user, setUser] = useState<any>(null);

  useEffect(() => {
    const getUser = async () => {
      const { data, error } = await supabase.auth.getUser();
      if (error) {
        router.replace("/admin");
        return;
      }
      if (!data.user) {
        router.replace("/admin");
        return;
      }
      setUser(data.user);
      setLoading(false);
    };

    getUser();
  }, [router]);

  const handleSignOut = async () => {
    await signOut();
    router.push("/admin");
  };

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-black text-white">
        <div className="rounded-2xl border border-white/10 bg-black/60 p-10 text-center shadow-soft">
          <p className="text-lg font-semibold">Систем рүү нэвтрэх...</p>
          <p className="mt-2 text-sm text-white/70">Та хүлээгээд байгаарай.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#05060a] text-white">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 px-6 py-8 lg:flex-row">
        <aside className="w-full max-w-sm rounded-3xl border border-white/10 bg-black/40 p-6 shadow-soft backdrop-blur-xl">
          <div className="mb-8">
            <p className="text-sm text-white/60">Админ панель</p>
            <p className="mt-2 text-lg font-semibold">{user.email}</p>
          </div>
          <nav className="space-y-2">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="block rounded-xl border border-white/10 px-4 py-3 text-sm font-medium text-white/80 transition hover:border-white/20 hover:bg-white/5"
              >
                {item.label}
              </Link>
            ))}
          </nav>
          <button
            onClick={handleSignOut}
            className="mt-8 w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm font-semibold text-white transition hover:bg-white/10"
          >
            Гарах
          </button>
        </aside>
        <section className="flex-1 rounded-3xl border border-white/10 bg-black/40 p-6 shadow-soft backdrop-blur-xl">
          {children}
        </section>
      </div>
    </div>
  );
}
