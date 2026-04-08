import HeroSection from "@/components/landing/HeroSection";
import SocialProofSection from "@/components/landing/SocialProofSection";
import AboutSection from "@/components/landing/AboutSection";
import OffersSection from "@/components/landing/OffersSection";
import TransformationSection from "@/components/landing/TransformationSection";
import ContentPreviewSection from "@/components/landing/ContentPreviewSection";
import FAQSection from "@/components/landing/FAQSection";
import FinalCTASection from "@/components/landing/FinalCTASection";
import FooterSection from "@/components/landing/FooterSection";
import StickyCTA from "@/components/landing/StickyCTA";

const Index = () => {
  return (
    <div className="min-h-screen bg-background overflow-x-hidden">
      <HeroSection />
      <SocialProofSection />
      <AboutSection />
      <OffersSection />
      <TransformationSection />
      <ContentPreviewSection />
      <FAQSection />
      <FinalCTASection />
      <FooterSection />
      <StickyCTA />
    </div>
  );
};

export default Index;
