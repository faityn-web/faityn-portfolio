import Image from "next/image";
import { developer } from "@/lib/siteData";

export function AboutSection() {
  return (
    <section id="about" className="relative py-20">
      <div className="absolute inset-x-0 top-0 -z-10 h-72 bg-gradient-to-b from-cyan-400/10 via-transparent to-transparent" />
      <div className="mx-auto w-full max-w-6xl px-6">
        <div className="grid gap-10 lg:grid-cols-2 lg:items-center">
          <div>
            <h2 className="text-3xl font-semibold text-white sm:text-4xl">Тухай</h2>
            <p className="mt-5 text-lg text-white/75">{developer.summary}</p>
            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              {developer.skills.map((skill) => (
                <div
                  key={skill}
                  className="glass flex items-center justify-between rounded-2xl border border-white/10 px-5 py-4"
                >
                  <span className="text-sm font-medium text-white">{skill}</span>
                  <span className="rounded-full bg-white/10 px-3 py-1 text-xs text-white/80">
                    ✔
                  </span>
                </div>
              ))}
            </div>
          </div>

          <div className="relative mx-auto flex w-full max-w-sm justify-center">
            <div className="absolute -inset-4 -z-10 rounded-3xl bg-gradient-to-br from-brand-500/40 via-cyan-400/15 to-purple-500/20 blur-3xl" />
            <div className="glass relative overflow-hidden rounded-3xl border border-white/10 p-8 text-center">
              <div className="mx-auto h-32 w-32 overflow-hidden rounded-2xl">
                <Image
                  src={developer.avatar}
                  alt={developer.name}
                  width={128}
                  height={128}
                  className="h-full w-full object-cover"
                />
              </div>
              <h3 className="mt-6 text-xl font-semibold text-white">{developer.name}</h3>
              <p className="mt-2 text-sm text-white/70">
                Хурдан, цэвэр, цаашид өргөжүүлэхэд амар вебсайтууд.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
