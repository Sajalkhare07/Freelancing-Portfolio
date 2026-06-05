import { PricingSection } from "@/components/sections/PricingSection";

export const metadata = {
  title: "Pricing",
  description: "Premium portfolio service packages for video editing and design projects."
};

export default function PricingPage() {
  return (
    <main className="pt-28">
      <PricingSection />
    </main>
  );
}
