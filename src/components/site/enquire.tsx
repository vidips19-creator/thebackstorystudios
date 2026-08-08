import { useState } from "react";
import { Check, Loader2 } from "lucide-react";
import { MagneticButton, Reveal, AccentRule } from "./motion-primitives";
import { SERVICES } from "@/lib/site-data";

export function Enquire() {
  const [status, setStatus] = useState<"idle" | "loading" | "done">("idle");

  const onSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setStatus("loading");
    setTimeout(() => setStatus("done"), 1100);
  };

  const field =
    "w-full border-b border-cream/25 bg-transparent py-3 text-cream placeholder:text-cream/85 outline-none transition-colors duration-300 focus:border-accent-mustard";

  return (
    <section id="enquire" className="bg-ink py-24 text-cream sm:py-32">
      <div className="mx-auto grid max-w-[1400px] gap-14 px-5 sm:px-8 lg:grid-cols-[0.95fr_1.05fr] lg:gap-20">
        <div>
          <AccentRule color="gold" />
          <Reveal
            as="h2"
            delay={60}
            className="mt-6 font-story text-[clamp(2.2rem,5.2vw,4.4rem)] leading-[1.02] text-cream"
          >
            Your Next Chapter{" "}
            <span className="font-display font-extrabold uppercase tracking-[-0.03em]">Starts Here</span>
          </Reveal>
          <Reveal as="p" delay={130} className="mt-7 max-w-lg text-base leading-relaxed text-cream/85">
            Luxury isn't defined by products alone — it's defined by perception. Let's transform your
            brand into an experience your audience can't ignore. Brand with purpose. Grow with
            confidence.
          </Reveal>
        </div>

        <Reveal delay={80}>
          {status === "done" ? (
            <div className="flex h-full min-h-[20rem] flex-col items-start justify-center gap-5 border border-cream/15 p-10">
              <span className="grid h-14 w-14 animate-[scale-in_0.4s_ease-out] place-items-center rounded-full bg-accent-mustard text-ink">
                <Check size={22} strokeWidth={2} />
              </span>
              <h3 className="font-display text-2xl font-bold uppercase tracking-[-0.02em]">
                Enquiry received
              </h3>
              <p className="text-cream/85">
                Thank you — we'll be in touch shortly at hello.thebackstory@gmail.com.
              </p>
            </div>
          ) : (
            <form onSubmit={onSubmit} className="grid gap-6 sm:grid-cols-2">
              <input required name="name" placeholder="Name" className={field} />
              <input required type="email" name="email" placeholder="Email" className={field} />
              <input required name="phone" placeholder="Phone Number" className={field} />
              <input name="company" placeholder="Company / Brand Name" className={field} />
              <select required name="service" defaultValue="" className={`${field} sm:col-span-2`}>
                <option value="" disabled className="text-ink">
                  Service Interested In
                </option>
                {SERVICES.map((s) => (
                  <option key={s} value={s} className="text-ink">
                    {s}
                  </option>
                ))}
              </select>
              <textarea
                name="message"
                rows={3}
                placeholder="Message"
                className={`${field} resize-none sm:col-span-2`}
              />
              <div className="sm:col-span-2">
                <MagneticButton type="submit" variant="light" disabled={status === "loading"}>
                  {status === "loading" ? (
                    <span className="flex items-center gap-2">
                      <Loader2 size={14} className="animate-spin" /> Sending
                    </span>
                  ) : (
                    "Enquire Now"
                  )}
                </MagneticButton>
              </div>
            </form>
          )}
        </Reveal>
      </div>
    </section>
  );
}