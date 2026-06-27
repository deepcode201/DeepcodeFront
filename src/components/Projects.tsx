import Image from "next/image";
import { PROJECTS } from "@/lib/data";
import Reveal from "./Reveal";

export default function Projects() {
  return (
    <section id="projects" className="border-t border-white/[0.07] py-20 sm:py-28">
      <div className="container-page">
        {/* Section header */}
        <div className="grid gap-6 lg:grid-cols-2 lg:items-end">
          <Reveal>
            <span className="eyebrow">
              <span className="eyebrow-dot" />
              Our Work
            </span>
            <h2 className="mt-5 font-display text-3xl font-bold leading-tight tracking-tight text-white sm:text-[40px]">
              Projects That
              <br />
              <span className="text-muted-dim">Define Our Craft</span>
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="text-sm leading-relaxed text-muted lg:text-right">
              A curated selection of recent engagements where we solved complex
              problems and shipped exceptional products.
            </p>
          </Reveal>
        </div>

        {/* Cards */}
        <div className="mt-12 grid gap-5 md:grid-cols-2">
          {PROJECTS.map((project, i) => (
            <Reveal key={project.title} delay={(i % 2) * 0.1}>
              <article className="card group h-full overflow-hidden transition-colors duration-300 hover:border-white/[0.15]">
                <div className="relative aspect-[16/10] overflow-hidden">
                  <Image
                    src={project.image}
                    alt={project.title}
                    fill
                    sizes="(max-width: 768px) 100vw, 50vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-ink/80 via-transparent to-transparent" />
                  <span className="absolute left-4 top-4 rounded-full border border-white/[0.15] bg-ink/70 px-3 py-1 text-[11px] font-medium text-white/80 backdrop-blur">
                    {project.category}
                  </span>
                </div>

                <div className="p-6">
                  <h3 className="font-display text-lg font-semibold text-white">
                    {project.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-muted">
                    {project.description}
                  </p>
                  <div className="mt-5 flex flex-wrap gap-2">
                    {project.metrics.map((metric) => (
                      <span
                        key={metric}
                        className="rounded-md border border-brand-sky/20 bg-brand-sky/[0.08] px-2.5 py-1 text-[12px] font-medium text-brand-sky"
                      >
                        {metric}
                      </span>
                    ))}
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
