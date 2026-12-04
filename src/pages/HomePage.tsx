import HeroArchPoster from "@/components/sections/hero/HeroArchPoster";
import ServicesNightList from "@/components/sections/features/ServicesNightList";
import TeamFramedPortraits from "@/components/sections/team/TeamFramedPortraits";
import TestimonialPhotoQuote from "@/components/sections/testimonial/TestimonialPhotoQuote";
import MetricsPlusCount from "@/components/sections/metrics/MetricsPlusCount";
import FaqPlusAccordion from "@/components/sections/faq/FaqPlusAccordion";
import ContactPlumForm from "@/components/sections/contact/ContactPlumForm";

export default function HomePage() {
  const portraitImg = "https://storage.googleapis.com/webild/users/user_3MvFCA4ONycQKjM5nCwQ88BBhI0/uploaded-1796341798242-19m4jl0b.jpg";
  const storefrontImg = "https://storage.googleapis.com/webild/users/user_3MvFCA4ONycQKjM5nCwQ88BBhI0/uploaded-1796334825464-zqpga0pr.webp";
  const interiorImg1 = "https://storage.googleapis.com/webild/users/user_3MvFCA4ONycQKjM5nCwQ88BBhI0/uploaded-1796334825464-zqpga0pr.webp";
  const interiorImg2 = "https://storage.googleapis.com/webild/users/user_3MvFCA4ONycQKjM5nCwQ88BBhI0/uploaded-1796336396662-i5rmiaxp.jpg";
  const logoUrl = "https://storage.googleapis.com/webild/users/user_3MvFCA4ONycQKjM5nCwQ88BBhI0/uploaded-1796337525376-wtrb1kd0.png";
  const contactFaqPhoto = "https://storage.googleapis.com/webild/users/user_3MvFCA4ONycQKjM5nCwQ88BBhI0/uploaded-1796334825464-zqpga0pr.webp";

  return (
    <>
      <div id="hero" data-webild-section="HeroArchPoster" data-webild-section-id="HeroArchPoster-1" data-section="hero" className="contents" data-scene>
        <HeroArchPoster
          title=""
          logoSrc={logoUrl}
          subtitle="Goldwell Concept Salon"
          script="Rochester"
          labelLeft="Precision Cuts"
          labelRight="Custom Color"
          marquee={[
            "Est. 1969",
            "Expert Cuts",
            "Custom Color",
            "Luxury Care"
          ]}
          imageSrc={storefrontImg}
          imageAlt="The Hair Finale storefront in Rochester, NY"
          cta={{
            text: "Call to Book",
            href: "#contact-plum-form"
          }}
        />
      </div>

      <div id="services" data-webild-section="ServicesNightList" data-webild-section-id="ServicesNightList-1" data-section="services" data-scene>
        <ServicesNightList
          items={[
            {
              title: "Shampoo & Set — $30",
              description: "$30 — Classic shampoo, conditioning treatment, and set for soft, elegant volume.",
              imageSrc: interiorImg1,
              imageAlt: "Shampoo & Set at Hair Finale"
            },
            {
              title: "Blow & Style — $30",
              description: "$30 — Professional blow dry and tailored finishing style for any occasion.",
              imageSrc: interiorImg2,
              imageAlt: "Blow & Style at Hair Finale"
            },
            {
              title: "Haircut — $35+",
              description: "$35+ (pending length) — Precision hair cut customized to your hair length and texture.",
              imageSrc: interiorImg1,
              imageAlt: "Haircut at Hair Finale"
            },
            {
              title: "Haircut & Style — $45+",
              description: "$45+ — Custom haircut paired with full blowout and signature style.",
              imageSrc: interiorImg2,
              imageAlt: "Haircut & Style at Hair Finale"
            },
            {
              title: "Men's Haircut — $20",
              description: "$20 — Sharp, classic or contemporary men's haircut and styling.",
              imageSrc: interiorImg1,
              imageAlt: "Men's Haircut at Hair Finale"
            },
            {
              title: "Perm & Style — $90",
              description: "$90 — Custom permanent wave texture treatment and complete styling.",
              imageSrc: interiorImg2,
              imageAlt: "Perm & Style at Hair Finale"
            },
            {
              title: "Hi-Lites - Full Head — $85+",
              description: "$85+ — Full head dimensional highlights with custom tone balancing.",
              imageSrc: interiorImg1,
              imageAlt: "Full Head Hi-Lites at Hair Finale"
            },
            {
              title: "Hi-Lites - Partial Head — $95+",
              description: "$95+ — Goldwell Topchic partial head highlights for vibrant, targeted dimension.",
              imageSrc: interiorImg2,
              imageAlt: "Goldwell Topchic Partial Head Hi-Lites at Hair Finale"
            },
            {
              title: "Color Retouch w/ Style — $70+",
              description: "$70+ — Color Retouch & Color Balancing with Style.",
              imageSrc: interiorImg1,
              imageAlt: "Color Retouch & Color Balancing with Style at Hair Finale"
            },
            {
              title: "Color Retouch w/ Cut & Style — $90+",
              description: "$90+ (per section) — Color Retouch & Color Balancing with Haircut & Style.",
              imageSrc: interiorImg2,
              imageAlt: "Color Retouch & Color Balancing with Haircut & Style at Hair Finale"
            }
          ]}
          cta={{
            text: "Contact salon",
            href: "#contact-plum-form"
          }}
        />
      </div>

      <div id="team-framed-portraits" data-webild-section="TeamFramedPortraits" data-webild-section-id="TeamFramedPortraits-1" data-section="team-framed-portraits">
        <TeamFramedPortraits
          title="Crafted hands, individual focus"
          logoSrc="https://storage.googleapis.com/webild/users/user_3MvFCA4ONycQKjM5nCwQ88BBhI0/uploaded-1796337844550-ec83quyc.png"
          subtitle="Goldwell Concept Salon"
          email="hairfanale@gmail.com"
          script="Stylist"
          items={[
            {
              name: "Geraldine Fanale",
              role: "Master Stylist & Owner",
              imageSrc: portraitImg,
              imageAlt: "Geraldine Fanale inside Hair Finale salon",
              imageClassName: "object-top"
            }
          ]}
        />
      </div>

      <div id="testimonial" data-webild-section="TestimonialPhotoQuote" data-webild-section-id="TestimonialPhotoQuote-1" data-section="testimonial" data-scene>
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
            }
          ]}
        />
      </div>

      <div id="metrics-plus-count" data-webild-section="MetricsPlusCount" data-webild-section-id="MetricsPlusCount-1" data-section="metrics-plus-count">
        <MetricsPlusCount
          title="Dedicated to Quality"
          ariaLabel="Hair Finale metrics and statistics"
          items={[
            {
              value: 50,
              suffix: "+",
              label: "Years in Rochester (Est. 1969)"
            },
            {
              value: 3400,
              suffix: "+",
              label: "Client appointments"
            },
            {
              value: 4.9,
              label: "Average review score"
            }
          ]}
        />
      </div>

      <div id="faq-plus-accordion" data-webild-section="FaqPlusAccordion" data-webild-section-id="FaqPlusAccordion-1" data-section="faq-plus-accordion">
        <FaqPlusAccordion
          title="Before your appointment"
          script="HELP & FAQ"
          items={[
            {
              title: "HOW DO I RESERVE AN APPOINTMENT?",
              description: "Call our Rochester salon at (585) 225-3440 or email hairfanale@gmail.com to schedule your preferred date and time."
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
              description: "Hair Finale is open Tuesday 9 am - 7 pm, Wednesday 9 am - 4 pm, Thursday 9 am - 7 pm, and Friday 9 am - 4 pm. We offer haircutting, styling, coloring, and waxing services."
            },
            {
              title: "WHAT STYLING PRODUCTS DO YOU USE?",
              description: "We stock premium professional haircare and styling products to protect color-treated hair and maintain health."
            }
          ]}
          cta={{
            text: "Contact Our Salon",
            href: "#contact-plum-form"
          }}
          ariaLabel="Frequently Asked Questions"
        />
      </div>

      <div id="contact-plum-form" data-webild-section="ContactPlumForm" data-webild-section-id="ContactPlumForm-1" data-section="contact-plum-form">
        <ContactPlumForm
          title="Book your visit"
          script="Contact"
          imageSrc={contactFaqPhoto}
          imageAlt="Hair Finale salon photo"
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
    </>
  );
}
