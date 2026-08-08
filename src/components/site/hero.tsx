import { ArrowDown, Camera, Globe, Hash, Search } from "lucide-react";
import {
  MagneticButton,
  SplitHeadline,
  useParallax,
} from "./motion-primitives";
import fashion from "@/assets/edit-fashion.jpg";
import jewellery from "@/assets/edit-jewellery.jpg";
import packaging from "@/assets/edit-packaging.jpg";

export function Hero() {
  const tileA = useParallax<HTMLDivElement>(70);
  const tileB = useParallax<HTMLDivElement>(-50);
  const tileC = useParallax<HTMLDivElement>(40);

  return (
    <section id="top" className="relative overflow-hidden bg-cream pb-24 pt-36 sm:pb-32 sm:pt-44">
      <div className="pointer-events-none absolute inset-0 opacity-[0.5]">
        <div className="absolute left-[6%] top-[22%] h-40 w-40 rounded-full bg-accent-gold/20 blur-3xl" />
        <div className="absolute right-[10%] top-[8%] h-56 w-56 rounded-full bg-accent-teal/15 blur-3xl" />
      </div>

      <div className="relative mx-auto grid max-w-[1400px] grid-cols-1 gap-14 px-5 sm:px-8 lg:grid-cols-[1.05fr_0.95fr] lg:items-center">
        <div>
          <p className="mb-7 flex items-center gap-3 text-[0.62rem] font-semibold uppercase tracking-[0.32em] text-ink/85">
            <span className="h-[3px] w-10 bg-accent-red" />
            Branding & Growth Marketing
          </p>

          <h1 className="font-display text-[clamp(2.7rem,7.4vw,6.2rem)] font-extrabold uppercase leading-[0.92] text-ink">
            <SplitHeadline text="Every Brand" />
            <SplitHeadline text="Has a" />
            <span className="font-story block text-[1.08em] normal-case italic text-ink/90">
              <SplitHeadline text="Backstory." />
            </span>
          </h1>

          <p className="mt-8 max-w-xl text-base leading-relaxed text-ink/85 sm:text-lg">
            Crafting visual stories for brands that inspire and lead. Thoughtful design.
            Strategic storytelling. Timeless impact.
          </p>
          <p className="mt-3 text-[0.7rem] font-semibold uppercase tracking-[0.22em] text-ink/85">
            A Branding & Growth Marketing Agency, born from NIFT.
          </p>

          <div className="mt-10 flex flex-wrap items-center gap-4">
            <MagneticButton href="#enquire">Enquire Now</MagneticButton>
            <MagneticButton href="#branding" variant="ghost">
              See Our Work
            </MagneticButton>
          </div>

          <div className="mt-14 flex items-center gap-7 text-ink/35">
            <Globe size={34} strokeWidth={1} />
            <Search size={34} strokeWidth={1} />
            <Camera size={34} strokeWidth={1} />
            <Hash size={34} strokeWidth={1} />
            <ArrowDown size={20} strokeWidth={1.2} className="ml-auto animate-bounce" />
          </div>
        </div>

        <div className="relative h-[26rem] sm:h-[34rem] lg:h-[38rem]">
          <div
            ref={tileA}
            className="float-tile absolute left-0 top-4 w-[52%] overflow-hidden rounded-[2px] shadow-[0_30px_60px_-40px_rgba(19,26,46,0.55)]"
            style={{ ["--tilt" as string]: "-2deg" }}
          >
            <img src={fashion} alt="Editorial fashion campaign photography" width={912} height={1200} className="h-full w-full object-cover" />
          </div>
          <div
            ref={tileB}
            className="float-tile absolute right-0 top-[16%] w-[46%] overflow-hidden rounded-[2px] shadow-[0_30px_60px_-40px_rgba(19,26,46,0.5)]"
            style={{ ["--tilt" as string]: "3deg", animationDelay: "1.2s" }}
          >
            <img src={jewellery} alt="Luxury jewellery product photography" loading="lazy" width={912} height={1104} className="h-full w-full object-cover" />
          </div>
          <div
            ref={tileC}
            className="float-tile absolute bottom-0 left-[18%] w-[54%] overflow-hidden rounded-[2px] shadow-[0_30px_60px_-40px_rgba(19,26,46,0.5)]"
            style={{ ["--tilt" as string]: "-4deg", animationDelay: "0.6s" }}
          >
            <img src={packaging} alt="Premium packaging design mockups" loading="lazy" width={1200} height={912} className="h-full w-full object-cover" />
          </div>
        </div>
      </div>
    </section>
  );
}