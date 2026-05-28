import { Nav } from "@/components/nav";
import { Hero } from "@/components/hero";
import { MarqueeDivider } from "@/components/marquee-divider";
import { WorkSection } from "@/components/work-section";
import { AboutSection } from "@/components/about-section";
import { ServicesSection } from "@/components/services-section";
import { ProcessSection } from "@/components/process-section";
import { StackTerminal } from "@/components/stack-terminal";
import { WorkedWith } from "@/components/worked-with";
import { Testimonials } from "@/components/testimonials";
import { ContactSection } from "@/components/contact-section";
import { Footer } from "@/components/footer";

export default function HomePage() {
  return (
    <main>
      <Nav />
      <Hero />
      <MarqueeDivider />
      <WorkSection />
      <AboutSection />
      <ServicesSection />
      <ProcessSection />
      <StackTerminal />
      <WorkedWith />
      <Testimonials />
      <ContactSection />
      <Footer />
    </main>
  );
}
