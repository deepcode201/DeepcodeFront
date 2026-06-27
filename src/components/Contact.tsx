"use client";

import { useState, type FormEvent } from "react";
import { MapPin, Phone, Mail, Send, CheckCircle2, Check } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { CONTACT_INFO } from "@/lib/data";

const BUDGETS = [
  "Select budget",
  "$10k – $25k",
  "$25k – $50k",
  "$50k – $100k",
  "$100k+",
];

const INFO_ITEMS = [
  { icon: MapPin, label: "Location", value: CONTACT_INFO.location, accent: "text-emerald-400" },
  { icon: Phone, label: "Phone", value: CONTACT_INFO.phone, accent: "text-brand-sky" },
  { icon: Mail, label: "Email", value: CONTACT_INFO.email, accent: "text-brand-purple" },
];

export default function Contact() {
  const [name, setName] = useState("");
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setSent(true);
  };

  return (
    <section id="contact" className="border-t border-white/[0.07] py-20 sm:py-28">
      <div className="container-page">
        {/* header */}
        <div className="mx-auto max-w-2xl text-center">
          <span className="eyebrow">
            <span className="eyebrow-dot" />
            Contact
          </span>
          <h2 className="mt-5 font-display text-3xl font-bold leading-tight tracking-tight text-white sm:text-5xl">
            Let&apos;s Build Something <span className="gradient-text">Remarkable</span>
          </h2>
          <p className="mx-auto mt-4 max-w-md text-sm leading-relaxed text-muted">
            Tell us about your project. We&apos;ll get back to you within 24 hours
            with a thoughtful response — not a template.
          </p>
        </div>

        <div className="mt-14 grid gap-6 lg:grid-cols-[0.85fr_1.15fr]">
          {/* Left: info */}
          <div className="flex flex-col gap-3">
            {INFO_ITEMS.map((item) => {
              const Icon = item.icon;
              return (
                <div key={item.label} className="card flex items-center gap-4 p-5">
                  <div className={`flex h-10 w-10 items-center justify-center rounded-xl bg-white/[0.04] ${item.accent}`}>
                    <Icon size={18} />
                  </div>
                  <div>
                    <p className="text-[11px] font-medium uppercase tracking-wider text-muted-dim">
                      {item.label}
                    </p>
                    <p className="mt-0.5 text-sm font-medium text-white">
                      {item.value}
                    </p>
                  </div>
                </div>
              );
            })}

            <div className="card flex items-center gap-4 border-emerald-500/20 bg-emerald-500/[0.05] p-5">
              <span className="relative flex h-2.5 w-2.5">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-emerald-400" />
              </span>
              <div>
                <p className="text-sm font-medium text-white">
                  Currently accepting projects
                </p>
                <p className="mt-0.5 text-xs text-muted">
                  Now booking Q1 2025. Limited spots remaining.
                </p>
              </div>
            </div>
          </div>

          {/* Right: form */}
          <form onSubmit={handleSubmit} className="card p-6 sm:p-8">
            <div className="grid gap-5 sm:grid-cols-2">
              <div>
                <label htmlFor="name" className="field-label">
                  Full Name
                </label>
                <input
                  id="name"
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Your name"
                  className="field"
                />
              </div>
              <div>
                <label htmlFor="email" className="field-label">
                  Email
                </label>
                <input
                  id="email"
                  type="email"
                  required
                  placeholder="you@company.com"
                  className="field"
                />
              </div>
              <div>
                <label htmlFor="company" className="field-label">
                  Company
                </label>
                <input
                  id="company"
                  type="text"
                  placeholder="Company / organization"
                  className="field"
                />
              </div>
              <div>
                <label htmlFor="budget" className="field-label">
                  Budget
                </label>
                <select id="budget" className="field text-muted-dim focus:text-white">
                  {BUDGETS.map((b) => (
                    <option key={b} className="bg-ink-100 text-white">
                      {b}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="mt-5">
              <label htmlFor="project" className="field-label">
                Tell us about your project
              </label>
              <textarea
                id="project"
                rows={5}
                required
                placeholder="We're building a platform that..."
                className="field resize-none"
              />
            </div>

            <button type="submit" className="btn-primary mt-6 w-full">
              <Send size={16} />
              Send Message
            </button>
          </form>
        </div>
      </div>

      {/* Success modal */}
      <AnimatePresence>
        {sent && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[60] flex items-center justify-center bg-black/70 p-5 backdrop-blur-sm"
            onClick={() => setSent(false)}
          >
            <motion.div
              initial={{ scale: 0.94, opacity: 0, y: 12 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.96, opacity: 0 }}
              transition={{ type: "spring", damping: 22, stiffness: 280 }}
              onClick={(e) => e.stopPropagation()}
              className="card w-full max-w-md bg-ink-100 p-8 text-center shadow-2xl"
            >
              <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-emerald-500/15 text-emerald-400">
                <CheckCircle2 size={30} />
              </div>
              <h3 className="mt-5 font-display text-2xl font-bold text-white">
                Message Sent{name ? `, ${name.split(" ")[0]}` : ""}!
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-muted">
                Thanks for reaching out. Our team will review your project details
                and get back to you within 24 hours.
              </p>

              <ul className="mt-6 space-y-3 text-left">
                {[
                  "We'll review your project scope and requirements",
                  "A senior engineer will prepare a tailored response",
                  "We'll schedule a discovery call at your convenience",
                ].map((line) => (
                  <li key={line} className="flex items-start gap-3 text-sm text-muted">
                    <Check size={16} className="mt-0.5 shrink-0 text-brand-sky" />
                    {line}
                  </li>
                ))}
              </ul>

              <button
                onClick={() => setSent(false)}
                className="btn-primary mt-7 w-full"
              >
                Got It, Thanks!
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
