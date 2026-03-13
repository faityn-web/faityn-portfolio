"use client";

import { Button } from "../ui/Button";
import { heroContent } from "@/lib/siteData";

export function HeroSection() {
  return (
    <section
      id="home"
      className="relative overflow-hidden pt-24 pb-20 md:pt-32 md:pb-28"
    >
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_top,_rgba(83,121,255,0.55),transparent_47%)]" />
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_bottom,_rgba(21,255,250,0.18),transparent_55%)]" />
      <div className="absolute inset-0 -z-10 bg-grid opacity-25" />

      <div className="mx-auto flex w-full max-w-6xl flex-col gap-12 px-6 lg:flex-row lg:items-center lg:justify-between">
        <div className="max-w-xl">
          <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-2 text-sm text-white/80">
            <span className="h-2 w-2 rounded-full bg-brand-400/90 animate-pulse" />
            <span>2 хоногт вэбсайт</span>
          </div>
          <h1 className="text-4xl font-semibold leading-tight tracking-tight text-white sm:text-5xl">
            {heroContent.title}
          </h1>
          <p className="mt-6 max-w-md text-lg text-white/80">
            {heroContent.subtitle}
          </p>
          <div className="mt-10 flex flex-wrap gap-4">
            {heroContent.ctas.map((cta) => (
              <Button
                key={cta.label}
                href={cta.href}
                variant={cta.variant as "primary" | "secondary"}
              >
                {cta.label}
              </Button>
            ))}
          </div>
        </div>

        <div className="relative w-full max-w-xl">
          <div className="absolute -right-24 -top-24 h-72 w-72 rounded-full bg-brand-500/40 blur-3xl" />
          <div className="absolute -left-28 top-14 h-56 w-56 rounded-full bg-cyan-400/30 blur-3xl" />

          <div className="glass relative overflow-hidden rounded-3xl border border-white/15 p-8 shadow-soft">
            <div className="mb-6 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="h-3 w-3 rounded-full bg-red-400"></span>
                <span className="h-3 w-3 rounded-full bg-amber-400"></span>
                <span className="h-3 w-3 rounded-full bg-emerald-400"></span>
              </div>
              <span className="rounded-full bg-white/10 px-3 py-1 text-xs font-medium text-white/75">
                terminal
              </span>
            </div>
            <pre className="whitespace-pre-wrap rounded-xl bg-black/25 p-5 text-sm leading-relaxed text-white/90">
              <code className="block font-mono text-sm">
                {heroContent.code}
              </code>
            </pre>
          </div>
        </div>
      </div>
    </section>
  );
}
