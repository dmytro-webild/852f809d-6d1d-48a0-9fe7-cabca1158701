import ContactPlumForm from "@/components/sections/contact/ContactPlumForm";
import Media from "@/components/kit/Media";

export default function ContactPage() {
  const interiorImg1 = "https://storage.googleapis.com/webild/users/user_3MvFCA4ONycQKjM5nCwQ88BBhI0/uploaded-1796334825464-zqpga0pr.webp";
  const interiorImg2 = "https://storage.googleapis.com/webild/users/user_3MvFCA4ONycQKjM5nCwQ88BBhI0/uploaded-1796336396662-i5rmiaxp.jpg";

  return (
    <div className="pt-24 pb-16">
      <section className="px-6 py-12 max-w-7xl mx-auto text-center">
        <h1 className="text-4xl sm:text-5xl lg:text-6xl font-serif font-bold tracking-tight mb-4 text-foreground">
          Contact Hair Finale
        </h1>
        <p className="text-lg sm:text-xl text-foreground/80 max-w-2xl mx-auto font-sans">
          We look forward to welcoming you to our salon on Ridge Road West. Call or message us to book your consultation.
        </p>
      </section>

      {/* Interior Visual Section */}
      <section className="px-6 py-8 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="relative aspect-[4/3] rounded-2xl overflow-hidden shadow-xl border border-border/50">
            <Media
              src={interiorImg1}
              alt="Hair Finale styling station interior view"
              className="w-full h-full object-cover"
            />
          </div>
          <div className="relative aspect-[4/3] rounded-2xl overflow-hidden shadow-xl border border-border/50">
            <Media
              src={interiorImg2}
              alt="Hair Finale salon interior seating"
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </section>

      <div id="contact-plum-form" data-webild-section="ContactPlumForm" data-webild-section-id="ContactPlumForm-1" data-section="contact-plum-form">
        <ContactPlumForm
          title="Send a message"
          script="Appointments & Info"
          imageSrc={interiorImg1}
          imageAlt="Hair Finale salon interior styling area"
          details={[
            { label: "Phone", value: "(585) 225-3440" },
            { label: "Hours", value: "Tuesday - Saturday (Walk-ins upon availability)" },
            { label: "Location", value: "432 Ridge Road West, Rochester, NY 14615" },
            { label: "Established", value: "1969" }
          ]}
          options={[
            "Haircut consultation",
            "Color treatment",
            "Styling request",
            "Waxing service"
          ]}
          submitText="Send message"
          labels={{
            name: "Name",
            email: "Email",
            enquiry: "Service type",
            message: "Message",
            sending: "Sending...",
            sent: "Sent!",
            error: "Failed to send, try again.",
            thanks: "Thank you, we will reach out soon."
          }}
        />
      </div>
    </div>
  );
}
