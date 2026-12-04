import { Outlet } from "react-router-dom";
import NavbarSealCorner from "@/components/navbars/NavbarSealCorner";
import FooterPlumPhone from "@/components/sections/footer/FooterPlumPhone";

export default function Layout() {
  const logoUrl = "https://storage.googleapis.com/webild/users/user_3MvFCA4ONycQKjM5nCwQ88BBhI0/uploaded-1796337525376-wtrb1kd0.png";

  const navItems = [
    { name: "Home", href: "/" },
    { name: "Services", href: "/services" },
    { name: "About", href: "/about" },
    { name: "Testimonials", href: "/testimonials" },
    { name: "FAQ", href: "/faq" },
    { name: "Contact", href: "/contact" },
  ];

  return (
    <div className="relative isolate min-h-svh flex flex-col bg-background text-foreground" data-button="outline" data-card="frame" data-pattern="none">
      <header data-webild-section="Header">
        <NavbarSealCorner
          brand="Hair Finale"
          logoSrc={logoUrl}
          navItems={navItems}
          cta={{
            text: "Book Appointment",
            href: "/contact"
          }}
        />
      </header>
      <main className="flex-grow" data-button="outline" data-card="frame" data-pattern="none">
        <Outlet />
      </main>
      <footer data-webild-section="Footer" data-section="footer">
        <FooterPlumPhone
          brand="Hair Finale"
          logoSrc={logoUrl}
          subtitle="Goldwell Concept Salon"
          phone="(585) 225-3440"
          email="hairfanale@gmail.com"
          address={[
            "432 Ridge Road West",
            "Rochester, NY 14615"
          ]}
          columns={[
            {
              title: "Salon",
              links: [
                {
                  text: "Home",
                  href: "/"
                },
                {
                  text: "Services",
                  href: "/services"
                },
                {
                  text: "About & Stylists",
                  href: "/about"
                }
              ]
            },
            {
              title: "Explore",
              links: [
                {
                  text: "Client Stories",
                  href: "/testimonials"
                },
                {
                  text: "Appointment FAQ",
                  href: "/faq"
                }
              ]
            },
            {
              title: "Connect",
              links: [
                {
                  text: "Contact Us",
                  href: "/contact"
                },
                {
                  text: "Facebook",
                  href: "https://www.facebook.com/HairFinale/"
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
