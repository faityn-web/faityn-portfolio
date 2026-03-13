"use client";

import { AdminLayout } from "@/components/admin/AdminLayout";

export default function AdminReadyWebsitesPage() {
  return (
    <AdminLayout>
      <div className="space-y-6">
        <div className="flex flex-col gap-2 md:flex-row md:items-center md:justify-between">
          <div>
            <h1 className="text-2xl font-semibold">Бэлэн вэбсайт</h1>
            <p className="text-sm text-white/70">
              Бэлэн вэбсайт загваруудыг удирдаж, үнэ болон дэлгэрэнгүй мэдээллийг засах хэсэг.
            </p>
          </div>
        </div>
        <div className="glass rounded-2xl border border-white/10 bg-black/30 p-8 text-white/80">
          <p>Интерфэйс нэмэхийн тулд Supabase өгөгдөл ашиглан CRUD үйлдлүүдийг үүсгэнэ.</p>
        </div>
      </div>
    </AdminLayout>
  );
}
