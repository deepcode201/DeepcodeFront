"use client";

import { ArrowRight } from "lucide-react";
import { motion } from "framer-motion";
import { STATS } from "@/lib/data";

export default function Hero() {
  return (
    <section id="top" className="relative overflow-hidden pt-32 pb-20 sm:pt-40 sm:pb-28">
      {/* atmosphere */}
      <div className="glow-hero pointer-events-none absolute inset-0" />
      <div className="grid-faint pointer-events-none absolute inset-0 h-[640px]" />

      <div className="container-page relative">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="max-w-3xl"
        >
          <span className="eyebrow">
            <span className="eyebrow-dot" />
            Next-Generation Software Development
          </span>

          <h1 className="mt-7 font-display text-[44px] font-bold leading-[1.05] tracking-tight text-white sm:text-6xl lg:text-7xl">
            We Build <span className="gradient-text">Digital Products</span> That Scale
          </h1>

          <p className="mt-6 max-w-xl text-base leading-relaxed text-muted sm:text-lg">
            Deep Code is a full-stack development studio specializing in
            high-performance web applications, mobile platforms, and cloud
            infrastructure — engineered for businesses that demand precision and
            scale.
          </p>

          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <a href="#contact" className="btn-primary group">
              Start Your Project
              <ArrowRight
                size={16}
                className="transition-transform group-hover:translate-x-0.5"
              />
            </a>
            <a href="#projects" className="btn-ghost">
              View Our Work
            </a>
          </div>
        </motion.div>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
          className="mt-16 grid grid-cols-2 gap-x-8 gap-y-10 border-t border-white/[0.07] pt-10 sm:mt-20 sm:grid-cols-4"
        >
          {STATS.map((stat) => (
            <div key={stat.label}>
              <div className="font-display text-3xl font-bold text-white sm:text-4xl">
                {stat.value}
              </div>
              <div className="mt-1.5 text-sm text-muted-dim">{stat.label}</div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
