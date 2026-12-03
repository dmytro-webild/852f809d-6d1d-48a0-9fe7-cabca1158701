import { Outlet } from "react-router-dom";
import NavbarSealCorner from "@/components/navbars/NavbarSealCorner";
import FooterPlumPhone from "@/components/sections/footer/FooterPlumPhone";

export default function Layout() {
  return (
    <div className="relative isolate min-h-svh flex flex-col bg-background text-foreground" data-button="outline" data-card="frame" data-pattern="none">
      <header data-webild-section="Header">
        <NavbarSealCorner
          brand="Hair Finale"
          cta={{
            text: "Book Appointment",
            href: "#contact-plum-form"
          }}
        />
      </header>
      <main className="flex-grow" data-button="outline" data-card="frame" data-pattern="none">
        <Outlet />
      </main>
      <footer data-webild-section="Footer" data-section="footer">
        <FooterPlumPhone
          brand="Hair Finale"
          phone="(585) 225-3440"
          email="hello@hairfinale.com"
          address={[
            "432 Ridge Road West",
            "Rochester, NY 14615"
          ]}
          columns={[
            {
              title: "Salon",
              links: [
                {
                  text: "Overview",
                  href: "#hero"
                },
                {
                  text: "Services",
                  href: "#services"
                },
                {
                  text: "Stylists",
                  href: "#team-framed-portraits"
                }
              ]
            },
            {
              title: "Explore",
              links: [
                {
                  text: "Client Stories",
                  href: "#testimonial"
                },
                {
                  text: "Our Experience",
                  href: "#metrics-plus-count"
                },
                {
                  text: "Appointment FAQ",
                  href: "#faq-plus-accordion"
                }
              ]
            },
            {
              title: "Connect",
              links: [
                {
                  text: "Contact Us",
                  href: "#contact-plum-form"
                },
                {
                  text: "Instagram",
                  href: "#"
                }
              ]
            }
          ]}
          legal="© 2026 Hair Finale. All rights reserved."
          toTopText="To top"
        />
      </footer>
    </div>
  );
}
