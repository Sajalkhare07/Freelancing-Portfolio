import type { Metadata } from "next";
import "./globals.css";
import { Footer } from "@/components/layout/Footer";
import { Navbar } from "@/components/layout/Navbar";
import { PageTransition } from "@/components/layout/PageTransition";

export const metadata: Metadata = {
  metadataBase: new URL("https://sajalkhare.com"),
  title: {
    default: "Sajal Khare | Video Editor, Motion Graphics Artist & Graphic Designer",
    template: "%s | Sajal Khare"
  },
  description:
    "Premium video editing, motion graphics, graphic design, color grading, and cinematic brand storytelling by Sajal Khare.",
  keywords: [
    "Sajal Khare",
    "video editor",
    "motion graphics artist",
    "graphic designer",
    "portfolio",
    "Premiere Pro",
    "After Effects",
    "DaVinci Resolve"
  ],
  openGraph: {
    title: "Sajal Khare | Cinematic Digital Experiences",
    description: "Premium video editing and graphic design portfolio.",
    type: "website",
    images: ["/images/intro/editor-collage.png"]
  }
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className="dark">
      <body>
        <div className="relative z-10">
          <Navbar />
          <PageTransition>{children}</PageTransition>
          <Footer />
        </div>
      </body>
    </html>
  );
}
