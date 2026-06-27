import { DIFFERENTIATORS } from "@/lib/data";
import Reveal from "./Reveal";

function CodeWindow() {
  return (
    <div className="card overflow-hidden bg-ink-50/80 shadow-2xl">
      {/* title bar */}
      <div className="flex items-center gap-2 border-b border-white/[0.07] px-4 py-3">
        <span className="h-3 w-3 rounded-full bg-[#ff5f57]" />
        <span className="h-3 w-3 rounded-full bg-[#febc2e]" />
        <span className="h-3 w-3 rounded-full bg-[#28c840]" />
        <span className="ml-3 font-mono text-xs text-muted-dim">
          studio.config.ts
        </span>
      </div>

      {/* code */}
      <pre className="overflow-x-auto px-5 py-5 font-mono text-[13px] leading-relaxed">
        <code className="text-muted">
          <span className="text-brand-purple">const</span>{" "}
          <span className="text-white">studio</span> = {"{"}
          {"\n"}
          {"  "}
          <span className="text-brand-sky">frameworks</span>:{" "}
          <span className="text-emerald-400">
            [&quot;React&quot;, &quot;Next.js&quot;, &quot;TypeScript&quot;]
          </span>
          ,{"\n"}
          {"  "}
          <span className="text-brand-sky">backend</span>:{"    "}
          <span className="text-emerald-400">
            [&quot;Node.js&quot;, &quot;Go&quot;, &quot;Rust&quot;]
          </span>
          ,{"\n"}
          {"  "}
          <span className="text-brand-sky">cloud</span>:{"      "}
          <span className="text-emerald-400">
            [&quot;AWS&quot;, &quot;GCP&quot;, &quot;Kubernetes&quot;]
          </span>
          ,{"\n"}
          {"  "}
          <span className="text-brand-sky">philosophy</span>:{" "}
          <span className="text-amber-300">
            &quot;ship fast, never break trust&quot;
          </span>
          ,{"\n"}
          {"}"};
        </code>
      </pre>

      {/* core technologies */}
      <div className="border-t border-white/[0.07] px-5 py-4">
        <p className="mb-3 text-[10px] font-medium uppercase tracking-[0.2em] text-muted-dim">
          Core Technologies
        </p>
        <div className="flex flex-wrap gap-2">
          {[
            "React",
            "Next.js",
            "TypeScript",
            "Python",
            "PostgreSQL",
            "Node.js",
            "Docker",
            "AWS",
          ].map((tech) => (
            <span key={tech} className="chip">
              {tech}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}

export default function Engineering() {
  return (
    <section id="about" className="border-t border-white/[0.07] py-20 sm:py-28">
      <div className="container-page grid gap-12 lg:grid-cols-2 lg:items-center lg:gap-16">
        {/* Left: copy */}
        <Reveal>
          <span className="eyebrow">
            <span className="eyebrow-dot" />
            From Code to Cloud
          </span>
          <h2 className="mt-5 font-display text-3xl font-bold leading-tight tracking-tight text-white sm:text-[40px]">
            Engineering the Future,
            <br />
            <span className="text-muted-dim">One Commit at a Time</span>
          </h2>

          <p className="mt-6 text-sm leading-relaxed text-muted">
            Founded in 2016, Deep Code is a team of 20+ engineers, designers, and
            strategists who believe great software is the intersection of precise
            engineering and thoughtful design. We don&apos;t just write code — we
            architect systems.
          </p>
          <p className="mt-4 text-sm leading-relaxed text-muted">
            Our clients range from funded startups to Fortune 500 enterprises
            across fintech, healthcare, e-commerce, and SaaS. We embed deeply
            into product teams and ship software that earns trust over time.
          </p>

          <div className="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-2">
            {DIFFERENTIATORS.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="card flex items-start gap-3 p-4"
                >
                  <div className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-brand-sky/10 text-brand-sky">
                    <Icon size={16} />
                  </div>
                  <div>
                    <p className="text-sm font-medium text-white">{item.title}</p>
                    <p className="mt-0.5 text-xs text-muted-dim">
                      {item.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </Reveal>

        {/* Right: code window + floating badge */}
        <Reveal delay={0.15} className="relative">
          <CodeWindow />
          <div className="absolute -bottom-5 -right-3 rounded-2xl bg-brand-gradient px-5 py-3 text-white shadow-[0_12px_40px_-8px_rgba(99,102,241,0.8)] sm:-right-5">
            <div className="font-display text-2xl font-bold leading-none">120+</div>
            <div className="mt-1 text-[11px] font-medium opacity-90">
              Projects shipped
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
