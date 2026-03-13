import Image from "next/image";
import { readyWebsites } from "@/lib/siteData";
import { Button } from "../ui/Button";

export function ReadyWebsitesSection() {
  return (
    <section id="ready-websites" className="relative py-20">
      <div className="absolute inset-x-0 top-0 -z-10 h-72 bg-gradient-to-b from-purple-500/10 via-transparent to-transparent" />
      <div className="mx-auto w-full max-w-6xl px-6">
        <div className="mb-12 text-center">
          <h2 className="text-3xl font-semibold text-white sm:text-4xl">Бэлэн вэбсайт зарна</h2>
          <p className="mt-4 mx-auto max-w-2xl text-white/70">
            Та ашиглахад бэлэн нийтлэлд суурилсан загваруудаас сонгож болно.
          </p>
        </div>
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {readyWebsites.map((item) => (
            <div
              key={item.name}
              className="glass flex flex-col overflow-hidden rounded-3xl border border-white/15 shadow-soft"
            >
              <div className="relative h-44 w-full overflow-hidden">
                <Image
                  src={item.image}
                  alt={item.name}
                  fill
                  className="object-cover"
                  sizes="(max-width: 768px) 100vw, 33vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
              </div>
              <div className="flex flex-1 flex-col p-6">
                <h3 className="text-lg font-semibold text-white">{item.name}</h3>
                <p className="mt-2 text-sm text-white/70">{item.description}</p>
                <div className="mt-4 flex items-center justify-between">
                  <span className="rounded-full bg-white/10 px-3 py-1 text-sm font-semibold text-white/80">
                    {item.price}
                  </span>
                  <div className="flex items-center gap-2">
                    <Button href={item.demo} variant="ghost">
                      Demo
                    </Button>
                    <Button href={item.order} variant="primary">
                      Захиалах
                    </Button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
