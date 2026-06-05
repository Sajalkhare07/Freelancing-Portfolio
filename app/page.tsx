import { ContactSection } from "@/components/sections/ContactSection";
import { FeaturedWorkSection } from "@/components/sections/FeaturedWorkSection";
import { HeroSection } from "@/components/sections/HeroSection";
import { IntroSection } from "@/components/sections/IntroSection";
import { PricingSection } from "@/components/sections/PricingSection";
import { ProcessSection } from "@/components/sections/ProcessSection";
import { ServicesSection } from "@/components/sections/ServicesSection";
import { ShowreelSection } from "@/components/sections/ShowreelSection";
import { TestimonialsSection } from "@/components/sections/TestimonialsSection";

export default function HomePage() {
  return (
    <main>
      <HeroSection />
      <IntroSection />
      <ShowreelSection />
      <FeaturedWorkSection />
      <ServicesSection />
      <ProcessSection />
      <TestimonialsSection />
      <PricingSection />
      <ContactSection />
    </main>
  );
}
