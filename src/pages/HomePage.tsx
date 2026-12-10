import HeroDrift from "@/components/sections/hero/HeroDrift";
import AboutParticleShape from "@/components/sections/about/AboutParticleShape";
import AboutLitStatement from "@/components/sections/about/AboutLitStatement";
import ServicesTiltCards from "@/components/sections/features/ServicesTiltCards";
import TestimonialPaperCarousel from "@/components/sections/testimonial/TestimonialPaperCarousel";
import FaqPaperAccordion from "@/components/sections/faq/FaqPaperAccordion";
import ContactInlineField from "@/components/sections/contact/ContactInlineField";
import ParticleDriftStage from "@/components/kit/ParticleDriftStage";
import LoaderParticleCount from "@/components/loaders/LoaderParticleCount";

export default function HomePage() {
  return (
    <>
      <ParticleDriftStage
        variant="orbit"
      />

      <LoaderParticleCount
        brand="Handsfree"
        label="Agents initializing"
        introDelay={1.4}
      />

      <div id="home" data-webild-section="HeroDrift" data-webild-section-id="HeroDrift-1" data-section="home">
        <HeroDrift
          title="Your personal AI operating system"
          description="Unify your agents, workflows, tasks, and memory on a fluid, node-based canvas built for high-performance builders."
          tags={[
            "Personal AI OS",
            "Agent Canvas",
            "Task Automation"
          ]}
          primaryButton={{
            text: "Launch Handsfree",
            href: "/workspace"
          }}
          introDelay={1.4}
        />
      </div>

      <div id="model" data-webild-section="AboutParticleShape" data-webild-section-id="AboutParticleShape-1" data-section="model">
        <AboutParticleShape
          title="Multi-agent AI canvas"
          description="Every module is designed to feel as fast as Raycast, as systematic as Linear, and as visual as Figma."
          note="Persistent vector context across all workflows."
          hint="Explore the canvas"
          touchHint="Drag across canvas"
          primaryButton={{
            text: "Explore modules",
            href: "#contact"
          }}
        />
      </div>

      <div id="about" data-webild-section="AboutLitStatement" data-webild-section-id="AboutLitStatement-1" data-section="about">
        <AboutLitStatement
          tag="Architecture"
          title="Handsfree unifies autonomous agents, persistent workflow canvas nodes, and context memory into a sleek operating environment built for complex technical projects."
          items={[
            {
              title: "45+ integrations",
              description: "Connect Rupert, Revora, Hustle Field Guide, n8n, Engram, and GitHub directly on your interactive workspace canvas."
            },
            {
              title: "Contextual memory",
              description: "Maintain persistent state and automated recall across every AI agent execution and workflow task."
            }
          ]}
          imageSrc="https://img.b2bpic.net/free-photo/empty-office-with-analytics-diagrams-screen-running-economy-statistics-computers-business-space-startup-company-with-research-plans-charts-late-night-handheld-shot_482257-65066.jpg"
          imageAlt="Empty office with analytics and diagrams on screen, running economy statistics on computers in business space. Startup company with research plans and charts, late at night. Handheld shot."
          imageCaption="san francisco studio"
        />
      </div>

      <div id="services" data-webild-section="ServicesTiltCards" data-webild-section-id="ServicesTiltCards-1" data-section="services">
        <ServicesTiltCards
          tag="Capabilities"
          title="Canvas capabilities for builders"
          items={[
            {
              title: "Interactive agent nodes",
              description: "Orchestrate autonomous agent execution with live contextual inspectors and node connections.",
              imageSrc: "https://img.b2bpic.net/free-photo/3d-abstract-data-technology-background-with-low-poly-plexus-design_1048-17287.jpg",
              imageAlt: "3D abstract data technology background with low poly plexus design",
              href: "#model"
            },
            {
              title: "Persistent Engram memory",
              description: "Maintain shared context and cross-project knowledge across all your workflows and tasks.",
              imageSrc: "https://img.b2bpic.net/free-vector/abstract-pixel-rain-background_23-2148380472.jpg",
              imageAlt: "Abstract pixel rain background",
              href: "#model"
            },
            {
              title: "Modular tool connectors",
              description: "Bridge n8n automation pipelines, GitHub repositories, and custom AI services effortlessly.",
              imageSrc: "https://img.b2bpic.net/free-photo/low-poly-background-with-connecting-lines-dots_1048-6496.jpg",
              imageAlt: "Low poly background with connecting lines and dots",
              href: "#model"
            }
          ]}
          linkText="Explore canvas"
        />
      </div>

      <div id="testimonial" data-webild-section="TestimonialPaperCarousel" data-webild-section-id="TestimonialPaperCarousel-1" data-section="testimonial">
        <TestimonialPaperCarousel
          tag="Feedback"
          title="What builders say"
          items={[
            {
              quote: "Handsfree replaced our tangled script stack with a clean visual orchestration canvas for all our autonomous agents.",
              name: "Priya Hughes",
              role: "CTO, Vora",
              imageSrc: "https://img.b2bpic.net/free-photo/happy-successful-female-business-specialist-looking-camera-using-tablet_1262-12362.jpg",
              imageAlt: "Happy successful female business specialist looking at camera and using tablet."
            },
            {
              quote: "Connecting n8n workflows and context nodes inside one dark UI saved our dev team hours every week.",
              name: "Tyler Henderson",
              role: "Lead Developer, Nebula",
              imageSrc: "https://img.b2bpic.net/free-photo/man-with-glasses-student-computer-science-class-person-uses-computer_1157-42311.jpg",
              imageAlt: "Man with the glasses. Student in computer science class. Person uses a computer."
            },
            {
              quote: "Dragging agent memory nodes into active project flows feels completely natural. It changed how we build.",
              name: "Chloe Foster",
              role: "Product Manager, Flow",
              imageSrc: "https://img.b2bpic.net/free-photo/beautiful-young-woman-posing-grey-wall-holding-notebook-hands_176420-7138.jpg",
              imageAlt: "Beautiful young woman posing over grey wall and holding notebook in hands"
            },
            {
              quote: "The infinite canvas with keyboard shortcuts lets us orchestrate complex multi-agent tasks without leaving our keyboard.",
              name: "Kevin Reid",
              role: "Systems Engineer, Flux",
              imageSrc: "https://img.b2bpic.net/free-photo/male-executive-working-his-desk_1170-1942.jpg",
              imageAlt: "Male executive working at his desk"
            }
          ]}
        />
      </div>

      <div id="faq" data-webild-section="FaqPaperAccordion" data-webild-section-id="FaqPaperAccordion-1" data-section="faq">
        <FaqPaperAccordion
          title="Frequently asked questions"
          items={[
            {
              title: "Is my node context secure?",
              description: "Yes. All agent memory vectors and API connections use local storage or high-grade end-to-end encryption."
            },
            {
              title: "Does Handsfree require cloud infrastructure?",
              description: "Core state is synced via backend cloud services, but offline execution layers are in active development."
            },
            {
              title: "Can I integrate custom local scripts?",
              description: "Yes, our native n8n bridge and custom HTTP triggers let you invoke any local or remote webhooks."
            },
            {
              title: "Is there a trial period available?",
              description: "We offer a 14-day trial on the Pro plan so you can test complete agent automation flows."
            }
          ]}
        />
      </div>

      <div id="contact" data-webild-section="ContactInlineField" data-webild-section-id="ContactInlineField-1" data-section="contact">
        <ContactInlineField
          title="Get early access."
          namePlaceholder="Your name"
          emailPlaceholder="Work email"
          buttonText="Launch workspace"
          successText="Welcome aboard. Check your inbox for access details."
          errorText="Please enter a valid work email address."
          sendingText="Connecting..."
          sendErrorText="Something went wrong. Try again."
        />
      </div>
    </>
  );
}
