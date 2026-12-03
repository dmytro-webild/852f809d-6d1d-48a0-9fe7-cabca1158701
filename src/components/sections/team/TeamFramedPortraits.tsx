import { useRef } from "react";
import { motion, useReducedMotion } from "motion/react";
import { usePreloadImages } from "@/components/kit/kitMotion";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import EraTitle from "@/components/kit/EraTitle";
import EraArchWindow from "@/components/kit/EraArchWindow";
import Media from "@/components/kit/Media";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

type Person = { name: string; role?: string; imageSrc?: string; imageAlt?: string };

type TeamFramedPortraitsProps = {
  title?: string;
  script?: string;
  items?: Person[];
  logoSrc?: string;
  ariaLabel?: string;
  className?: string;
};

const EASE: [number, number, number, number] = [0.25, 1, 0.5, 1];

const TeamFramedPortraits = ({
  title = "Our Stylist",
  script = "Stylist",
  items = [
    { name: "Geraldine Fanale", role: "Master Stylist & Owner" },
  ],
  logoSrc,
  ariaLabel,
  className,
}: TeamFramedPortraitsProps) => {
  const reduce = useReducedMotion();
  const sectionRef = useRef<HTMLElement>(null);
  usePreloadImages(sectionRef, "200%");

  return (
    <section
      ref={sectionRef}
      aria-label={ariaLabel ?? title ?? "Team"}
      className={cn("relative bg-background py-[var(--section-space)] text-foreground", className)}
    >
      <div className="mx-auto w-[var(--container)]">
        {logoSrc && (
          <div className="mb-6 flex justify-center items-center w-full max-w-[320px] mx-auto px-2">
            <img src={logoSrc} alt="Hair Finale" className="h-14 sm:h-16 lg:h-20 w-auto max-w-full max-h-24 object-contain" />
          </div>
        )}
        <EraTitle text={title} script={script} rule />
        <ul className={cn(
          "mx-auto mt-[clamp(3rem,6vw,5rem)]",
          items.length === 1
            ? "flex justify-center max-w-md mx-auto"
            : "grid max-w-[64rem] grid-cols-2 gap-x-[var(--gap)] gap-y-[clamp(2rem,4vw,3.5rem)] lg:grid-cols-3 xl:grid-cols-4"
        )}>
          {items.map((item, i) => (
            <li key={i} className="flex min-w-0 flex-col gap-4 w-full max-w-sm">
              {item.imageSrc && (
                <div className="border border-border p-2">
                  <EraArchWindow className="aspect-[3/4] w-full">
                    <Media src={item.imageSrc} alt={item.imageAlt ?? item.name} loading="lazy" decoding="async" className="absolute inset-0 h-full w-full object-cover" />
                  </EraArchWindow>
                </div>
              )}
              <motion.div
                initial={reduce ? false : "hidden"}
                whileInView="show"
                viewport={{ once: true, amount: 0.5 }}
                className={cn(
                  "flex flex-col items-center gap-3 text-center",
                  !item.imageSrc && "border border-border p-8 sm:p-10 bg-card/40 rounded-[1.25rem] justify-center h-full min-h-[160px] shadow-sm"
                )}
              >
                {!item.imageSrc && (
                  <div className="size-10 rounded-full border border-border/80 flex items-center justify-center bg-background/60 text-muted-foreground mb-1">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} className="size-5">
                      <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
                      <circle cx="12" cy="7" r="4" />
                    </svg>
                  </div>
                )}
                <div className="overflow-hidden pb-[0.08em]">
                  <motion.h3
                    variants={{ hidden: { y: "105%" }, show: { y: "0%", transition: { duration: 1.2, ease: EASE, delay: (i % 4) * 0.08 } } }}
                    className="text-[length:var(--text-h3)] [overflow-wrap:anywhere]"
                  >
                    {item.name}
                  </motion.h3>
                </div>
                {item.role && (
                  <motion.p
                    variants={{ hidden: { clipPath: "inset(-20% 100% -20% 0%)" }, show: { clipPath: "inset(-20% 0% -20% 0%)", transition: { duration: 1.2, ease: [0.75, 0, 0.25, 1], delay: 0.2 + (i % 4) * 0.08 } } }}
                    className="text-[length:var(--text-label)] tracking-[var(--label-tracking)] uppercase text-muted-foreground"
                  >
                    {item.role}
                  </motion.p>
                )}
              </motion.div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
};

export default TeamFramedPortraits;
