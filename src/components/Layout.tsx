import { Outlet } from "react-router-dom";
import NavbarDrift from "@/components/navbars/NavbarDrift";
import FooterDrift from "@/components/sections/footer/FooterDrift";

export default function Layout() {
  return (
    <div className="relative isolate min-h-svh flex flex-col bg-background text-foreground" data-button="default" data-card="filled" data-pattern="grid">
      <header data-webild-section="Header">
        <NavbarDrift
          brand="Handsfree"
          navItems={[
            {
              name: "Canvas",
              href: "#home"
            },
            {
              name: "Modules",
              href: "#model"
            },
            {
              name: "Workflows",
              href: "#services"
            },
            {
              name: "FAQ",
              href: "#faq"
            }
          ]}
          primaryButton={{
            text: "Get Started",
            href: "#contact"
          }}
        />
      </header>
      <main className="flex-grow" data-button="default" data-card="filled" data-pattern="grid">
        <Outlet />
      </main>
      <footer data-webild-section="Footer" data-section="footer">
        <FooterDrift
          brand="Handsfree"
          note="The personal AI operating system for deep agent orchestration, automated workflows, tasks, and persistent memory."
          columns={[
            {
              title: "Product",
              links: [
                {
                  text: "Interactive Canvas",
                  href: "#home"
                },
                {
                  text: "Core AI Modules",
                  href: "#model"
                },
                {
                  text: "Workflow Engines",
                  href: "#services"
                },
                {
                  text: "Security & Architecture",
                  href: "#faq"
                }
              ]
            },
            {
              title: "Company",
              links: [
                {
                  text: "About Handsfree",
                  href: "#about"
                },
                {
                  text: "Builder Stories",
                  href: "#testimonial"
                },
                {
                  text: "Get in Touch",
                  href: "#contact"
                }
              ]
            },
            {
              title: "Resources",
              links: [
                {
                  text: "Documentation",
                  href: "#"
                },
                {
                  text: "Privacy Policy",
                  href: "#"
                },
                {
                  text: "Terms of Service",
                  href: "#"
                }
              ]
            }
          ]}
          copyright="© 2026 Handsfree Technologies Inc. All rights reserved."
        />
      </footer>
    </div>
  );
}
