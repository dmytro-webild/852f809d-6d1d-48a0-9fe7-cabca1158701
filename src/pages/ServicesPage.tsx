import ServicesNightList from "@/components/sections/features/ServicesNightList";
import ContactPlumForm from "@/components/sections/contact/ContactPlumForm";
import Media from "@/components/kit/Media";

export default function ServicesPage() {
  const interiorImg1 = "https://storage.googleapis.com/webild/users/user_3MvFCA4ONycQKjM5nCwQ88BBhI0/uploaded-1796334825464-zqpga0pr.webp";
  const interiorImg2 = "https://storage.googleapis.com/webild/users/user_3MvFCA4ONycQKjM5nCwQ88BBhI0/uploaded-1796336396662-i5rmiaxp.jpg";

  const servicesList = [
    {
      name: "Shampoo & Set",
      price: "$30",
      description: "Classic shampoo, deep conditioning treatment, and set for soft, elegant volume.",
      imageSrc: interiorImg1,
      imageAlt: "Shampoo & Set at Hair Finale"
    },
    {
      name: "Blow & Style",
      price: "$30",
      description: "Professional blow dry and tailored finishing style for any occasion.",
      imageSrc: interiorImg2,
      imageAlt: "Blow & Style at Hair Finale"
    },
    {
      name: "Haircut",
      price: "$35+",
      note: "(pending length)",
      description: "Precision hair cut customized to your hair length and structure.",
      imageSrc: interiorImg1,
      imageAlt: "Haircut at Hair Finale"
    },
    {
      name: "Haircut & Style",
      price: "$45+",
      description: "Custom haircut paired with a full blowout and signature style.",
      imageSrc: interiorImg2,
      imageAlt: "Haircut & Style at Hair Finale"
    },
    {
      name: "Men's Haircut",
      price: "$20",
      description: "Sharp, classic or contemporary men's haircut and styling.",
      imageSrc: interiorImg1,
      imageAlt: "Men's Haircut at Hair Finale"
    },
    {
      name: "Perm & Style",
      price: "$90",
      description: "Custom permanent wave texture treatment and complete styling.",
      imageSrc: interiorImg2,
      imageAlt: "Perm & Style at Hair Finale"
    },
    {
      name: "Hi-Lites - full head",
      price: "$85+",
      description: "Full head dimensional highlights with custom tone balancing.",
      imageSrc: interiorImg1,
      imageAlt: "Full Head Hi-Lites at Hair Finale"
    },
    {
      name: "Hi-Lites - partial head Goldwell Topchic",
      price: "$95+",
      description: "Goldwell Topchic partial head highlights for vibrant, targeted color and dimension.",
      imageSrc: interiorImg2,
      imageAlt: "Goldwell Topchic Partial Head Hi-Lites at Hair Finale"
    },
    {
      name: "Color Retouch & Color Balancing with Style",
      price: "$70+",
      description: "Root color retouching and color balancing finished with professional styling.",
      imageSrc: interiorImg1,
      imageAlt: "Color Retouch & Color Balancing with Style at Hair Finale"
    },
    {
      name: "Color Retouch & Color Balancing with Haircut & Style",
      price: "$90+",
      note: "(per section)",
      description: "Complete color retouch, color balancing, custom haircut, and finished style.",
      imageSrc: interiorImg2,
      imageAlt: "Color Retouch & Color Balancing with Haircut & Style at Hair Finale"
    }
  ];

  return (
    <div className="pt-24 pb-16">
      <section className="px-6 py-12 max-w-7xl mx-auto text-center">
        <span className="inline-block px-4 py-1.5 rounded-full bg-accent/10 text-accent font-semibold text-xs sm:text-sm uppercase tracking-[0.2em] mb-4">
          Goldwell Concept Salon
        </span>
        <h1 className="text-4xl sm:text-5xl lg:text-6xl font-serif font-bold tracking-tight mb-4 text-foreground">
          Salon Services & Pricing
        </h1>
        <p className="text-lg sm:text-xl text-foreground/80 max-w-2xl mx-auto font-sans">
          Custom haircutting, Goldwell dimensional coloring, styling, and texture treatments tailored for your signature look.
        </p>
        <p className="mt-2 text-sm text-muted-foreground font-sans">
          Email: <a href="mailto:hairfanale@gmail.com" className="hover:text-accent underline transition-colors">hairfanale@gmail.com</a> | Call: (585) 225-3440
        </p>
      </section>

      {/* Full Menu Grid */}
      <section className="px-6 py-8 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-6">
          {servicesList.map((service, index) => (
            <div
              key={index}
              className="p-6 rounded-2xl bg-card border border-border shadow-md hover:shadow-lg transition-shadow flex flex-col justify-between"
            >
              <div>
                <div className="flex justify-between items-start gap-4 mb-2">
                  <h3 className="text-xl font-serif font-bold text-foreground">
                    {service.name}
                  </h3>
                  <div className="text-right">
                    <span className="text-xl font-bold text-accent whitespace-nowrap">
                      {service.price}
                    </span>
                    {service.note && (
                      <span className="block text-xs text-muted-foreground whitespace-nowrap">
                        {service.note}
                      </span>
                    )}
                  </div>
                </div>
                <p className="text-sm text-foreground/70 font-sans">
                  {service.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Interior Gallery Highlights */}
      <section className="px-6 py-8 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="relative aspect-[4/3] rounded-2xl overflow-hidden shadow-xl border border-border/50">
            <Media
              src={interiorImg1}
              alt="Hair Finale styling station interior view"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent flex items-end p-6">
              <span className="text-white font-medium text-lg">Styling Stations & Mirrors</span>
            </div>
          </div>
          <div className="relative aspect-[4/3] rounded-2xl overflow-hidden shadow-xl border border-border/50">
            <Media
              src={interiorImg2}
              alt="Hair Finale seating lounge and interior view"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent flex items-end p-6">
              <span className="text-white font-medium text-lg">Lounge & Waiting Area</span>
            </div>
          </div>
        </div>
      </section>

      <div id="services" data-webild-section="ServicesNightList" data-webild-section-id="ServicesNightList-1" data-section="services">
        <ServicesNightList
          items={servicesList.map((s) => ({
            title: `${s.name} — ${s.price}`,
            description: `${s.price} ${s.note ? s.note + " " : ""}— ${s.description}`,
            imageSrc: s.imageSrc,
            imageAlt: s.imageAlt
          }))}
          cta={{
            text: "Book Your Visit",
            href: "/contact"
          }}
        />
      </div>

      <div id="contact-plum-form" data-webild-section="ContactPlumForm" data-webild-section-id="ContactPlumForm-1" data-section="contact-plum-form">
        <ContactPlumForm
          title="Reserve your appointment"
          script="Contact"
          imageSrc={interiorImg2}
          imageAlt="Hair Finale interior seating lounge"
          details={[
            { label: "Phone", value: "(585) 225-3440" },
            { label: "Hours", value: "Tuesday - Saturday" },
            { label: "Location", value: "432 Ridge Road West, Rochester, NY" },
            { label: "Established", value: "1969" }
          ]}
          options={[
            "Haircut consultation",
            "Color treatment",
            "Styling request",
            "Waxing service"
          ]}
          submitText="Send message"
        />
      </div>
    </div>
  );
}
