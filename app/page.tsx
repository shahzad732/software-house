import type { Metadata } from "next";
import HeroSection from "@/components/home/HeroSection";
import TrustedBy from "@/components/home/TrustedBy";
import ServicesSection from "@/components/home/ServicesSection";
import SolutionsSection from "@/components/home/SolutionsSection";
import TechStack from "@/components/home/TechStack";
import WhyChooseUs from "@/components/home/WhyChooseUs";
import CaseStudyPreview from "@/components/home/CaseStudyPreview";
import Testimonial from "@/components/home/Testimonial";
import FinalCTA from "@/components/home/FinalCTA";

export const metadata: Metadata = {
  title: "NexaForge — Enterprise Software Development Company",
  description: "Building scalable digital products for ambitious companies worldwide. Custom software, web & mobile apps, cloud, AI, and DevOps.",
};

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <TrustedBy />
      <ServicesSection />
      <SolutionsSection />
      <TechStack />
      <WhyChooseUs />
      <CaseStudyPreview />
      <Testimonial />
      <FinalCTA />
    </>
  );
}
