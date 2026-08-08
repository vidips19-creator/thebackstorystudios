import { Instagram, Mail, Phone } from "lucide-react";
import { Logotype } from "./nav";
import { AccentRule, Reveal } from "./motion-primitives";
import { NAV_LINKS } from "@/lib/site-data";

export function SiteFooter() {
  return (
    <footer id="contact" className="bg-cream pt-24 sm:pt-32">
      <div className="mx-auto max-w-[1400px] px-5 sm:px-8">
        <AccentRule color="magenta" />
        <Reveal as="h2" delay={60} className="mt-6 font-story text-[clamp(2rem,4.6vw,3.6rem)] text-ink">
          Contact us at:
        </Reveal>

        <div className="mt-12 grid gap-10 sm:grid-cols-3">
          <Reveal className="space-y-2">
            <p className="text-[0.6rem] font-semibold uppercase tracking-[0.3em] text-ink/45">Email</p>
            <a
              href="mailto:hello.thebackstory@gmail.com"
              className="flex items-center gap-2 font-display text-lg font-bold text-ink transition-colors hover:text-accent-magenta"
            >
              <Mail size={17} strokeWidth={1.4} /> hello.thebackstory@gmail.com
            </a>
          </Reveal>
          <Reveal delay={80} className="space-y-2">
            <p className="text-[0.6rem] font-semibold uppercase tracking-[0.3em] text-ink/45">Instagram</p>
            <a
              href="https://instagram.com/thebackstorystudios"
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-2 font-display text-lg font-bold text-ink transition-colors hover:text-accent-magenta"
            >
              <Instagram size={17} strokeWidth={1.4} /> @thebackstorystudios
            </a>
          </Reveal>
          <Reveal delay={160} className="space-y-2">
            <p className="text-[0.6rem] font-semibold uppercase tracking-[0.3em] text-ink/45">Phone</p>
            <p className="flex items-center gap-2 font-display text-lg font-bold text-ink">
              <Phone size={17} strokeWidth={1.4} /> 93294 31607, 8770229175
            </p>
          </Reveal>
        </div>

        <div className="mt-20 flex flex-col gap-8 border-t border-ink/10 py-10 lg:flex-row lg:items-center lg:justify-between">
          <Logotype />
          <nav className="flex flex-wrap gap-x-6 gap-y-2">
            {NAV_LINKS.map((l) => (
              <a
                key={l.href}
                href={l.href}
                className="text-[0.65rem] font-semibold uppercase tracking-[0.2em] text-ink/85 transition-colors hover:text-ink"
              >
                {l.label}
              </a>
            ))}
          </nav>
          <div className="flex items-center gap-3">
            <a
              href="https://instagram.com/thebackstorystudios"
              target="_blank"
              rel="noreferrer"
              aria-label="Instagram"
              className="grid h-10 w-10 place-items-center rounded-full border border-ink/20 text-ink transition-colors hover:border-ink hover:bg-ink hover:text-cream"
            >
              <Instagram size={16} strokeWidth={1.4} />
            </a>
            <a
              href="mailto:hello.thebackstory@gmail.com"
              aria-label="Email"
              className="grid h-10 w-10 place-items-center rounded-full border border-ink/20 text-ink transition-colors hover:border-ink hover:bg-ink hover:text-cream"
            >
              <Mail size={16} strokeWidth={1.4} />
            </a>
          </div>
        </div>
        <p className="pb-10 text-[0.62rem] uppercase tracking-[0.22em] text-ink/45">
          © The Backstory Studios — Every brand has a backstory.
        </p>
      </div>
    </footer>
  );
}