"use client";

import { AdminLayout } from "@/components/admin/AdminLayout";

export default function AdminPricingPage() {
  return (
    <AdminLayout>
      <div className="space-y-6">
        <div className="flex flex-col gap-2 md:flex-row md:items-center md:justify-between">
          <div>
            <h1 className="text-2xl font-semibold">Үнийн төлөвлөгөө</h1>
            <p className="text-sm text-white/70">
              Үнийн багцуудыг засах, шинэ төлөвлөгөө нэмэх боломжтой.
            </p>
          </div>
        </div>
        <div className="glass rounded-2xl border border-white/10 bg-black/30 p-8 text-white/80">
          <p>Supabase өгөгдлийн санг ашиглан төлөвлөгөөг удирдах UI хэрэгтэй байна.</p>
        </div>
      </div>
    </AdminLayout>
  );
}
