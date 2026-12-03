import HeroArchPoster from "@/components/sections/hero/HeroArchPoster";
import ServicesNightList from "@/components/sections/features/ServicesNightList";
import TeamFramedPortraits from "@/components/sections/team/TeamFramedPortraits";
import TestimonialPhotoQuote from "@/components/sections/testimonial/TestimonialPhotoQuote";
import MetricsPlusCount from "@/components/sections/metrics/MetricsPlusCount";
import FaqPlusAccordion from "@/components/sections/faq/FaqPlusAccordion";
import ContactPlumForm from "@/components/sections/contact/ContactPlumForm";

export default function HomePage() {
  return (
    <>
      <div id="hero" data-webild-section="HeroArchPoster" data-webild-section-id="HeroArchPoster-1" data-section="hero" className="contents" data-scene>
        <HeroArchPoster
          title="Hair Finale"
          script="Rochester"
          labelLeft="Precision Cuts"
          labelRight="Custom Color"
          marquee={[
            "Expert Cuts",
            "Custom Color",
            "Luxury Care"
          ]}
          imageSrc="https://img.b2bpic.net/free-photo/tools-profession-hairdresser_23-2150668439.jpg"
          imageAlt="professional hair salon equipment"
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
              title: "Precision cuts",
              description: "Tailored haircuts designed around your structure and style. From $65.",
              imageSrc: "https://img.b2bpic.net/free-photo/barber-makes-clean-sectioning-before-cuttin-man-s-hair_1304-2759.jpg",
              imageAlt: "hairdresser combing client hair"
            },
            {
              title: "Color mastery",
              description: "Hand-painted balayage, subtle grey coverage, and rich tones. From $120.",
              imageSrc: "https://img.b2bpic.net/free-photo/hairdresser-starting-work-with-client_23-2147769744.jpg",
              imageAlt: "hairdresser applying color to client"
            },
            {
              title: "Hair treatments",
              description: "Intense moisture masks and keratin smoothing for soft hair. From $45.",
              imageSrc: "https://img.b2bpic.net/free-photo/beautiful-hair-process-keratin-treatment_23-2149332442.jpg",
              imageAlt: "hairdresser washing client hair"
            },
            {
              title: "Blowout and style",
              description: "Professional blowouts and custom evening styling for any occasion.",
              imageSrc: "https://img.b2bpic.net/free-photo/woman-drying-hair-hairsalon_1157-27187.jpg",
              imageAlt: "hairdresser blow drying client hair"
            },
            {
              title: "Scalp therapy",
              description: "Revitalizing scalp massages and deep conditioning treatments.",
              imageSrc: "https://img.b2bpic.net/free-photo/person-enjoying-scalp-massage-spa_23-2151454757.jpg",
              imageAlt: "woman receiving a scalp massage"
            }
          ]}
          imageSrc="https://img.b2bpic.net/free-photo/female-hairdresser-cutting-hair-bearded-hipster-male-saloon_613910-5643.jpg"
          imageAlt="Female hairdresser cutting hair of bearded hipster male in a saloon."
          cta={{
            text: "Contact salon",
            href: "#contact-plum-form"
          }}
        />
      </div>

      <div id="team-framed-portraits" data-webild-section="TeamFramedPortraits" data-webild-section-id="TeamFramedPortraits-1" data-section="team-framed-portraits">
        <TeamFramedPortraits
          title="Crafted hands, individual focus"
          script="Stylists"
          items={[
            {
              name: "geraldine fanale",
              role: "master stylist/owner ",
              imageSrc: "https://img.b2bpic.net/free-photo/confident-young-handsome-barber-wearing-uniform-holding-comb-spray-bottle-looking-side-isolated-green_141793-76940.jpg",
              imageAlt: "Confident young handsome barber wearing uniform holding comb and spray bottle looking at side isolated on green "
            },
            {
              name: "Holly Graham",
              role: "Senior Colorist",
              imageSrc: "https://img.b2bpic.net/free-photo/blonde-girl-getting-her-hair-done_23-2148108814.jpg",
              imageAlt: "Blonde girl getting her hair done"
            },
            {
              name: "Connor Sullivan",
              role: "Scalp Specialist",
              imageSrc: "https://img.b2bpic.net/free-photo/studio-portrait-blue-eyed-bearded-hipster-male-with-crossed-arms-grey-background_613910-3320.jpg",
              imageAlt: "Studio portrait of a blue eyed, bearded hipster male with crossed arms over grey background."
            },
            {
              name: "Molly Murphy",
              role: "Senior Stylist",
              imageSrc: "https://img.b2bpic.net/free-photo/young-beautiful-woman-hairdresser-apron-looking-front-showing-ok-sign-smiling-standing-green-wall_141793-64876.jpg",
              imageAlt: "Young beautiful woman hairdresser in apron looking at front showing ok sign smiling standing over green wall"
            },
            {
              name: "Owen Hughes",
              role: "Master Barber",
              imageSrc: "https://img.b2bpic.net/free-photo/confident-slavic-middle-aged-male-barber-uniform-holding-hair-clippers-points-side-isolated-pink-wall_141793-83134.jpg",
              imageAlt: "Confident slavic middle-aged male barber in uniform holding hair clippers points at side isolated on pink wall"
            },
            {
              name: "Hannah Webb",
              role: "Color Specialist",
              imageSrc: "https://img.b2bpic.net/free-photo/young-beautiful-woman-outdoor_624325-50.jpg",
              imageAlt: "Young beautiful woman outdoor"
            }
          ]}
        />
      </div>

      <div id="testimonial" data-webild-section="TestimonialPhotoQuote" data-webild-section-id="TestimonialPhotoQuote-1" data-section="testimonial" data-scene>
        <TestimonialPhotoQuote
          items={[
            {
              quote: "The balayage service transformed my hair while keeping it healthy. The Rochester team is so attentive.",
              name: "Hannah Webb",
              role: "Color Client"
            },
            {
              quote: "Every precision cut leaves my hair looking sharp and weightless. The calm salon atmosphere is unmatched.",
              name: "Owen Hughes",
              role: "Regular Client"
            }
          ]}
          imageSrc="https://img.b2bpic.net/free-photo/medium-shot-man-getting-haircut_23-2150665440.jpg"
          imageAlt="Medium shot man getting a haircut"
        />
      </div>

      <div id="metrics-plus-count" data-webild-section="MetricsPlusCount" data-webild-section-id="MetricsPlusCount-1" data-section="metrics-plus-count">
        <MetricsPlusCount
          title="Dedicated to Quality"
          ariaLabel="Hair Finale metrics and statistics"
          items={[
            {
              value: 8,
              suffix: "+",
              label: "Years in Rochester"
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
              description: "Call our Rochester salon at (585) 232-4100 or email hello@hairfinale.com to schedule your preferred date and time with our styling team."
            },
            {
              title: "WHERE IS HAIR FINALE LOCATED?",
              description: "We are located at 432 Ridge Road West in Rochester, NY, featuring dedicated parking spaces right out front for your convenience."
            },
            {
              title: "DO YOU OFFER COLOR CONSULTATIONS?",
              description: "Yes, we offer complimentary 15-minute color consultations to evaluate your hair history, discuss goals, and plan ongoing upkeep."
            },
            {
              title: "WHAT STYLING PRODUCTS DO YOU USE?",
              description: "We use and stock cruelty-free, professional-grade haircare formulas designed to protect color treated strands and nourish hair health."
            },
            {
              title: "WHAT ARE YOUR OPERATING HOURS?",
              description: "Hair Finale is open Tuesday through Saturday from 9:00 AM to 6:00 PM. We are closed on Sundays and Mondays."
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
          options={[
            "Haircut consultation",
            "Color treatment",
            "Styling request"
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
