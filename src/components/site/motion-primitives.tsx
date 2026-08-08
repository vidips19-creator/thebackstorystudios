import {
  useEffect,
  useRef,
  useState,
  type ElementType,
  type ReactNode,
} from "react";
import { cn } from "@/lib/utils";

export function useSmoothScroll() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let raf = 0;
    let lenis: { raf: (t: number) => void; destroy: () => void } | null = null;
    let cancelled = false;

    import("lenis").then(({ default: Lenis }) => {
      if (cancelled) return;
      const instance = new Lenis({ duration: 1.15, smoothWheel: true });
      lenis = instance as unknown as typeof lenis;
      const loop = (time: number) => {
        instance.raf(time);
        raf = requestAnimationFrame(loop);
      };
      raf = requestAnimationFrame(loop);
    });

    return () => {
      cancelled = true;
      cancelAnimationFrame(raf);
      lenis?.destroy();
    };
  }, []);
}

export function useInView<T extends HTMLElement>(threshold = 0.18) {
  const ref = useRef<T | null>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setVisible(true);
            io.unobserve(entry.target);
          }
        });
      },
      { threshold, rootMargin: "0px 0px -8% 0px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [threshold]);

  return { ref, visible };
}

export function Reveal({
  children,
  className,
  delay = 0,
  as: Tag = "div",
  variant = "rise",
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
  as?: ElementType;
  variant?: "rise" | "clip";
}) {
  const { ref, visible } = useInView<HTMLDivElement>();

  // clip-path on the observed node would hide it from IntersectionObserver,
  // so the clip variant animates an inner wrapper instead.
  if (variant === "clip") {
    return (
      <Tag ref={ref} className={className}>
        <div
          data-visible={visible}
          style={{ transitionDelay: `${delay}ms` }}
          className="clip-reveal"
        >
          {children}
        </div>
      </Tag>
    );
  }

  return (
    <Tag
      ref={ref}
      data-visible={visible}
      style={{ transitionDelay: `${delay}ms` }}
      className={cn("reveal", className)}
    >
      {children}
    </Tag>
  );
}

export function AccentRule({ color = "teal" }: { color?: AccentName }) {
  const { ref, visible } = useInView<HTMLSpanElement>();
  return (
    <span
      ref={ref}
      className={cn(
        "block h-[3px] origin-left transition-transform duration-[900ms] ease-[cubic-bezier(0.16,1,0.3,1)]",
        visible ? "scale-x-100" : "scale-x-0",
        accentBg[color],
      )}
      style={{ width: "58px" }}
    />
  );
}

export type AccentName = "teal" | "magenta" | "red" | "mustard" | "gold";

export const accentBg: Record<AccentName, string> = {
  teal: "bg-accent-teal",
  magenta: "bg-accent-magenta",
  red: "bg-accent-red",
  mustard: "bg-accent-mustard",
  gold: "bg-accent-gold",
};

export const accentText: Record<AccentName, string> = {
  teal: "text-accent-teal",
  magenta: "text-accent-magenta",
  red: "text-accent-red",
  mustard: "text-accent-mustard",
  gold: "text-accent-gold",
};

export function SplitHeadline({
  text,
  className,
}: {
  text: string;
  className?: string;
}) {
  const [ready, setReady] = useState(false);
  useEffect(() => {
    const t = setTimeout(() => setReady(true), 120);
    return () => clearTimeout(t);
  }, []);

  return (
    <span className={cn("block", className)}>
      {text.split(" ").map((word, i) => (
        <span key={`${word}-${i}`} className="inline-block overflow-hidden pb-[0.08em] align-bottom">
          <span
            className="inline-block transition-all duration-[1100ms] ease-[cubic-bezier(0.16,1,0.3,1)]"
            style={{
              transitionDelay: `${i * 90}ms`,
              opacity: ready ? 1 : 0,
              transform: ready ? "none" : "translateY(105%) rotate(3deg)",
            }}
          >
            {word}
            {"\u00A0"}
          </span>
        </span>
      ))}
    </span>
  );
}

export function MagneticButton({
  children,
  href,
  type,
  variant = "solid",
  className,
  disabled,
}: {
  children: ReactNode;
  href?: string;
  type?: "submit" | "button";
  variant?: "solid" | "ghost" | "light";
  className?: string;
  disabled?: boolean;
}) {
  const ref = useRef<HTMLElement | null>(null);

  const onMove = (e: React.MouseEvent) => {
    const el = ref.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    const x = (e.clientX - (r.left + r.width / 2)) * 0.28;
    const y = (e.clientY - (r.top + r.height / 2)) * 0.4;
    el.style.transform = `translate(${x}px, ${y}px)`;
  };
  const onLeave = () => {
    if (ref.current) ref.current.style.transform = "translate(0,0)";
  };

  const base = cn(
    "group relative inline-flex items-center justify-center overflow-hidden rounded-full px-8 py-4 text-[0.72rem] font-semibold uppercase tracking-[0.22em] transition-[transform,color] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]",
    variant === "solid" && "bg-ink text-cream",
    variant === "light" && "bg-cream text-ink",
    variant === "ghost" && "border border-ink/30 text-ink",
    disabled && "pointer-events-none opacity-60",
    className,
  );

  const inner = (
    <>
      <span
        aria-hidden
        className={cn(
          "absolute inset-0 origin-bottom scale-y-0 transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-y-100",
          variant === "solid" ? "bg-accent-mustard" : "bg-ink",
        )}
      />
      <span
        className={cn(
          "relative z-10 transition-colors duration-500",
          variant === "solid" ? "group-hover:text-ink" : "group-hover:text-cream",
        )}
      >
        {children}
      </span>
    </>
  );

  if (href) {
    return (
      <a
        ref={ref as React.Ref<HTMLAnchorElement>}
        href={href}
        data-cursor="enquire"
        onMouseMove={onMove}
        onMouseLeave={onLeave}
        className={base}
      >
        {inner}
      </a>
    );
  }

  return (
    <button
      ref={ref as React.Ref<HTMLButtonElement>}
      type={type ?? "button"}
      disabled={disabled}
      data-cursor="enquire"
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      className={base}
    >
      {inner}
    </button>
  );
}

export function Counter({ to, suffix = "" }: { to: number; suffix?: string }) {
  const { ref, visible } = useInView<HTMLSpanElement>(0.5);
  const [value, setValue] = useState(0);

  useEffect(() => {
    if (!visible) return;
    let raf = 0;
    const start = performance.now();
    const dur = 1600;
    const tick = (now: number) => {
      const p = Math.min((now - start) / dur, 1);
      const eased = 1 - Math.pow(1 - p, 4);
      setValue(Math.round(to * eased));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [visible, to]);

  return (
    <span ref={ref}>
      {value}
      {suffix}
    </span>
  );
}

export function useParallax<T extends HTMLElement>(strength = 60) {
  const ref = useRef<T | null>(null);
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let raf = 0;
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const el = ref.current;
        if (!el) return;
        const r = el.getBoundingClientRect();
        const progress = (r.top + r.height / 2 - window.innerHeight / 2) / window.innerHeight;
        el.style.transform = `translate3d(0, ${(-progress * strength).toFixed(2)}px, 0)`;
      });
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [strength]);
  return ref;
}

export function CustomCursor() {
  const dot = useRef<HTMLDivElement | null>(null);
  const [label, setLabel] = useState<string | null>(null);
  const [active, setActive] = useState(false);

  useEffect(() => {
    if (window.matchMedia("(pointer: coarse)").matches) return;
    let x = 0;
    let y = 0;
    let cx = 0;
    let cy = 0;
    let raf = 0;

    const move = (e: MouseEvent) => {
      x = e.clientX;
      y = e.clientY;
      setActive(true);
      const target = (e.target as HTMLElement)?.closest?.("[data-cursor]");
      const value = target?.getAttribute("data-cursor") ?? null;
      setLabel(value === "view" ? "View" : value === "enquire" ? "Enquire" : null);
    };

    const loop = () => {
      cx += (x - cx) * 0.16;
      cy += (y - cy) * 0.16;
      if (dot.current) dot.current.style.transform = `translate3d(${cx}px, ${cy}px, 0) translate(-50%, -50%)`;
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    window.addEventListener("mousemove", move);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("mousemove", move);
    };
  }, []);

  return (
    <div
      ref={dot}
      aria-hidden
      className={cn(
        "pointer-events-none fixed left-0 top-0 z-[100] hidden items-center justify-center rounded-full border border-ink/40 bg-ink/5 backdrop-blur-[2px] transition-[width,height,background-color,opacity] duration-300 ease-out md:flex",
        label ? "h-20 w-20 bg-ink/90" : "h-3 w-3",
        active ? "opacity-100" : "opacity-0",
      )}
    >
      {label ? (
        <span className="text-[0.6rem] font-semibold uppercase tracking-[0.16em] text-cream">{label}</span>
      ) : null}
    </div>
  );
}

export function Marquee({ words }: { words: string[] }) {
  const row = [...words, ...words];
  return (
    <div className="group overflow-hidden border-y border-cream/15 bg-ink py-6">
      <div className="marquee-track flex w-max whitespace-nowrap group-hover:[animation-play-state:paused]">
        {[0, 1].map((copy) => (
          <div key={copy} className="flex shrink-0">
            {row.map((w, i) => (
              <span
                key={`${copy}-${w}-${i}`}
                className="flex items-center gap-8 px-8 font-display text-2xl font-extrabold uppercase tracking-[-0.02em] text-cream sm:text-4xl"
              >
                {w}
                <span className="h-1.5 w-1.5 rounded-full bg-accent-mustard" />
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}