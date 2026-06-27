import { SERVICES } from "@/lib/data";
import Reveal from "./Reveal";

export default function Services() {
  return (
    <section id="services" className="border-t border-white/[0.07] py-20 sm:py-28">
      <div className="container-page">
        {/* Section header */}
        <div className="grid gap-6 lg:grid-cols-2 lg:items-end">
          <Reveal>
            <span className="eyebrow">
              <span className="eyebrow-dot" />
              What We Do
            </span>
            <h2 className="mt-5 font-display text-3xl font-bold leading-tight tracking-tight text-white sm:text-[40px]">
              Crafted Services,
              <br />
              <span className="text-muted-dim">Delivered with Precision</span>
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="text-sm leading-relaxed text-muted lg:text-right">
              We offer a focused suite of development services — each backed by
              deep technical expertise and a commitment to delivering outcomes,
              not just code.
            </p>
          </Reveal>
        </div>

        {/* Cards */}
        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {SERVICES.map((service, i) => {
            const Icon = service.icon;
            return (
              <Reveal key={service.title} delay={i * 0.08}>
                <article className="card group h-full p-6 transition-colors duration-300 hover:border-white/[0.15] hover:bg-white/[0.04]">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-brand-gradient text-white shadow-[0_8px_24px_-8px_rgba(99,102,241,0.7)]">
                    <Icon size={20} strokeWidth={2} />
                  </div>
                  <h3 className="mt-5 font-display text-lg font-semibold text-white">
                    {service.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-muted">
                    {service.description}
                  </p>
                  <div className="mt-5 flex flex-wrap gap-2">
                    {service.tags.map((tag) => (
                      <span key={tag} className="chip">
                        {tag}
                      </span>
                    ))}
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
