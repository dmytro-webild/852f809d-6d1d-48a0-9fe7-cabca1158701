import { useRef, useState, type MouseEvent } from "react";
import { motion, useMotionValue, useReducedMotion, useScroll, useSpring, useTransform } from "motion/react";
import { MotionMedia } from "@/components/kit/Media";

type HeroArchPosterProps = {
  title?: string;
  script?: string;
  labelLeft?: string;
  labelRight?: string;
  marquee?: string[];
  imageSrc?: string;
  imageAlt?: string;
  logoSrc?: string;
  subtitle?: string;
  cta?: { text: string; href: string };
  intro?: boolean;
  introDelay?: number;
};

const EASE_OUT: [number, number, number, number] = [0.25, 1, 0.5, 1];
const EASE_RISE: [number, number, number, number] = [0.75, 0, 0.25, 1];
const OPEN = "inset(0px 0px 0px 0px round 0px 0px 0px 0px)";

const HeroArchPoster = ({
  title = "Villa Solenne",
  script = "Sitges",
  labelLeft = "A place",
  labelRight = "to return to",
  marquee = ["By day", "By night"],
  imageSrc = "https://images.pexels.com/photos/35495060/pexels-photo-35495060.jpeg?auto=compress&cs=tinysrgb&w=1920",
  imageAlt = "",
  logoSrc,
  subtitle,
  cta = { text: "Book a stay", href: "#contact" },
}: HeroArchPosterProps) => {
  const reduce = useReducedMotion();
  const [geo] = useState(() => {
    const W = typeof window === "undefined" ? 1440 : window.innerWidth;
    const H = typeof window === "undefined" ? 900 : window.innerHeight;
    const wide = W >= 880;
    return { W, H, start: W * (wide ? 0.26 : 0.5), risen: W * (wide ? 0.34 : 0.64), gap: W * (wide ? 0.02 : 0.035) };
  });
  const track = useRef<HTMLElement>(null);
  const { scrollY } = useScroll();
  const scrollYProgress = useTransform(scrollY, (v) => Math.min(1, Math.max(0, v / (geo.H * 2.2))));
  const imageY = useTransform(scrollYProgress, [0, 0.5], ["0%", "-8%"]);
  const titleY = useTransform(scrollYProgress, [0, 0.4], ["0vh", "-80vh"]);
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const sx = useSpring(mx, { stiffness: 180, damping: 18 });
  const sy = useSpring(my, { stiffness: 180, damping: 18 });
  const start = 0;
  const scriptDelay = 0.1;
  const restDelay = 0.2;
  const ticker = marquee.length ? marquee : [""];

  const pull = (e: MouseEvent<HTMLAnchorElement>) => {
    if (reduce) return;
    const r = e.currentTarget.getBoundingClientRect();
    mx.set((e.clientX - r.left - r.width / 2) * 0.3);
    my.set((e.clientY - r.top - r.height / 2) * 0.3);
  };
  const release = () => {
    mx.set(0);
    my.set(0);
  };

  return (
    <section ref={track} aria-label="Hero" className="relative z-0 h-[220vh] bg-deep text-deep-foreground">
      <div className="sticky top-0 h-svh overflow-hidden">
        <motion.div
          initial={false}
          animate={{ clipPath: OPEN }}
          className="absolute inset-0 text-white"
        >
          <motion.div
            initial={false}
            animate={{ scale: 1, y: "0vh" }}
            className="absolute inset-0 origin-bottom"
          >
            <MotionMedia
              src={imageSrc}
              alt={imageAlt}
              loading="eager"
              fetchPriority="high"
              decoding="async"
              style={reduce ? undefined : { y: imageY }}
              className="absolute inset-x-0 top-0 h-[110%] w-full origin-[50%_75%] object-cover object-center"
            />
            <div className="absolute inset-x-0 top-0 h-[110%] bg-black/25" />
            <div className="absolute inset-x-0 top-0 h-[60%] bg-gradient-to-b from-black/25 to-transparent" />
            <div className="absolute inset-x-0 bottom-0 h-[35%] bg-gradient-to-t from-black/25 to-transparent" />
            <div className="absolute inset-x-0 top-full h-[10%] bg-black/25" />
          </motion.div>

          <motion.div
            style={reduce ? undefined : { y: titleY }}
            className="relative mx-auto flex h-full w-[var(--container)] flex-col items-center pt-[7.5rem] lg:pt-[clamp(4.5rem,9vh,7rem)]"
          >
            <div className="grid w-full grid-cols-2 items-end justify-items-center gap-x-[1.5rem] gap-y-[2rem] lg:grid-cols-[1fr_auto_1fr] lg:gap-[4vw]">
              <div className="order-2 justify-self-start overflow-hidden lg:order-1 lg:justify-self-end lg:pb-[1.5em]">
                <motion.p
                  initial={reduce ? false : { opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 0.9, ease: "easeOut", delay: start + 0.3 }}
                  className="font-[family-name:var(--font-heading)] text-[length:6vw] uppercase leading-none lg:text-[clamp(1rem,1.5vw,1.375rem)]"
                >
                  {labelLeft}
                </motion.p>
              </div>
              <div className="relative order-1 col-span-2 flex flex-col items-center justify-center lg:order-2 lg:col-span-1">
                <h1 aria-label={title} className="flex flex-col items-center justify-center text-center">
                  <span className="sr-only">{title}</span>
                  {logoSrc ? (
                    <motion.img
                      src={logoSrc}
                      alt={title}
                      initial={reduce ? false : { opacity: 0, scale: 0.9 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ duration: 0.8, delay: start + 0.1 }}
                      className="h-36 sm:h-52 md:h-68 lg:h-84 xl:h-[26rem] 2xl:h-[30rem] w-auto max-w-[90vw] max-h-[50vh] object-contain filter drop-shadow-[0_12px_40px_rgba(0,0,0,0.95)] drop-shadow-[0_0_24px_rgba(255,255,255,0.18)] brightness-115 contrast-125 saturate-110"
                    />
                  ) : (
                    <span className="font-[family-name:var(--font-heading)] text-4xl sm:text-6xl uppercase tracking-wider">{title}</span>
                  )}
                </h1>
                {script && (
                  <motion.p
                    aria-hidden="true"
                    initial={reduce ? false : { clipPath: "inset(-20% 100% -20% 0%)" }}
                    animate={{ clipPath: "inset(-20% 0% -20% 0%)" }}
                    transition={{ duration: 0.9, ease: EASE_RISE, delay: scriptDelay }}
                    className="pointer-events-none mt-3 self-center whitespace-nowrap font-[family-name:var(--font-script)] text-[length:8vw] sm:text-[length:4.5vw] leading-none normal-case -rotate-3 lg:text-[length:2.5rem] text-white/95 drop-shadow-[0_2px_8px_rgba(0,0,0,0.8)]"
                  >
                    {script}
                  </motion.p>
                )}
                {subtitle && (
                  <motion.p
                    initial={reduce ? false : { opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, ease: EASE_OUT, delay: start + 0.3 }}
                    className="mt-2 text-xs sm:text-sm font-semibold uppercase tracking-[0.25em] text-white/90 text-center drop-shadow"
                  >
                    {subtitle}
                  </motion.p>
                )}
              </div>
              <div className="order-3 justify-self-end overflow-hidden lg:justify-self-start lg:pb-[1.5em]">
                <motion.p
                  initial={reduce ? false : { opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 0.9, ease: "easeOut", delay: start + 0.3 }}
                  className="font-[family-name:var(--font-heading)] text-[length:6vw] uppercase leading-none lg:text-[clamp(1rem,1.5vw,1.375rem)]"
                >
                  {labelRight}
                </motion.p>
              </div>
            </div>

            {marquee.length > 0 && (
              <motion.div
                initial={reduce ? false : { opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.8, delay: restDelay }}
                className="mt-[clamp(2.5rem,6vh,4rem)] w-[min(100%,22rem)] overflow-hidden [mask-image:linear-gradient(90deg,transparent,black_20%,black_80%,transparent)]"
              >
                <div className="flex w-max animate-[marquee-horizontal_32s_linear_infinite] motion-reduce:animate-none">
                  {[0, 1].map((copy) => (
                    <div key={copy} aria-hidden={copy === 1 ? true : undefined} className="flex shrink-0">
                      {[...ticker, ...ticker, ...ticker].map((word, i) => (
                        <p key={i} className="shrink-0 px-[1rem] text-[length:var(--text-label)] uppercase tracking-[var(--label-tracking)] opacity-80">
                          {word} ·
                        </p>
                      ))}
                    </div>
                  ))}
                </div>
              </motion.div>
            )}
          </motion.div>

          {cta && (
            <motion.a
              href={cta.href}
              onMouseMove={pull}
              onMouseLeave={release}
              initial={reduce ? false : { opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, ease: EASE_OUT, delay: restDelay + 0.1 }}
              style={{ x: sx, y: sy }}
              className="group absolute bottom-[clamp(1.5rem,5vh,3rem)] left-1/2 -ml-[3.5rem] flex size-[7rem] items-center justify-center rounded-full"
            >
              <svg viewBox="0 0 112 112" fill="none" className="absolute inset-0 size-full -rotate-90">
                <circle cx="56" cy="56" r="55" stroke="currentColor" strokeOpacity={0.35} strokeWidth={1} />
                <circle
                  cx="56"
                  cy="56"
                  r="55"
                  stroke="currentColor"
                  strokeWidth={1}
                  pathLength={1}
                  strokeDasharray="1"
                  strokeDashoffset="1"
                  className="transition-[stroke-dashoffset] duration-[var(--dur-slow)] ease-[var(--ease-in-out)] group-hover:[stroke-dashoffset:0] group-focus-visible:[stroke-dashoffset:0]"
                />
              </svg>
              <p className="relative max-w-[5rem] text-center text-[length:var(--text-label)] uppercase leading-[1.3] tracking-[var(--label-tracking)]">{cta.text}</p>
            </motion.a>
          )}
        </motion.div>
      </div>
    </section>
  );
};

export default HeroArchPoster;
