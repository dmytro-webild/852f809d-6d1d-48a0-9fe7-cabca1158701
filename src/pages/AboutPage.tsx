import TeamFramedPortraits from "@/components/sections/team/TeamFramedPortraits";
import MetricsPlusCount from "@/components/sections/metrics/MetricsPlusCount";
import ContactPlumForm from "@/components/sections/contact/ContactPlumForm";
import Media from "@/components/kit/Media";

export default function AboutPage() {
  const portraitImg = "https://storage.googleapis.com/webild/users/user_3MvFCA4ONycQKjM5nCwQ88BBhI0/uploaded-1796341798242-19m4jl0b.jpg";
  const interiorImg1 = "https://storage.googleapis.com/webild/users/user_3MvFCA4ONycQKjM5nCwQ88BBhI0/uploaded-1796334825464-zqpga0pr.webp";
  const interiorImg2 = "https://storage.googleapis.com/webild/users/user_3MvFCA4ONycQKjM5nCwQ88BBhI0/uploaded-1796336396662-i5rmiaxp.jpg";
  const contactFaqPhoto = "https://storage.googleapis.com/webild/users/user_3MvFCA4ONycQKjM5nCwQ88BBhI0/uploaded-1796334825464-zqpga0pr.webp";

  return (
    <div className="pt-24 pb-16">
      <section className="px-6 py-12 max-w-7xl mx-auto text-center">
        <h1 className="text-4xl sm:text-5xl lg:text-6xl font-serif font-bold tracking-tight mb-4 text-foreground">
          About Hair Finale
        </h1>
        <p className="text-lg sm:text-xl text-foreground/80 max-w-2xl mx-auto font-sans">
          Serving Rochester, NY since 1969 with timeless craft, personalized consultation, and an inviting, modern salon atmosphere.
        </p>
      </section>

      {/* Salon Space Highlight */}
      <section className="px-6 py-12 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <span className="text-xs font-semibold uppercase tracking-widest text-primary">Our Salon Experience</span>
            <h2 className="text-3xl sm:text-4xl font-serif font-bold text-foreground">
              A Warm, Contemporary Space Crafted for Relaxation
            </h2>
            <p className="text-foreground/80 leading-relaxed">
              Founded over 50 years ago, Hair Finale combines seasoned expertise with a serene, modern salon interior. Every detail—from our ergonomic styling stations to our calm seating areas—is designed to make your appointment feel luxurious and restorative.
            </p>
            <p className="text-foreground/80 leading-relaxed">
              Led by Master Stylist and Owner Geraldine Fanale, we treat hair design as a personalized art form tailored to your unique lifestyle.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="relative aspect-[3/4] rounded-2xl overflow-hidden shadow-lg">
              <Media
                src={interiorImg1}
                alt="Hair Finale styling station interior"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="relative aspect-[3/4] rounded-2xl overflow-hidden shadow-lg mt-0 sm:mt-8">
              <Media
                src={interiorImg2}
                alt="Hair Finale seating and color consultation space"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      <div id="team-framed-portraits" data-webild-section="TeamFramedPortraits" data-webild-section-id="TeamFramedPortraits-1" data-section="team-framed-portraits">
        <TeamFramedPortraits
          title="Master Crafts"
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
            },
            {
              name: "Cindy Caloritis",
              role: "Master Stylist",
              imageSrc: "https://storage.googleapis.com/webild/users/user_3MvFCA4ONycQKjM5nCwQ88BBhI0/uploaded-1796443088232-zhm0mezb.png?_wi=1",
              imageAlt: "Cindy Caloritis Master Stylist",
              imageClassName: "object-[center_25%]",
              className: "sm:translate-y-8 sm:mt-6 mt-4"
            }
          ]}
        />
      </div>

      <div id="metrics-plus-count" data-webild-section="MetricsPlusCount" data-webild-section-id="MetricsPlusCount-1" data-section="metrics-plus-count">
        <MetricsPlusCount
          title="Legacy of Excellence"
          ariaLabel="Hair Finale salon stats"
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

      <div id="contact-plum-form" data-webild-section="ContactPlumForm" data-webild-section-id="ContactPlumForm-1" data-section="contact-plum-form">
        <ContactPlumForm
          title="Visit our Rochester salon"
          script="Welcome"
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
        />
      </div>
    </div>
  );
}
