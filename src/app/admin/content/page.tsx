"use client";

import { AdminLayout } from "@/components/admin/AdminLayout";

export default function AdminContentPage() {
  return (
    <AdminLayout>
      <div className="space-y-6">
        <div className="flex flex-col gap-2 md:flex-row md:items-center md:justify-between">
          <div>
            <h1 className="text-2xl font-semibold">Сайт контент</h1>
            <p className="text-sm text-white/70">
              Эх нүүр болон холбоо барих мэдээллийг засаж, шинэчилнэ.
            </p>
          </div>
        </div>
        <div className="glass rounded-2xl border border-white/10 bg-black/30 p-8 text-white/80">
          <p>Текст, холбоо барих мэдээлэл болон бусад хувилж болох элементүүдийг Supabase дээрээс удирдах хэрэгтэй.</p>
        </div>
      </div>
    </AdminLayout>
  );
}
