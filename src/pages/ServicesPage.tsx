import Media from "@/components/kit/Media";
import { Scissors, Palette, Sparkles, Phone } from "lucide-react";
import ContactPlumForm from "@/components/sections/contact/ContactPlumForm";

interface ServiceItem {
  name: string;
  price: string;
  note?: string;
  description?: string;
}

interface ServiceCategory {
  category: string;
  icon: typeof Scissors;
  items: ServiceItem[];
}

const serviceCategories: ServiceCategory[] = [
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

export default function ServicesPage() {
  const salonInsideImg =
    "https://storage.googleapis.com/webild/users/user_3MvFCA4ONycQKjM5nCwQ88BBhI0/uploaded-1796336396660-lghouffi.jpg";

  return (
    <div className="min-h-screen bg-deep text-white pt-24 pb-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto space-y-12">
        {/* Header Section */}
        <div className="text-center space-y-4 max-w-3xl mx-auto pt-6">
          <span className="text-xs font-semibold uppercase tracking-widest text-primary block">
            Goldwell Concept Salon
          </span>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-serif font-bold tracking-tight text-white">
            Services & Pricing
          </h1>
          <p className="text-lg sm:text-xl text-white/80 font-sans leading-relaxed">
            Personalized consultations, precision cuts, custom Goldwell color balancing, and classic styling in Rochester, NY.
          </p>
        </div>

        {/* Interior Photo & Highlight Banner */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          <div className="lg:col-span-5 relative rounded-3xl overflow-hidden shadow-2xl border border-white/10 min-h-[320px] lg:min-h-[450px]">
            <Media
              src={salonInsideImg}
              alt="Inside of Hair Finale salon"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent flex flex-col justify-end p-6 sm:p-8">
              <span className="text-xs uppercase tracking-widest font-semibold text-primary">
                Hair Finale Atmosphere
              </span>
              <h2 className="text-2xl sm:text-3xl font-serif font-bold text-white mt-1">
                Serene, Modern & Inviting
              </h2>
              <p className="text-sm text-white/80 mt-2">
                Located at 432 Ridge Road West, Rochester, NY. Call (585) 225-3440 to reserve your appointment.
              </p>
            </div>
          </div>

          {/* Quick Booking & Information Card */}
          <div className="lg:col-span-7 bg-white/5 border border-white/10 rounded-3xl p-6 sm:p-8 flex flex-col justify-between backdrop-blur-sm">
            <div>
              <div className="flex items-center gap-3 mb-4">
                <div className="p-3 bg-primary/20 text-primary rounded-full">
                  <Scissors className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="text-xl sm:text-2xl font-serif font-bold text-white">
                    Salon Service Menu
                  </h3>
                  <p className="text-sm text-white/60">
                    All prices subject to consultation based on hair density and length.
                  </p>
                </div>
              </div>

              <p className="text-white/80 text-base leading-relaxed mb-6">
                Our master stylists utilize premium Goldwell products to ensure vibrant color retention, high shine, and healthy hair texture with every service.
              </p>
            </div>

            <div className="pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4">
              <div className="text-center sm:text-left">
                <span className="text-xs text-white/50 uppercase tracking-wider block">Ready to book?</span>
                <span className="text-lg font-serif font-bold text-white">(585) 225-3440</span>
              </div>
              <a
                href="#services-contact"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-primary text-white font-medium hover:bg-primary/90 transition-colors shadow-lg"
              >
                <Phone className="w-4 h-4" />
                <span>Book Appointment</span>
              </a>
            </div>
          </div>
        </div>

        {/* Detailed Service Categories Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 pt-4">
          {serviceCategories.map((group) => {
            const Icon = group.icon;
            return (
              <div
                key={group.category}
                className="bg-white/5 border border-white/10 rounded-3xl p-6 sm:p-8 flex flex-col justify-between hover:border-white/20 transition-all shadow-xl"
              >
                <div>
                  <div className="flex items-center gap-3 pb-6 mb-6 border-b border-white/10">
                    <div className="p-2.5 bg-white/10 text-white rounded-xl">
                      <Icon className="w-5 h-5 text-primary" />
                    </div>
                    <h2 className="text-2xl font-serif font-bold text-white">
                      {group.category}
                    </h2>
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

        {/* Contact Section */}
        <div
          id="services-contact"
          data-webild-section="ContactPlumForm"
          data-webild-section-id="ContactPlumForm-1"
          data-section="contact-plum-form"
          className="rounded-3xl border border-white/10 overflow-hidden shadow-2xl pt-2"
        >
          <ContactPlumForm
            title="Book Your Appointment"
            script="Direct Consultation"
            imageSrc={salonInsideImg}
            imageAlt="Hair Finale salon interior"
            details={[
              { label: "Phone", value: "(585) 225-3440" },
              { label: "Hours", value: "Tuesday 9 am - 7 pm, Wednesday 9 am - 4 pm, Thursday 9 am - 7 pm, Friday 9 am - 4 pm" },
              { label: "Location", value: "432 Ridge Road West, Rochester, NY 14615" },
              { label: "Established", value: "1969" }
            ]}
            options={[
              "Haircut & Styling",
              "Color Retouch & Balancing",
              "Full or Partial Highlights",
              "Perm & Texture Treatment",
              "General Consultation"
            ]}
            submitText="Send Request"
            labels={{
              name: "Name",
              email: "Email",
              enquiry: "Service Requested",
              message: "Message or Preferred Date/Time",
              sending: "Sending...",
              sent: "Sent!",
              error: "Failed to send, try again.",
              thanks: "Thank you, we will reach out soon to confirm your appointment."
            }}
          />
        </div>
      </div>
    </div>
  );
}
