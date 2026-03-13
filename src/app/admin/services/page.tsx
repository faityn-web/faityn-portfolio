"use client";

import { AdminLayout } from "@/components/admin/AdminLayout";

export default function AdminServicesPage() {
  return (
    <AdminLayout>
      <div className="space-y-6">
        <div className="flex flex-col gap-2 md:flex-row md:items-center md:justify-between">
          <div>
            <h1 className="text-2xl font-semibold">Үйлчилгээ</h1>
            <p className="text-sm text-white/70">
              Үйлчилгээний ангилал болон тайлбарыг засах, шинэ үйлчилгээ нэмэх хэсэг.
            </p>
          </div>
        </div>
        <div className="glass rounded-2xl border border-white/10 bg-black/30 p-8 text-white/80">
          <p>Supabase өгөгдлийн сан ашиглан үйлчилгээний жагсаалтыг удирдах UI-тай болгох боломжтой.</p>
        </div>
      </div>
    </AdminLayout>
  );
}
