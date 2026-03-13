"use client";

import { AdminLayout } from "@/components/admin/AdminLayout";

export default function AdminPortfolioPage() {
  return (
    <AdminLayout>
      <div className="space-y-6">
        <div className="flex flex-col gap-2 md:flex-row md:items-center md:justify-between">
          <div>
            <h1 className="text-2xl font-semibold">Портфолио</h1>
            <p className="text-sm text-white/70">
              Портфолио төслүүдийг удирдах хэсэг. Эндээс шинэ төсөл нэмэх, засах, устгах боломжтой.
            </p>
          </div>
        </div>
        <div className="glass rounded-2xl border border-white/10 bg-black/30 p-8 text-white/80">
          <p>Та энд CRUD үйлдлийг нэмэх боломжтой. Supabase өгөгдлийн сантай холбож, төсөл удирдах интерфэйс хийх хэрэгтэй.</p>
        </div>
      </div>
    </AdminLayout>
  );
}
