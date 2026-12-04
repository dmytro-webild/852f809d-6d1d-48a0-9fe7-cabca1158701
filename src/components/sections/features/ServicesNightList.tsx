import { Scissors, Palette, Sparkles, Phone, ArrowRight } from "lucide-react";
import type { LucideIcon } from "lucide-react";

export interface ServiceItem {
  name: string;
  price: string;
  note?: string;
  description?: string;
}

export interface ServiceCategory {
  category: string;
  icon?: LucideIcon;
  items: ServiceItem[];
}

export interface ServicesNightListProps {
  title?: string;
  script?: string;
  subtitle?: string;
  categories?: ServiceCategory[];
  cta?: { text: string; href: string };
  ariaLabel?: string;
}

const DEFAULT_CATEGORIES: ServiceCategory[] = [
  {
    category: "Haircuts & Styling",
    icon: Scissors,
    items: [
      {
        name: "Shampoo & Set",
        price: "$30",
        description: "Classic shampoo, conditioning treatment, and set for soft, elegant volume.",
      },
      {
        name: "Blow & Style",
        price: "$30",
        description: "Professional blow dry and tailored finishing style for any occasion.",
      },
      {
        name: "Haircut",
        price: "$35+",
        note: "(pending length)",
        description: "Precision haircut customized to your hair length and texture.",
      },
      {
        name: "Haircut & Style",
        price: "$45+",
        description: "Custom haircut paired with full blowout and signature style.",
      },
      {
        name: "Men's Haircut",
        price: "$20",
        description: "Sharp, classic or contemporary men's haircut and styling.",
      },
    ],
  },
  {
    category: "Color & Highlights",
    icon: Palette,
    items: [
      {
        name: "Hi-Lites - full head",
        price: "$85+",
        description: "Full head dimensional highlights with custom tone balancing.",
      },
      {
        name: "Hi-Lites - partial head Goldwell Topchic",
        price: "$95+",
        description: "Goldwell Topchic partial head highlights for vibrant, targeted dimension.",
      },
      {
        name: "Color Retouch & Color Balancing with Style",
        price: "$70+",
        description: "Root color touch-up and full color balancing finished with custom style.",
      },
      {
        name: "Color Retouch & Color Balancing with Haircut & Style",
        price: "$90+",
        note: "(per section)",
        description: "Complete color retouch, balancing, precision cut, and blowout.",
      },
    ],
  },
  {
    category: "Perms & Treatments",
    icon: Sparkles,
    items: [
      {
        name: "Perm & Style",
        price: "$90",
        description: "Custom permanent wave texture treatment and complete styling.",
      },
    ],
  },
];

export default function ServicesNightList({
  title = "Services & Pricing",
  script = "Goldwell Concept Salon",
  subtitle = "Personalized consultations, precision cuts, custom Goldwell color balancing, and classic styling in Rochester, NY.",
  categories = DEFAULT_CATEGORIES,
  cta,
  ariaLabel = "Salon Services",
}: ServicesNightListProps) {
  return (
    <section aria-label={ariaLabel} className="relative bg-deep text-white py-16 lg:py-24 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto space-y-12">
        {/* Header Section */}
        <div className="text-center space-y-4 max-w-3xl mx-auto">
          {script && (
            <span className="text-xs font-semibold uppercase tracking-widest text-primary block">
              {script}
            </span>
          )}
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-serif font-bold tracking-tight text-white">
            {title}
          </h2>
          {subtitle && (
            <p className="text-lg sm:text-xl text-white/80 font-sans leading-relaxed">
              {subtitle}
            </p>
          )}
        </div>

        {/* Detailed Service Categories Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 pt-2">
          {categories.map((group) => {
            const Icon = group.icon ?? Scissors;
            return (
              <div
                key={group.category}
                className="bg-white/5 border border-white/10 rounded-3xl p-6 sm:p-8 flex flex-col justify-between hover:border-white/20 transition-all shadow-xl backdrop-blur-sm"
              >
                <div>
                  <div className="flex items-center gap-3 pb-6 mb-6 border-b border-white/10">
                    <div className="p-2.5 bg-white/10 text-white rounded-xl">
                      <Icon className="w-5 h-5 text-primary" />
                    </div>
                    <h3 className="text-2xl font-serif font-bold text-white">
                      {group.category}
                    </h3>
                  </div>

                  <ul className="space-y-6">
                    {group.items.map((item) => (
                      <li key={item.name} className="group/item">
                        <div className="flex items-baseline justify-between gap-2">
                          <span className="font-semibold text-white text-base sm:text-lg group-hover/item:text-primary transition-colors">
                            {item.name}
                          </span>
                          <span className="shrink-0 text-lg font-serif font-bold text-primary">
                            {item.price}
                          </span>
                        </div>
                        {item.note && (
                          <span className="text-xs text-white/60 italic block mt-0.5">
                            {item.note}
                          </span>
                        )}
                        {item.description && (
                          <p className="text-xs text-white/70 mt-1 leading-normal">
                            {item.description}
                          </p>
                        )}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            );
          })}
        </div>

        {/* Action / Call to Action buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
          <a
            href="/services"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-white/10 hover:bg-white/20 text-white font-medium transition-colors border border-white/10 text-sm sm:text-base"
          >
            <span>View Full Services Page</span>
            <ArrowRight className="w-4 h-4" />
          </a>
          <a
            href={cta?.href ?? "#contact-plum-form"}
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-primary text-white font-medium hover:bg-primary/90 transition-colors shadow-lg text-sm sm:text-base"
          >
            <Phone className="w-4 h-4" />
            <span>{cta?.text ?? "Book Appointment"}</span>
          </a>
        </div>
      </div>
    </section>
  );
}
