import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { cn } from "@/lib/utils";
import { NAV_LINKS } from "@/lib/site-data";
import { MagneticButton } from "./motion-primitives";
import logo from "@/assets/backstory-logo.jpg.asset.json";

export function Logotype({ tone = "ink" }: { tone?: "ink" | "cream" }) {
  return (
    <a href="#top" className="flex items-center gap-3" aria-label="The Backstory Studios home">
      <img
        src={logo.url}
        alt="The Backstory Studios logo"
        width={56}
        height={56}
        className="h-11 w-11 rounded-full object-cover mix-blend-multiply"
      />
      <span
        className={cn(
          "flex flex-col leading-[0.9]",
          tone === "cream" ? "text-cream" : "text-ink",
        )}
      >
        <span className="text-[0.5rem] font-medium uppercase tracking-[0.4em] opacity-70">The</span>
        <span className="font-display text-base font-extrabold uppercase tracking-[-0.02em] sm:text-lg">
          Backstory
        </span>
        <span className="text-[0.55rem] font-medium uppercase tracking-[0.42em] opacity-70">Studios</span>
      </span>
    </a>
  );
}

export function SiteNav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)]",
        scrolled
          ? "border-b border-ink/10 bg-cream/85 py-2 backdrop-blur-xl"
          : "border-b border-transparent bg-transparent py-5",
      )}
    >
      <div className="mx-auto flex max-w-[1400px] items-center justify-between gap-6 px-5 sm:px-8">
        <Logotype />

        <nav className="hidden items-center gap-7 lg:flex">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="relative text-[0.68rem] font-semibold uppercase tracking-[0.18em] text-ink/85 transition-colors duration-300 after:absolute after:-bottom-1.5 after:left-0 after:h-px after:w-full after:origin-right after:scale-x-0 after:bg-accent-mustard after:transition-transform after:duration-500 hover:text-ink hover:after:origin-left hover:after:scale-x-100"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <MagneticButton href="#enquire" className="hidden px-6 py-3 sm:inline-flex">
            Enquire Now
          </MagneticButton>
          <button
            type="button"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((v) => !v)}
            className="grid h-11 w-11 shrink-0 place-items-center rounded-full border border-ink/20 text-ink lg:hidden"
          >
            {open ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </div>

      <div
        className={cn(
          "overflow-hidden bg-cream/95 backdrop-blur-xl transition-[max-height,opacity] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] lg:hidden",
          open ? "max-h-[26rem] opacity-100" : "max-h-0 opacity-0",
        )}
      >
        <nav className="flex flex-col gap-1 px-6 py-5">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setOpen(false)}
              className="border-b border-ink/10 py-3 font-display text-lg font-bold uppercase tracking-[-0.01em] text-ink"
            >
              {link.label}
            </a>
          ))}
          <a
            href="#enquire"
            onClick={() => setOpen(false)}
            className="mt-4 rounded-full bg-ink px-6 py-3 text-center text-[0.7rem] font-semibold uppercase tracking-[0.22em] text-cream"
          >
            Enquire Now
          </a>
        </nav>
      </div>
    </header>
  );
}