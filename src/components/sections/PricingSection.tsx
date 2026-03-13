import { pricingPlans } from "@/lib/siteData";
import { Button } from "../ui/Button";

export function PricingSection() {
  return (
    <section id="pricing" className="relative py-20">
      <div className="absolute inset-x-0 top-0 -z-10 h-72 bg-gradient-to-b from-brand-500/10 via-transparent to-transparent" />
      <div className="mx-auto w-full max-w-6xl px-6">
        <div className="mb-12 text-center">
          <h2 className="text-3xl font-semibold text-white sm:text-4xl">Үнийн төлөвлөгөө</h2>
          <p className="mt-4 mx-auto max-w-2xl text-white/70">
            Таны бизнесийн хэрэгцээнд тохируулан 3 төрлийн багц санал болгож байна.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          {pricingPlans.map((plan) => (
            <div
              key={plan.name}
              className={`glass flex flex-col gap-6 overflow-hidden rounded-3xl border border-white/15 p-8 shadow-soft transition hover:-translate-y-1 hover:shadow-glow ${
                plan.highlight ? "border-brand-400/60" : ""
              }`}
            >
              <div>
                <h3 className="text-2xl font-semibold text-white">{plan.name}</h3>
                <p className="mt-2 text-sm text-white/70">{plan.price}</p>
              </div>
              <ul className="space-y-2 text-sm text-white/75">
                {plan.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-3">
                    <span className="mt-1 h-2 w-2 rounded-full bg-brand-400" />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
              <div className="mt-auto">
                <Button href="#contact" variant={plan.highlight ? "primary" : "secondary"}>
                  Шаардлагаа илгээх
                </Button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
