import { useRef } from "react";
import { motion, useReducedMotion } from "motion/react";
import { usePreloadImages } from "@/components/kit/kitMotion";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import EraTitle from "@/components/kit/EraTitle";
import EraArchWindow from "@/components/kit/EraArchWindow";
import Media from "@/components/kit/Media";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

type Person = { name: string; role?: string; imageSrc?: string; imageAlt?: string; imageClassName?: string; className?: string };

type TeamFramedPortraitsProps = {
  title?: string;
  script?: string;
  items?: Person[];
  logoSrc?: string;
  subtitle?: string;
  email?: string;
  ariaLabel?: string;
  className?: string;
};

const EASE: [number, number, number, number] = [0.25, 1, 0.5, 1];

const TeamFramedPortraits = ({
  title = "Our Stylist",
  script = "Stylist",
  items = [
    { name: "Geraldine Fanale", role: "Master Stylist & Owner" },
    { name: "Cindy Caloritis", role: "Master Stylist", className: "sm:mt-10 mt-6" },
  ],
  logoSrc,
  subtitle,
  email,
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
          <div className="mb-6 flex flex-col items-center justify-center w-full max-w-[360px] mx-auto px-2 text-center">
            <img src={logoSrc} alt="Hair Finale" className="h-14 sm:h-16 lg:h-20 w-auto max-w-full max-h-24 object-contain" />
            {subtitle && (
              <p className="mt-2 text-xs sm:text-sm font-semibold uppercase tracking-[0.2em] text-accent">
                {subtitle}
              </p>
            )}
            {email && (
              <a href={`mailto:${email}`} className="mt-1 text-xs sm:text-sm text-foreground/80 hover:text-accent transition-colors font-medium">
                {email}
              </a>
            )}
          </div>
        )}
        <EraTitle text={title} script={script} rule />
        <ul className={cn(
          "mx-auto mt-[clamp(3rem,6vw,5rem)]",
          items.length === 1
            ? "flex justify-center max-w-md mx-auto"
            : items.length === 2
            ? "grid grid-cols-1 sm:grid-cols-2 gap-x-[var(--gap,2rem)] gap-y-[clamp(2rem,4vw,3.5rem)] max-w-2xl mx-auto justify-items-center"
            : "grid max-w-[64rem] grid-cols-1 sm:grid-cols-2 gap-x-[var(--gap,2rem)] gap-y-[clamp(2rem,4vw,3.5rem)] lg:grid-cols-3 xl:grid-cols-4 justify-items-center"
        )}>
          {items.map((item, i) => (
            <li key={i} className={cn("flex min-w-0 flex-col gap-4 w-full max-w-sm", item.className)}>
              {item.imageSrc ? (
                <div className="border border-border p-2">
                  <EraArchWindow className="aspect-[3/4] w-full">
                    <Media src={item.imageSrc} alt={item.imageAlt ?? item.name} loading="lazy" decoding="async" className={cn("absolute inset-0 h-full w-full object-cover", item.imageClassName ?? "object-top")} />
                  </EraArchWindow>
                </div>
              ) : null}
              <motion.div
                initial={reduce ? false : "hidden"}
                whileInView="show"
                viewport={{ once: true, amount: 0.5 }}
                className={cn(
                  "flex flex-col items-center gap-2 text-center",
                  !item.imageSrc && "border border-border p-6 bg-card/30 justify-center h-full min-h-[140px]"
                )}
              >
                <div className="overflow-hidden pb-[0.08em]">
                  <motion.h3
                    variants={{ hidden: { y: "105%" }, show: { y: "0%", transition: { duration: 1.2, ease: EASE, delay: (i % 4) * 0.08 } } }}
                    className="text-[length:var(--text-h3)] leading-[1.2] [overflow-wrap:anywhere]"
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
