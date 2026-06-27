import Image from "next/image";
import { Github, Twitter, Linkedin } from "lucide-react";
import { FOOTER_LINKS } from "@/lib/data";

export default function Footer() {
  return (
    <footer className="border-t border-white/[0.07] py-14">
      <div className="container-page">
        <div className="grid gap-10 md:grid-cols-[1.5fr_1fr_1fr]">
          {/* brand */}
          <div className="max-w-sm">
            <Image
              src="/logo.png"
              alt="Deep Code"
              width={138}
              height={40}
              className="h-8 w-auto"
            />
            <p className="mt-5 text-sm leading-relaxed text-muted">
              A full-stack development studio building digital products that
              scale. Precision engineering for ambitious teams.
            </p>
            <div className="mt-6 flex gap-3">
              {[
                { icon: Github, label: "GitHub" },
                { icon: Twitter, label: "Twitter" },
                { icon: Linkedin, label: "LinkedIn" },
              ].map(({ icon: Icon, label }) => (
                <a
                  key={label}
                  href="#"
                  aria-label={label}
                  className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 text-muted transition-colors hover:border-white/25 hover:text-white"
                >
                  <Icon size={16} />
                </a>
              ))}
            </div>
          </div>

          {/* services */}
          <div>
            <h4 className="text-[11px] font-medium uppercase tracking-[0.18em] text-muted-dim">
              Services
            </h4>
            <ul className="mt-4 space-y-3">
              {FOOTER_LINKS.services.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="text-sm text-muted transition-colors hover:text-white"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* legal */}
          <div>
            <h4 className="text-[11px] font-medium uppercase tracking-[0.18em] text-muted-dim">
              Legal
            </h4>
            <ul className="mt-4 space-y-3">
              {FOOTER_LINKS.legal.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="text-sm text-muted transition-colors hover:text-white"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-12 border-t border-white/[0.07] pt-6">
          <p className="text-xs text-muted-dim">
            © {new Date().getFullYear()} Deep Code. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
