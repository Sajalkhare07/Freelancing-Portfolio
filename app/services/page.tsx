import { ServicesSection } from "@/components/sections/ServicesSection";

export const metadata = {
  title: "Services",
  description: "Video editing, motion graphics, graphic design, and brand storytelling services."
};

export default function ServicesPage() {
  return (
    <main className="pt-28">
      <ServicesSection />
    </main>
  );
}
