"use client";

import Link from "next/link";
import { AdminLayout } from "@/components/admin/AdminLayout";

export default function AdminDashboardPage() {
  return (
    <AdminLayout>
      <div className="space-y-6">
        <div className="flex flex-col gap-2 md:flex-row md:items-center md:justify-between">
          <div>
            <h1 className="text-2xl font-semibold">Админ самбар</h1>
            <p className="text-sm text-white/70">
              Вэбсайтыг удирдах хэсэгт тавтай морил.
            </p>
          </div>
        </div>

        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          <Link
            href="/admin/portfolio"
            className="glass flex flex-col gap-4 rounded-2xl border border-white/10 bg-black/30 p-6 transition hover:-translate-y-1 hover:border-white/20"
          >
            <h2 className="text-lg font-semibold text-white">Портфолио</h2>
            <p className="text-sm text-white/70">Төсөл нэмэх, засах, устгах.</p>
          </Link>

          <Link
            href="/admin/ready-websites"
            className="glass flex flex-col gap-4 rounded-2xl border border-white/10 bg-black/30 p-6 transition hover:-translate-y-1 hover:border-white/20"
          >
            <h2 className="text-lg font-semibold text-white">Бэлэн вэбсайт</h2>
            <p className="text-sm text-white/70">Загваруудыг удирдах, үнэ тохируулах.</p>
          </Link>

          <Link
            href="/admin/services"
            className="glass flex flex-col gap-4 rounded-2xl border border-white/10 bg-black/30 p-6 transition hover:-translate-y-1 hover:border-white/20"
          >
            <h2 className="text-lg font-semibold text-white">Үйлчилгээ</h2>
            <p className="text-sm text-white/70">Үйлчилгээний жагсаалт удирдах.</p>
          </Link>

          <Link
            href="/admin/pricing"
            className="glass flex flex-col gap-4 rounded-2xl border border-white/10 bg-black/30 p-6 transition hover:-translate-y-1 hover:border-white/20"
          >
            <h2 className="text-lg font-semibold text-white">Үнийн төлөвлөгөө</h2>
            <p className="text-sm text-white/70">Төлөвлөгөөг нэмэх, засах, устгах.</p>
          </Link>

          <Link
            href="/admin/content"
            className="glass flex flex-col gap-4 rounded-2xl border border-white/10 bg-black/30 p-6 transition hover:-translate-y-1 hover:border-white/20"
          >
            <h2 className="text-lg font-semibold text-white">Сайт контент</h2>
            <p className="text-sm text-white/70">Эх нүүрний текст, холбоо барих мэдээлэл засах.</p>
          </Link>
        </div>
      </div>
    </AdminLayout>
  );
}
