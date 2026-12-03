import ServicesNightList from "@/components/sections/features/ServicesNightList";
import ContactPlumForm from "@/components/sections/contact/ContactPlumForm";
import Media from "@/components/kit/Media";

export default function ServicesPage() {
  const interiorImg1 = "https://storage.googleapis.com/webild/users/user_3MvFCA4ONycQKjM5nCwQ88BBhI0/uploaded-1796339055913-gpuvxicl.jpg";
  const interiorImg2 = "https://storage.googleapis.com/webild/users/user_3MvFCA4ONycQKjM5nCwQ88BBhI0/uploaded-1796336396662-i5rmiaxp.jpg";

  return (
    <div className="pt-24 pb-16">
      <section className="px-6 py-12 max-w-7xl mx-auto text-center">
        <h1 className="text-4xl sm:text-5xl lg:text-6xl font-serif font-bold tracking-tight mb-4 text-foreground">
          Salon Services & Pricing
        </h1>
        <p className="text-lg sm:text-xl text-foreground/80 max-w-2xl mx-auto font-sans">
          Custom haircutting, dimensional coloring, blowouts, and brow treatments tailored for your signature look.
        </p>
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
          items={[
            {
              title: "Precision cuts",
              description: "Tailored haircuts designed around your structure and style. From $65.",
              imageSrc: interiorImg1,
              imageAlt: "Hair Finale salon interior styling station"
            },
            {
              title: "Color mastery",
              description: "Hand-painted balayage, subtle grey coverage, and rich tones. From $120.",
              imageSrc: interiorImg2,
              imageAlt: "Hair Finale salon interior seating and color area"
            },
            {
              title: "Hair treatments",
              description: "Intense moisture masks and keratin smoothing for soft hair. From $45.",
              imageSrc: interiorImg1,
              imageAlt: "Hair Finale salon interior styling station"
            },
            {
              title: "Blowout and style",
              description: "Professional blowouts and custom evening styling for any occasion.",
              imageSrc: interiorImg2,
              imageAlt: "Hair Finale salon interior seating and color area"
            },
            {
              title: "Waxing & treatments",
              description: "Professional waxing services and scalp treatments available Tuesday thru Saturday.",
              imageSrc: interiorImg1,
              imageAlt: "Hair Finale salon interior styling station"
            }
          ]}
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
