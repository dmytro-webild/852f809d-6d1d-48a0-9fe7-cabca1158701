import ContactPlumForm from "@/components/sections/contact/ContactPlumForm";
import Media from "@/components/kit/Media";

export default function ContactPage() {
  const contactFaqPhoto = "https://storage.googleapis.com/webild/users/user_3MvFCA4ONycQKjM5nCwQ88BBhI0/uploaded-1796334825464-zqpga0pr.webp";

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

      {/* Featured Visual Section */}
      <section className="px-6 py-6 max-w-5xl mx-auto">
        <div className="relative aspect-[16/9] sm:aspect-[21/9] rounded-2xl overflow-hidden shadow-xl border border-border/50">
          <Media
            src={contactFaqPhoto}
            alt="Hair Finale salon photo and styling artwork"
            className="w-full h-full object-cover"
          />
        </div>
      </section>

      <div id="contact-plum-form" data-webild-section="ContactPlumForm" data-webild-section-id="ContactPlumForm-1" data-section="contact-plum-form">
        <ContactPlumForm
          title="Send a message"
          script="Appointments & Info"
          imageSrc={contactFaqPhoto}
          imageAlt="Hair Finale salon photo"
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
