import { Check, Sparkles } from "lucide-react";
import { cn } from "@/lib/utils";
import {
  AccentRule,
  Counter,
  Reveal,
  accentBg,
  accentText,
  useParallax,
  type AccentName,
} from "./motion-primitives";
import { ACCOUNT_GROUPS, SERVICES, WHY_US } from "@/lib/site-data";
import packaging from "@/assets/edit-packaging.jpg";
import socialMedia from "@/assets/edit-social-media.jpg";
import growth from "@/assets/edit-growth.jpg";
import wonderNest from "@/assets/logo-wonder-nest.png.asset.json";
import elephantTank from "@/assets/logo-elephant-tank.png.asset.json";
import klym from "@/assets/logo-klym.png.asset.json";
import whatsReal from "@/assets/logo-whats-real.png.asset.json";
import batua from "@/assets/logo-batua.png.asset.json";
import krishna from "@/assets/logo-krishna.png.asset.json";
import oormi from "@/assets/logo-oormi.png.asset.json";
import work0011 from "@/assets/work-0011.jpg.asset.json";
import work0012 from "@/assets/work-0012.jpg.asset.json";
import work0013 from "@/assets/work-0013.jpg.asset.json";
import work0014 from "@/assets/work-0014.jpg.asset.json";
import work0015 from "@/assets/work-0015.jpg.asset.json";
import work0016 from "@/assets/work-0016.jpg.asset.json";
import work0017 from "@/assets/work-0017.jpg.asset.json";
import work0018 from "@/assets/work-0018.jpg.asset.json";
import work0019 from "@/assets/work-0019.jpg.asset.json";
import work0022 from "@/assets/work-0022.jpg.asset.json";
import work0022b from "@/assets/work-0022b.jpg.asset.json";
import work0023 from "@/assets/work-0023.jpg.asset.json";

const CAMPAIGN_SCREENS = [
  { label: "Knotted Up — Destination Weddings", url: work0011.url },
  { label: "The Chelmer Clinic — Skin & Aesthetics", url: work0012.url },
  { label: "Batua India — Leather Accessories", url: work0013.url },
  { label: "Moh India — Handmade Clothing", url: work0014.url },
  { label: "Eleven-O-Four — Everyday Essentials", url: work0015.url },
  { label: "Walnut and Co. — Luxury Gifting", url: work0016.url },
  { label: "Gourmet Foodworks — Culinary Experiences", url: work0017.url },
  { label: "Shiro — Asian Restaurant & Cocktails", url: work0018.url },
  { label: "Designforth — Interior Design Studio", url: work0019.url },
  { label: "House of Quirk — Lifestyle Essentials", url: work0022.url },
  { label: "House of Quirk — Product Campaigns", url: work0022b.url },
  { label: "Krishna Vedic Astro — Vedic Astrology", url: work0023.url },
];

export function SectionHeading({
  accent,
  light,
  plain,
  emphasis,
  eyebrow,
}: {
  accent: AccentName;
  light?: boolean;
  plain: string;
  emphasis: string;
  eyebrow?: string;
}) {
  return (
    <div>
      <AccentRule color={accent} />
      {eyebrow ? (
        <Reveal
          as="p"
          className={cn(
            "mt-5 text-[0.62rem] font-semibold uppercase tracking-[0.3em]",
            light ? "text-cream/85" : "text-ink/85",
          )}
        >
          {eyebrow}
        </Reveal>
      ) : null}
      <Reveal
        as="h2"
        delay={60}
        className={cn(
          "mt-4 font-story text-[clamp(2.1rem,5vw,4.1rem)] leading-[1.02]",
          light ? "text-cream" : "text-ink",
        )}
      >
        {plain}{" "}
        <span className="font-display font-extrabold uppercase tracking-[-0.03em]">{emphasis}</span>
      </Reveal>
    </div>
  );
}

function KineticGraphic({ accent, motifs, index }: { accent: AccentName; motifs: string[]; index: number }) {
  return (
    <div
      className="relative aspect-square w-full overflow-hidden border border-ink/10 bg-card"
      data-cursor="view"
    >
      {/* grid field */}
      <div
        className="absolute inset-0 opacity-[0.14]"
        style={{
          backgroundImage:
            "linear-gradient(to right, currentColor 1px, transparent 1px), linear-gradient(to bottom, currentColor 1px, transparent 1px)",
          backgroundSize: "56px 56px",
          color: "var(--color-ink)",
        }}
      />

      {/* glowing core */}
      <div
        className={cn(
          "glow-breathe absolute left-1/2 top-1/2 h-40 w-40 -translate-x-1/2 -translate-y-1/2 rounded-full blur-2xl sm:h-56 sm:w-56",
          accentBg[accent],
        )}
      />

      {/* rotating rings */}
      <div className="absolute inset-[8%] rounded-full border border-dashed border-ink/25 orbit-slow">
        <span className={cn("absolute -top-1.5 left-1/2 h-3 w-3 -translate-x-1/2 rounded-full", accentBg[accent])} />
      </div>
      <div className="absolute inset-[22%] rounded-full border border-ink/15 orbit-med">
        <span className="absolute -bottom-1 left-1/2 h-2 w-2 -translate-x-1/2 rounded-full bg-ink/70" />
      </div>
      <div className={cn("absolute inset-[36%] rounded-full border-2 orbit-fast", accentText[accent])} style={{ borderColor: "currentColor", opacity: 0.5 }} />

      {/* drawn arc */}
      <svg viewBox="0 0 200 200" className="absolute inset-0 h-full w-full">
        <circle
          cx="100"
          cy="100"
          r="72"
          fill="none"
          stroke="currentColor"
          strokeWidth="0.7"
          className={accentText[accent]}
          strokeDasharray="452"
          strokeDashoffset="452"
          style={{ animation: `dash-draw 2.6s var(--ease-expo) ${index * 0.2 + 0.3}s forwards` }}
        />
      </svg>

      {/* center mark */}
      <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 text-center">
        <p className="font-display text-[clamp(2.4rem,6vw,4.4rem)] font-extrabold uppercase leading-none tracking-[-0.05em] text-ink">
          0{index + 1}
        </p>
        <span className={cn("mt-2 block text-[0.55rem] font-semibold uppercase tracking-[0.3em]", accentText[accent])}>
          The Backstory
        </span>
      </div>

      {/* floating motif chips */}
      {motifs.map((m, i) => (
        <span
          key={m}
          className="float-tile absolute border border-ink/15 bg-cream/90 px-3 py-1.5 text-[0.55rem] font-semibold uppercase tracking-[0.22em] text-ink shadow-[0_14px_30px_-22px_rgba(19,26,46,0.6)]"
          style={{
            top: `${[12, 30, 66, 84][i % 4]}%`,
            left: `${[8, 66, 6, 58][i % 4]}%`,
            animationDelay: `${i * 0.8}s`,
            ["--tilt" as string]: `${i % 2 ? 2.5 : -2.5}deg`,
          }}
        >
          {m}
        </span>
      ))}

      <span className={cn("drift-x absolute bottom-6 right-6 block h-[3px] w-16", accentBg[accent])} />
    </div>
  );
}

function EditorialBlock({
  id,
  accent,
  plain,
  emphasis,
  paragraphs,
  motifs,
  index,
  flip,
}: {
  id: string;
  accent: AccentName;
  plain: string;
  emphasis: string;
  paragraphs: string[];
  motifs: string[];
  index: number;
  flip?: boolean;
}) {
  const parallax = useParallax<HTMLDivElement>(80);
  return (
    <section id={id} className="bg-cream py-24 sm:py-32">
      <div
        className={cn(
          "mx-auto grid max-w-[1400px] items-center gap-12 px-5 sm:px-8 lg:grid-cols-2 lg:gap-20",
        )}
      >
        <div className={cn(flip && "lg:order-2")}>
          <SectionHeading accent={accent} plain={plain} emphasis={emphasis} />
          <div className="mt-9 space-y-5 text-[0.98rem] leading-[1.85] text-ink/85">
            {paragraphs.map((p, i) => (
              <Reveal as="p" key={i} delay={i * 80}>
                {p}
              </Reveal>
            ))}
          </div>
        </div>

        <Reveal className={cn(flip && "lg:order-1")}>
          <div ref={parallax}>
            <KineticGraphic accent={accent} motifs={motifs} index={index} />
          </div>
        </Reveal>
      </div>
    </section>
  );
}

export function WhoWeAre() {
  return (
    <EditorialBlock
      id="who-we-are"
      accent="teal"
      plain="Who"
      emphasis="we are?"
      index={0}
      motifs={["Perception", "Identity", "Trust", "Craft"]}
      paragraphs={[
        "Luxury is built through perception, and perception is shaped by every interaction.",
        "From Leading Fashion Institute (NIFT), THE BACKSTORY STUDIOS, we help brands build a presence that people recognize, remember, and trust. Through branding and social media management, we create cohesive experiences that reflect the quality, craftsmanship, and story behind your business.",
        "A powerful brand extends far beyond a logo, just as successful social media goes beyond regular posting. Together, they shape how your audience discovers you, connects with you, and chooses you over competitors.",
        "We combine strategic thinking, thoughtful design, compelling storytelling, and consistent digital communication to ensure every touchpoint speaks the same language.",
        "Because exceptional brands aren't built by chance — they're built with intention.",
      ]}
    />
  );
}

export function Approach() {
  return (
    <EditorialBlock
      id="approach"
      accent="magenta"
      plain="Our"
      emphasis="approach."
      index={1}
      motifs={["Strategy", "Design", "Story", "Growth"]}
      flip
      paragraphs={[
        "Every project begins with understanding your business, your audience, and the story that makes your brand unique.",
        "We develop a strategic foundation before creating a visual identity that captures your essence and a social media presence that brings it to life. Every design, campaign, caption, reel, and creative decision is guided by a single objective — to build a brand that is both admired and remembered.",
        "Our approach blends branding, content strategy, creative production, and social media management into one seamless system. This ensures your audience experiences consistency across every platform while your business continues to grow with clarity and purpose.",
        "We don't believe in creating work that simply looks beautiful. We believe every creative decision should communicate value, strengthen credibility, and build meaningful relationships with your audience. Because when branding and communication work together, businesses don't just gain attention — they earn lasting recognition.",
      ]}
    />
  );
}

export function Services() {
  return (
    <section id="services" className="bg-ink py-24 text-cream sm:py-32">
      <div className="mx-auto max-w-[1400px] px-5 sm:px-8">
        <div className="flex flex-wrap items-end justify-between gap-8">
          <SectionHeading accent="red" light plain="Our" emphasis="Services." />
          <Reveal className="flex gap-10 text-cream/85">
            <div>
              <p className="font-display text-4xl font-extrabold">
                <Counter to={17} suffix="+" />
              </p>
              <p className="mt-1 text-[0.6rem] uppercase tracking-[0.28em]">Brands</p>
            </div>
            <div>
              <p className="font-display text-4xl font-extrabold">
                <Counter to={9} />
              </p>
              <p className="mt-1 text-[0.6rem] uppercase tracking-[0.28em]">Services</p>
            </div>
          </Reveal>
        </div>

        <div className="mt-16 grid grid-cols-1 gap-px border border-cream/12 bg-cream/12 sm:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map((service, i) => (
            <Reveal
              key={service}
              delay={i * 70}
              className="group relative bg-ink p-8 transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-1.5 sm:p-10"
            >
              <span className="text-[0.62rem] font-semibold uppercase tracking-[0.28em] text-cream/85">
                {String(i + 1).padStart(2, "0")}
              </span>
              <Sparkles size={30} strokeWidth={1} className="mt-6 text-cream/85 transition-colors duration-500 group-hover:text-accent-mustard" />
              <h3 className="mt-6 font-display text-lg font-bold uppercase leading-tight tracking-[-0.02em] text-cream sm:text-xl">
                {service}
              </h3>
              <span className="mt-6 block h-[2px] w-0 bg-accent-mustard transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:w-14" />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

const SPECIALITY = [
  {
    title: "Branding & Packaging",
    copy: "We create brand identity, market campaigns, advertisement and everything related.",
    image: packaging,
    accent: "mustard" as AccentName,
  },
  {
    title: "Social Media Platforms",
    copy: "We create content that helps grow your business for posts, reels, videos & promotions.",
    image: socialMedia,
    accent: "teal" as AccentName,
  },
  {
    title: "Growth Strategies",
    copy: "We create strategies to level up your game, make your brand premium and visible.",
    image: growth,
    accent: "gold" as AccentName,
  },
];

function SpecialityRow({ item, index }: { item: (typeof SPECIALITY)[number]; index: number }) {
  const parallax = useParallax<HTMLDivElement>(70);
  const flip = index % 2 === 1;
  return (
    <div className="grid items-center gap-8 lg:grid-cols-2 lg:gap-20">
      <Reveal variant="clip" className={cn("overflow-hidden", flip && "lg:order-2")}>
        <div ref={parallax} data-cursor="view">
          <img src={item.image} alt={item.title} loading="lazy" className="h-[22rem] w-full object-cover sm:h-[30rem]" />
        </div>
      </Reveal>
      <div className={cn(flip && "lg:order-1")}>
        <span className={cn("block h-[3px] w-12", accentBg[item.accent])} />
        <Reveal as="h3" className="mt-6 font-story text-[clamp(1.8rem,3.6vw,3rem)] leading-tight text-ink">
          {item.title}
        </Reveal>
        <Reveal as="p" delay={80} className="mt-4 max-w-md text-base leading-relaxed text-ink/85">
          {item.copy}
        </Reveal>
        <span className={cn("mt-8 block text-[0.62rem] font-semibold uppercase tracking-[0.3em]", accentText[item.accent])}>
          0{index + 1} / Speciality
        </span>
      </div>
    </div>
  );
}

export function Speciality() {
  return (
    <section id="speciality" className="bg-cream py-24 sm:py-32">
      <div className="mx-auto max-w-[1400px] px-5 sm:px-8">
        <SectionHeading accent="mustard" plain="Our" emphasis="Speciality." />
        <div className="mt-16 space-y-24 sm:space-y-32">
          {SPECIALITY.map((item, i) => (
            <SpecialityRow key={item.title} item={item} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}

export function Accounts() {
  let counter = 0;
  return (
    <section id="accounts" className="bg-cream py-24 sm:py-32">
      <div className="mx-auto max-w-[1400px] px-5 sm:px-8">
        <SectionHeading
          accent="gold"
          plain="Accounts"
          emphasis="we have worked on."
          eyebrow="Social Media Management"
        />
        <Reveal as="p" delay={80} className="mt-5 max-w-xl text-base text-ink/85">
          Every brand has a backstory — here are a few we've helped write.
        </Reveal>

        <div className="mt-16 space-y-14">
          {ACCOUNT_GROUPS.map((group) => (
            <div key={group.category}>
              <div className="flex items-center gap-4">
                <span className={cn("h-[3px] w-8", accentBg[group.accent])} />
                <h3 className="text-[0.65rem] font-semibold uppercase tracking-[0.3em] text-ink/85">
                  {group.category}
                </h3>
              </div>
              <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {group.items.map((item) => {
                  counter += 1;
                  return (
                    <Reveal
                      key={item.name}
                      delay={(counter % 4) * 90}
                      className="group relative overflow-hidden border border-ink/10 bg-card p-7 transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-1.5 hover:border-ink/30 hover:shadow-[0_24px_50px_-30px_rgba(19,26,46,0.45)]"
                    >
                      <span
                        className={cn(
                          "absolute inset-x-0 top-0 h-[3px] origin-left scale-x-0 transition-transform duration-500 group-hover:scale-x-100",
                          accentBg[group.accent],
                        )}
                      />
                      <h4 className="font-display text-xl font-bold uppercase tracking-[-0.02em] text-ink">
                        {item.name}
                      </h4>
                      <p className="mt-2 text-sm leading-relaxed text-ink/85">{item.note}</p>
                    </Reveal>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

const LOGO_WALL = [
  { name: "The Wonder Nest", url: wonderNest.url },
  { name: "Elephant Tank Solutions", url: elephantTank.url },
  { name: "KLYM", url: klym.url },
  { name: "What's Real", url: whatsReal.url },
  { name: "Batua India", url: batua.url },
  { name: "Krishna Vedic Astro", url: krishna.url },
  { name: "OORMI", url: oormi.url },
];

export function BrandingWall() {
  return (
    <section id="branding" className="bg-ink py-24 text-cream sm:py-32">
      <div className="mx-auto max-w-[1400px] px-5 sm:px-8">
        <SectionHeading accent="teal" light plain="Branding" emphasis="we have worked on." />
        <Reveal as="p" delay={80} className="mt-5 max-w-xl text-base text-cream/85">
          From first sketch to finished identity — brands we've built from the ground up.
        </Reveal>

        <div className="mt-16 flex flex-wrap gap-px bg-cream/12">
          {LOGO_WALL.map((logo, i) => (
            <Reveal
              key={logo.name}
              delay={i * 80}
              className="group grid h-52 min-w-[10rem] grow basis-[calc(50%-1px)] place-items-center bg-cream/95 p-6 transition-colors duration-500 hover:bg-cream sm:basis-[calc(33.333%-1px)] lg:basis-[calc(25%-1px)]"
              data-cursor="view"
            >
              <img
                src={logo.url}
                alt={`${logo.name} logo`}
                loading="lazy"
                className="h-20 w-full max-w-[82%] object-contain opacity-80 grayscale transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-105 group-hover:opacity-100 group-hover:grayscale-0"
              />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

export function CampaignScreens() {
  return (
    <section id="campaigns" className="bg-cream py-24 sm:py-32">
      <div className="mx-auto max-w-[1400px] px-5 sm:px-8">
        <SectionHeading
          accent="magenta"
          plain="Screens"
          emphasis="from the work."
          eyebrow="Campaign & Feed Screenshots"
        />
        <Reveal as="p" delay={80} className="mt-5 max-w-xl text-base text-ink/85">
          Feed grids, reels and campaign frames from the brands we manage.
        </Reveal>

        <div className="mt-14 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
          {CAMPAIGN_SCREENS.map((screen, i) => (
            <Reveal
              key={screen.label}
              delay={i * 70}
              className="group relative overflow-hidden border border-ink/10 bg-card transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-1.5"
              data-cursor="view"
            >
              <img
                src={screen.url}
                alt={screen.label}
                loading="lazy"
                className="aspect-[4/5] w-full object-cover object-top transition-transform duration-[900ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.06]"
              />
              <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-ink/85 via-ink/25 to-transparent p-4 pt-12 opacity-0 transition-opacity duration-500 group-hover:opacity-100">
                <p className="text-[0.58rem] font-semibold uppercase leading-relaxed tracking-[0.22em] text-cream">
                  {screen.label}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

export function WhyUs() {
  return (
    <section id="why-us" className="bg-cream py-24 sm:py-32">
      <div className="mx-auto grid max-w-[1400px] gap-14 px-5 sm:px-8 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
        <div>
          <SectionHeading accent="red" plain="Why" emphasis="choose us?" />
          <Reveal as="p" delay={80} className="mt-6 font-story text-2xl leading-snug text-ink/80 sm:text-3xl">
            Because Luxury Deserves Precision
          </Reveal>
        </div>
        <ul className="divide-y divide-ink/10 border-y border-ink/10">
          {WHY_US.map((point, i) => (
            <Reveal
              as="li"
              key={point}
              delay={i * 90}
              className="group flex items-start gap-5 py-6 transition-colors duration-500"
            >
              <span className="mt-1 grid h-8 w-8 shrink-0 place-items-center rounded-full border border-ink/20 text-ink transition-colors duration-500 group-hover:border-accent-red group-hover:text-accent-red">
                <Check size={15} strokeWidth={1.5} />
              </span>
              <p className="text-lg leading-snug text-ink/80 sm:text-xl">{point}</p>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}