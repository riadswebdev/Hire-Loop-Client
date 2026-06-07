import FeaturesSection from "@/components/FeaturesSection";
import HeroSection from "@/components/HeroSection";
import CTASection from "@/components/NextRole";
import PricingSection from "@/components/PricingSection";
import StatsSection from "@/components/Stats";
import Image from "next/image";

export default function Home() {
  return (
    <>
      <HeroSection />
      <StatsSection />
      <FeaturesSection />
      <PricingSection />
      <CTASection />
    </>
  );
}
