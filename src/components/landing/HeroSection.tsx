import heroBg from "@/assets/hero-bg.jpg";
import { Crown } from "lucide-react";

const HeroSection = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0">
        <img src={heroBg} alt="Luxury lifestyle" className="w-full h-full object-cover" width={1920} height={1080} />
        <div className="absolute inset-0 bg-gradient-to-b from-background/70 via-background/50 to-background" />
        <div className="absolute inset-0 bg-gradient-to-r from-background/60 via-transparent to-background/60" />
      </div>

      {/* Content */}
      <div className="relative z-10 container text-center px-6 pt-20">
        <div className="inline-flex items-center gap-2 mb-6 px-4 py-2 rounded-full border border-primary/30 bg-primary/5">
          <Crown className="w-4 h-4 text-primary" />
          <span className="text-sm font-body text-primary tracking-widest uppercase">Thyme • Big T</span>
        </div>

        <h1 className="font-display text-4xl sm:text-5xl md:text-7xl font-bold leading-tight mb-6">
          <span className="gold-text">Soft Life.</span>{" "}
          <span className="text-foreground">Smart Money.</span>
          <br />
          <span className="text-accent italic">Real Results.</span>
        </h1>

        <p className="max-w-xl mx-auto text-muted-foreground text-lg md:text-xl mb-10 font-body">
          Learn how to attract better, earn smarter, and level up your life
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <a href="#offers" className="gold-gradient px-8 py-4 rounded-full text-primary-foreground font-body font-semibold text-lg hover:opacity-90 transition-opacity gold-glow">
            Get My Ebook
          </a>
          <a href="#offers" className="px-8 py-4 rounded-full border border-primary/40 text-primary font-body font-semibold text-lg hover:bg-primary/10 transition-colors">
            Join My Private Group
          </a>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-float">
        <div className="w-6 h-10 rounded-full border-2 border-primary/40 flex justify-center pt-2">
          <div className="w-1.5 h-3 rounded-full bg-primary/60" />
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
