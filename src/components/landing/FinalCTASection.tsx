import { useScrollReveal } from "@/hooks/useScrollReveal";
import { Crown, ArrowRight } from "lucide-react";

const FinalCTASection = () => {
  const { ref, isVisible } = useScrollReveal();

  return (
    <section ref={ref} className="py-24 px-6 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-background to-accent/5" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-primary/5 rounded-full blur-3xl" />

      <div className={`container relative z-10 text-center max-w-2xl transition-all duration-1000 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}>
        <Crown className="w-12 h-12 text-primary mx-auto mb-6" />
        <h2 className="font-display text-4xl md:text-6xl font-bold mb-6 leading-tight">
          Your <span className="gold-text">Next Level</span>
          <br />Starts Now
        </h2>
        <p className="text-muted-foreground font-body text-lg mb-10 max-w-md mx-auto">
          Stop watching from the sidelines. Join thousands of women who chose transformation.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <a href="#offers" className="gold-gradient px-8 py-4 rounded-full text-primary-foreground font-body font-semibold text-lg hover:opacity-90 transition-opacity gold-glow flex items-center gap-2">
            Get Ebook <ArrowRight className="w-5 h-5" />
          </a>
          <a href="#offers" className="px-8 py-4 rounded-full border border-accent/50 text-accent font-body font-semibold text-lg hover:bg-accent/10 transition-colors flex items-center gap-2">
            Join Mentorship <ArrowRight className="w-5 h-5" />
          </a>
        </div>
      </div>
    </section>
  );
};

export default FinalCTASection;
