import FloatingChocolates from "@/components/FloatingChocolates";
import HeroSection from "@/components/HeroSection";
import EggSurprise from "@/components/EggSurprise";
import MissingYouSection from "@/components/MissingYouSection";
import ChocolateRain from "@/components/ChocolateRain";
import FooterSection from "@/components/FooterSection";

const Index = () => {
  return (
    <div className="relative">
      <FloatingChocolates />
      <HeroSection />
      <EggSurprise />
      <MissingYouSection />
      <ChocolateRain />
      <FooterSection />
    </div>
  );
};

export default Index;
