import { workProcess } from "@/lib/siteData";

export function ProcessSection() {
  return (
    <section id="process" className="relative py-20">
      <div className="absolute inset-x-0 top-0 -z-10 h-72 bg-gradient-to-b from-purple-500/10 via-transparent to-transparent" />
      <div className="mx-auto w-full max-w-6xl px-6">
        <div className="mb-12 text-center">
          <h2 className="text-3xl font-semibold text-white sm:text-4xl">Ажлын явц</h2>
          <p className="mt-4 mx-auto max-w-2xl text-white/70">
            Вэбсайт бүтээх үйл явц энгийн, ойлгомжтой бөгөөд 2 хоногт бэлэн болно.
          </p>
        </div>
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {workProcess.map((step, index) => (
            <div
              key={step}
              className="glass flex flex-col gap-4 rounded-3xl border border-white/15 p-8 text-center shadow-soft"
            >
              <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-white/10 text-xl font-semibold text-white">
                {index + 1}
              </div>
              <h3 className="text-lg font-semibold text-white">{step}</h3>
              <p className="text-sm text-white/70">
                {index === 0 && "Чат, мессеж, эсвэл формыг ашиглан хүсэлтээ илгээнэ үү."}
                {index === 1 && "Таарсан дизайн, өнгө, мэдрэмжийг хамт тодорхойлно."}
                {index === 2 && "Функц бүрийг хурдан хугацаанд хөгжүүлж туршина."}
                {index === 3 && "Сайтыг хүлээлгэн өгч, шаардлагатай бол дэмжлэг үзүүлнэ."}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
