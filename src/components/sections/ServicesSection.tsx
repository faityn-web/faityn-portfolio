import { Globe, Rocket, Building, Settings, ShoppingCart, Code } from "lucide-react";
import { services } from "@/lib/siteData";

const iconMap: Record<string, typeof Globe> = {
  Globe,
  Rocket,
  Building,
  Settings,
  ShoppingCart,
  Code,
};

export function ServicesSection() {
  return (
    <section id="services" className="relative py-20">
      <div className="absolute inset-x-0 top-0 -z-10 h-72 bg-gradient-to-b from-brand-500/10 via-transparent to-transparent" />
      <div className="mx-auto w-full max-w-6xl px-6">
        <div className="mb-12 text-center">
          <h2 className="text-3xl font-semibold text-white sm:text-4xl">Үйлчилгээ</h2>
          <p className="mt-4 mx-auto max-w-2xl text-white/70">
            Би дараах төрлийн вэбсайтуудыг хурдан хугацаанд хийж байна.
          </p>
        </div>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service) => {
            const Icon = iconMap[service.icon] || Globe;
            return (
              <div
                key={service.name}
                className="glass group relative overflow-hidden rounded-3xl border border-white/15 p-8 shadow-soft transition hover:-translate-y-1 hover:border-white/20 hover:shadow-glow"
              >
                <div className="mb-5 inline-flex h-12 w-12 items-center justify-center rounded-full bg-white/10 text-white/90">
                  <Icon className="h-6 w-6" />
                </div>
                <h3 className="text-lg font-semibold text-white">{service.name}</h3>
                <p className="mt-3 text-sm text-white/70">{service.description}</p>
                <span className="mt-6 inline-flex items-center gap-2 text-sm font-medium text-brand-200 opacity-0 transition group-hover:opacity-100">
                  Илүү дэлгэрэнгүй <span aria-hidden>→</span>
                </span>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
