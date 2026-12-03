import FaqPlusAccordion from "@/components/sections/faq/FaqPlusAccordion";
import ContactPlumForm from "@/components/sections/contact/ContactPlumForm";
import Media from "@/components/kit/Media";

export default function FaqPage() {
  const interiorImg1 = "https://storage.googleapis.com/webild/users/user_3MvFCA4ONycQKjM5nCwQ88BBhI0/uploaded-1796334825464-zqpga0pr.webp";
  const interiorImg2 = "https://storage.googleapis.com/webild/users/user_3MvFCA4ONycQKjM5nCwQ88BBhI0/uploaded-1796336396662-i5rmiaxp.jpg";

  return (
    <div className="pt-24 pb-16">
      <section className="px-6 py-12 max-w-7xl mx-auto text-center">
        <h1 className="text-4xl sm:text-5xl lg:text-6xl font-serif font-bold tracking-tight mb-4 text-foreground">
          Frequently Asked Questions
        </h1>
        <p className="text-lg sm:text-xl text-foreground/80 max-w-2xl mx-auto font-sans">
          Everything you need to know about booking, services, location, and preparing for your visit to Hair Finale.
        </p>
      </section>

      {/* Salon Interior Visual Header */}
      <section className="px-6 py-6 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="relative aspect-[16/9] rounded-2xl overflow-hidden shadow-md">
            <Media
              src={interiorImg1}
              alt="Hair Finale styling stations"
              className="w-full h-full object-cover"
            />
          </div>
          <div className="relative aspect-[16/9] rounded-2xl overflow-hidden shadow-md">
            <Media
              src={interiorImg2}
              alt="Hair Finale salon waiting area"
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </section>

      <div id="faq-plus-accordion" data-webild-section="FaqPlusAccordion" data-webild-section-id="FaqPlusAccordion-1" data-section="faq-plus-accordion">
        <FaqPlusAccordion
          title="Before your appointment"
          script="HELP & FAQ"
          items={[
            {
              title: "HOW DO I RESERVE AN APPOINTMENT?",
              description: "Call our Rochester salon at (585) 225-3440 or send an email through our contact form to schedule your preferred date and time."
            },
            {
              title: "WHERE IS HAIR FINALE LOCATED?",
              description: "We are located at 432 Ridge Road West in Rochester, NY, featuring dedicated parking spaces right out front for your convenience."
            },
            {
              title: "DO YOU ACCEPT WALK-INS?",
              description: "Walk-ins are welcome upon availability! For guaranteed times, we recommend calling ahead at (585) 225-3440."
            },
            {
              title: "WHAT ARE YOUR OPERATING HOURS?",
              description: "Hair Finale is open Tuesday through Saturday. We offer haircutting, styling, coloring, and waxing services."
            },
            {
              title: "WHAT STYLING PRODUCTS DO YOU USE?",
              description: "We stock premium professional haircare and styling products to protect color-treated hair and maintain health."
            }
          ]}
          cta={{
            text: "Contact Our Salon",
            href: "/contact"
          }}
          ariaLabel="Frequently Asked Questions"
        />
      </div>

      <div id="contact-plum-form" data-webild-section="ContactPlumForm" data-webild-section-id="ContactPlumForm-1" data-section="contact-plum-form">
        <ContactPlumForm
          title="Have additional questions?"
          script="Get in touch"
          imageSrc={interiorImg2}
          imageAlt="Hair Finale salon seating interior"
          details={[
            { label: "Phone", value: "(585) 225-3440" },
            { label: "Hours", value: "Tuesday - Saturday" },
            { label: "Location", value: "432 Ridge Road West, Rochester, NY" },
            { label: "Established", value: "1969" }
          ]}
          options={[
            "General inquiry",
            "Haircut consultation",
            "Color treatment",
            "Waxing service"
          ]}
          submitText="Send message"
        />
      </div>
    </div>
  );
}
