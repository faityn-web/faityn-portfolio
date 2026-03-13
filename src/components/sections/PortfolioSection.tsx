import Image from "next/image";
import { portfolioProjects } from "@/lib/siteData";
import { Button } from "../ui/Button";

export function PortfolioSection() {
  return (
    <section id="portfolio" className="relative py-20">
      <div className="absolute inset-x-0 top-0 -z-10 h-72 bg-gradient-to-b from-cyan-400/10 via-transparent to-transparent" />
      <div className="mx-auto w-full max-w-6xl px-6">
        <div className="mb-12 text-center">
          <h2 className="text-3xl font-semibold text-white sm:text-4xl">Миний ажлууд</h2>
          <p className="mt-4 mx-auto max-w-2xl text-white/70">
            Сүүлийн үед хийсэн төслүүдийн заримыг эндээс үзнэ үү.
          </p>
        </div>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {portfolioProjects.map((project) => (
            <div
              key={project.name}
              className="glass flex flex-col overflow-hidden rounded-3xl border border-white/15 shadow-soft"
            >
              <div className="relative h-44 w-full overflow-hidden">
                <Image
                  src={project.image}
                  alt={project.name}
                  fill
                  className="object-cover"
                  sizes="(max-width: 768px) 100vw, 33vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
              </div>
              <div className="flex flex-1 flex-col p-6">
                <h3 className="text-lg font-semibold text-white">{project.name}</h3>
                <p className="mt-2 text-sm text-white/70">{project.description}</p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {project.tech.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-full bg-white/10 px-3 py-1 text-xs text-white/80"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
                <div className="mt-6 flex items-end justify-between">
                  <Button href={project.href} variant="secondary">
                    Төслийг үзэх
                  </Button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
