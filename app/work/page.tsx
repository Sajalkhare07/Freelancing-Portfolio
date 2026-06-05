import { FeaturedWorkSection } from "@/components/sections/FeaturedWorkSection";

export const metadata = {
  title: "Work",
  description: "Selected video editing, motion graphics, and graphic design projects by Sajal Khare."
};

export default function WorkPage() {
  return (
    <main className="pt-28">
      <FeaturedWorkSection />
    </main>
  );
}
