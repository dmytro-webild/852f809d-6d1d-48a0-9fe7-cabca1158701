import TestimonialPhotoQuote from "@/components/sections/testimonial/TestimonialPhotoQuote";
import ContactPlumForm from "@/components/sections/contact/ContactPlumForm";
import Media from "@/components/kit/Media";

export default function TestimonialsPage() {
  const interiorImg1 = "https://storage.googleapis.com/webild/users/user_3MvFCA4ONycQKjM5nCwQ88BBhI0/uploaded-1796334825464-zqpga0pr.webp";
  const interiorImg2 = "https://storage.googleapis.com/webild/users/user_3MvFCA4ONycQKjM5nCwQ88BBhI0/uploaded-1796334825464-zqpga0pr.webp";
  const logoUrl = "https://storage.googleapis.com/webild/users/user_3MvFCA4ONycQKjM5nCwQ88BBhI0/uploaded-1796337525376-wtrb1kd0.png";

  return (
    <div className="pt-24 pb-16">
      <section className="px-6 py-12 max-w-7xl mx-auto text-center">
        <h1 className="text-4xl sm:text-5xl lg:text-6xl font-serif font-bold tracking-tight mb-4 text-foreground">
          Client Stories & Reviews
        </h1>
        <p className="text-lg sm:text-xl text-foreground/80 max-w-2xl mx-auto font-sans">
          Read what our Rochester community has to say about their experiences at Hair Finale.
        </p>
      </section>

      <div id="testimonial" data-webild-section="TestimonialPhotoQuote" data-webild-section-id="TestimonialPhotoQuote-1" data-section="testimonial">
        <TestimonialPhotoQuote
          logoSrc={logoUrl}
          imageSrc={interiorImg2}
          imageAlt="Hair Finale interior salon view"
          items={[
            {
              quote: "The balayage service transformed my hair while keeping it healthy. Geraldine is so attentive.",
              name: "Hannah Webb",
              role: "Color Client"
            },
            {
              quote: "Every precision cut leaves my hair looking sharp and weightless. The calm salon atmosphere is unmatched.",
              name: "Owen Hughes",
              role: "Regular Client"
            },
            {
              quote: "I've been going to Hair Finale for years. The attention to detail and personalized advice make every visit special.",
              name: "Sarah Jenkins",
              role: "Styling Client"
            }
          ]}
        />
      </div>

      <section className="px-6 py-16 max-w-7xl mx-auto">
        <div className="bg-card border border-border rounded-3xl p-8 sm:p-12 grid grid-cols-1 md:grid-cols-2 gap-8 items-center shadow-lg">
          <div className="space-y-4">
            <span className="text-xs font-semibold uppercase tracking-widest text-primary">Atmosphere & Craft</span>
            <h2 className="text-3xl font-serif font-bold text-foreground">
              Experience the Salon Ambience Yourself
            </h2>
            <p className="text-foreground/80 leading-relaxed">
              Step inside our bright, comfortable Rochester salon. Relax with a complimentary consultation and enjoy master hair care designed around your personality.
            </p>
          </div>
          <div className="relative aspect-[16/10] rounded-2xl overflow-hidden shadow-md">
            <Media
              src={interiorImg1}
              alt="Hair Finale interior salon environment"
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </section>

      <div id="contact-plum-form" data-webild-section="ContactPlumForm" data-webild-section-id="ContactPlumForm-1" data-section="contact-plum-form">
        <ContactPlumForm
          title="Schedule your visit"
          script="Book Now"
          imageSrc={interiorImg1}
          imageAlt="Hair Finale interior styling station"
          details={[
            { label: "Phone", value: "(585) 225-3440" },
            { label: "Hours", value: "Tuesday 9 am - 7 pm, Wednesday 9 am - 4 pm, Thursday 9 am - 7 pm, Friday 9 am - 4 pm" },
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
