import ServicesNightList from "@/components/sections/features/ServicesNightList";
import ContactPlumForm from "@/components/sections/contact/ContactPlumForm";

export default function ServicesPage() {
  const salonInsideImg = "https://storage.googleapis.com/webild/users/user_3MvFCA4ONycQKjM5nCwQ88BBhI0/uploaded-1796336396660-lghouffi.jpg";

  const servicesList = [
    {
      name: "Shampoo & Set",
      price: "$30",
      description: "Classic shampoo, deep conditioning treatment, and set for soft, elegant volume.",
      imageSrc: salonInsideImg,
      imageAlt: "Inside of Hair Finale salon"
    },
    {
      name: "Blow & Style",
      price: "$30",
      description: "Professional blow dry and tailored finishing style for any occasion.",
      imageSrc: salonInsideImg,
      imageAlt: "Inside of Hair Finale salon"
    },
    {
      name: "Haircut",
      price: "$35+",
      note: "(pending length)",
      description: "Precision hair cut customized to your hair length and structure.",
      imageSrc: salonInsideImg,
      imageAlt: "Inside of Hair Finale salon"
    },
    {
      name: "Haircut & Style",
      price: "$45+",
      description: "Custom haircut paired with a full blowout and signature style.",
      imageSrc: salonInsideImg,
      imageAlt: "Inside of Hair Finale salon"
    },
    {
      name: "Men's Haircut",
      price: "$20",
      description: "Sharp, classic or contemporary men's haircut and styling.",
      imageSrc: salonInsideImg,
      imageAlt: "Inside of Hair Finale salon"
    },
    {
      name: "Perm & Style",
      price: "$90",
      description: "Custom permanent wave texture treatment and complete styling.",
      imageSrc: salonInsideImg,
      imageAlt: "Inside of Hair Finale salon"
    },
    {
      name: "Hi-Lites - full head",
      price: "$85+",
      description: "Full head dimensional highlights with custom tone balancing.",
      imageSrc: salonInsideImg,
      imageAlt: "Inside of Hair Finale salon"
    },
    {
      name: "Hi-Lites - partial head Goldwell Topchic",
      price: "$95+",
      description: "Goldwell Topchic partial head highlights for vibrant, targeted color and dimension.",
      imageSrc: salonInsideImg,
      imageAlt: "Inside of Hair Finale salon"
    },
    {
      name: "Color Retouch & Color Balancing with Style",
      price: "$70+",
      description: "Root color retouching and color balancing finished with professional styling.",
      imageSrc: salonInsideImg,
      imageAlt: "Inside of Hair Finale salon"
    },
    {
      name: "Color Retouch & Color Balancing with Haircut & Style",
      price: "$90+",
      note: "(per section)",
      description: "Complete color retouch, color balancing, custom haircut, and finished style.",
      imageSrc: salonInsideImg,
      imageAlt: "Inside of Hair Finale salon"
    }
  ];

  return (
    <div className="min-h-screen bg-deep text-white pt-24 pb-16">
      <section className="px-6 py-12 max-w-7xl mx-auto text-center">
        <span className="inline-block px-4 py-1.5 rounded-full bg-white/10 text-white font-semibold text-xs sm:text-sm uppercase tracking-[0.2em] mb-4 border border-white/20">
          Goldwell Concept Salon
        </span>
        <h1 className="text-4xl sm:text-5xl lg:text-6xl font-serif font-bold tracking-tight mb-4 text-white">
          Salon Services & Pricing
        </h1>
        <p className="text-lg sm:text-xl text-white/90 max-w-2xl mx-auto font-sans">
          Custom haircutting, Goldwell dimensional coloring, styling, and texture treatments tailored for your signature look.
        </p>
        <p className="mt-2 text-sm text-white/80 font-sans">
          Email: <a href="mailto:hairfanale@gmail.com" className="hover:text-accent underline transition-colors text-white">hairfanale@gmail.com</a> | Call: <span className="text-white">(585) 225-3440</span>
        </p>
      </section>

      {/* Business Hours */}
      <section className="px-6 py-4 max-w-4xl mx-auto">
        <div className="p-6 sm:p-8 rounded-2xl bg-zinc-900/90 border border-white/20 shadow-xl text-center">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs font-semibold uppercase tracking-wider mb-3">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
            Business Hours
          </div>
          <h2 className="text-2xl sm:text-3xl font-serif font-bold text-white mb-6">
            Salon Hours
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="p-4 rounded-xl bg-white/5 border border-white/10 flex flex-col items-center justify-center">
              <span className="text-xs uppercase tracking-widest text-white/70 font-semibold mb-1">Tuesday</span>
              <span className="text-base font-bold text-white">9 am – 7 pm</span>
            </div>
            <div className="p-4 rounded-xl bg-white/5 border border-white/10 flex flex-col items-center justify-center">
              <span className="text-xs uppercase tracking-widest text-white/70 font-semibold mb-1">Wednesday</span>
              <span className="text-base font-bold text-white">9 am – 4 pm</span>
            </div>
            <div className="p-4 rounded-xl bg-white/5 border border-white/10 flex flex-col items-center justify-center">
              <span className="text-xs uppercase tracking-widest text-white/70 font-semibold mb-1">Thursday</span>
              <span className="text-base font-bold text-white">9 am – 7 pm</span>
            </div>
            <div className="p-4 rounded-xl bg-white/5 border border-white/10 flex flex-col items-center justify-center">
              <span className="text-xs uppercase tracking-widest text-white/70 font-semibold mb-1">Friday</span>
              <span className="text-base font-bold text-white">9 am – 4 pm</span>
            </div>
          </div>
          <p className="mt-4 text-xs sm:text-sm text-white/60 font-sans">
            Saturday – Monday: Closed
          </p>
        </div>
      </section>

      {/* Full Menu Grid */}
      <section className="px-6 py-8 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-6">
          {servicesList.map((service, index) => (
            <div
              key={index}
              className="p-6 rounded-2xl bg-zinc-900/90 border border-white/15 shadow-xl hover:border-white/30 transition-all flex flex-col justify-between text-white"
            >
              <div>
                <div className="flex justify-between items-start gap-4 mb-2">
                  <h3 className="text-xl font-serif font-bold text-white">
                    {service.name}
                  </h3>
                  <div className="text-right">
                    <span className="text-xl font-bold text-white whitespace-nowrap">
                      {service.price}
                    </span>
                    {service.note && (
                      <span className="block text-xs text-white/70 whitespace-nowrap">
                        {service.note}
                      </span>
                    )}
                  </div>
                </div>
                <p className="text-sm text-white/85 font-sans">
                  {service.description}
                </p>
              </div>
            </div>
          ))}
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
          imageSrc={salonInsideImg}
          imageAlt="Inside of Hair Finale salon"
          details={[
            { label: "Phone", value: "(585) 225-3440" },
            { label: "Hours", value: "Tue & Thu 9am-7pm | Wed & Fri 9am-4pm" },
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
