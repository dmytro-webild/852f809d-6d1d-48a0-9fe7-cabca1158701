import { useRef } from "react";
import { usePreloadImages } from "@/components/kit/kitMotion";
import { motion } from "motion/react";
import Media from "@/components/kit/Media";

type Testimonial = { quote: string; name: string; role?: string };

type TestimonialPhotoQuoteProps = {
  items?: Testimonial[];
  imageSrc?: string;
  imageAlt?: string;
  logoSrc?: string;
  ariaLabel?: string;
};

const DEFAULT_ITEMS: Testimonial[] = [
  { quote: "We came for three nights and stayed for a week. It felt like a house, not a hotel.", name: "Clara Weiss", role: "Guest from Vienna" },
];

const Quote = ({ item, logoSrc }: { item: Testimonial; logoSrc?: string }) => {
  return (
    <figure className="mx-auto flex w-[var(--container)] flex-col items-center justify-center py-12 sm:py-16 text-center">
      {logoSrc && (
        <div className="mb-6 flex justify-center items-center w-full max-w-[320px] mx-auto px-2">
          <img src={logoSrc} alt="Hair Finale" className="h-14 sm:h-16 lg:h-20 w-auto max-w-full max-h-24 object-contain filter drop-shadow" />
        </div>
      )}
      <motion.div className="flex flex-col items-center">
        {!logoSrc && (
          <svg aria-hidden="true" viewBox="0 0 32 24" className="mb-8 h-5 w-7 fill-current opacity-80">
            <path d="M0 24V14C0 6 4 1 12 0l1 3C8 4 6 7 6 11h6v13H0Zm19 0V14c0-8 4-13 12-14l1 3c-5 1-7 4-7 8h6v13H19Z" />
          </svg>
        )}
        <blockquote className="max-w-[48rem]">
          <p className="font-[family-name:var(--font-heading)] text-[length:var(--text-h2)] uppercase leading-[1] tracking-[var(--heading-tracking)] text-balance [overflow-wrap:anywhere]">
            {item.quote}
          </p>
        </blockquote>
        <figcaption className="mt-8 flex flex-col items-center gap-2">
          <div aria-hidden="true" className="mb-2 h-px w-10 bg-current opacity-60" />
          <p className="text-[length:var(--text-label)] font-semibold uppercase tracking-[var(--label-tracking)]">{item.name}</p>
          {item.role && <p className="text-[length:var(--text-label)] uppercase tracking-[var(--label-tracking)] opacity-75">{item.role}</p>}
        </figcaption>
      </motion.div>
    </figure>
  );
};

const TestimonialPhotoQuote = ({
  items = DEFAULT_ITEMS,
  imageSrc,
  imageAlt = "",
  logoSrc,
  ariaLabel = "Guest words",
}: TestimonialPhotoQuoteProps) => {
  const sectionRef = useRef<HTMLElement>(null);
  usePreloadImages(sectionRef, "200%");

  return (
    <section ref={sectionRef} aria-label={ariaLabel} className="relative bg-deep text-white py-16 sm:py-24 overflow-hidden">
      {imageSrc && (
        <>
          <Media src={imageSrc} alt={imageAlt} loading="lazy" decoding="async" className="absolute inset-0 size-full object-cover object-center" />
          <div aria-hidden="true" className="absolute inset-0 bg-black/60" />
          <div aria-hidden="true" className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-black/70 to-transparent" />
        </>
      )}
      <div className="relative z-10">
        {items.map((item, i) => (
          <Quote key={i} item={item} logoSrc={logoSrc} />
        ))}
      </div>
    </section>
  );
};

export default TestimonialPhotoQuote;
