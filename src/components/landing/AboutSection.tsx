import { useScrollReveal } from "@/hooks/useScrollReveal";
import { TrendingUp, Sparkles, Heart } from "lucide-react";

const highlights = [
  { icon: TrendingUp, label: "Trader 📈" },
  { icon: Sparkles, label: "Lifestyle Mentor" },
  { icon: Heart, label: "Attraction Expert" },
];

const AboutSection = () => {
  const { ref, isVisible } = useScrollReveal();

  return (
    <section id="about" ref={ref} className="py-24 px-6">
      <div className={`container max-w-4xl transition-all duration-1000 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}>
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Avatar area */}
          <div className="relative mx-auto md:mx-0">
            <div className="w-64 h-80 md:w-72 md:h-96 rounded-3xl bg-gradient-to-br from-primary/20 via-muted to-accent/20 border border-border/50 overflow-hidden flex items-end justify-center">
              <div className="w-full h-full bg-gradient-to-t from-background via-muted/50 to-transparent flex items-center justify-center">
                <span className="text-7xl">👑</span>
              </div>
            </div>
            <div className="absolute -bottom-4 -right-4 glass-card px-4 py-2 gold-glow">
              <span className="gold-text font-display font-bold text-sm">Big T</span>
            </div>
          </div>

          {/* Bio */}
          <div>
            <h2 className="font-display text-3xl md:text-4xl font-bold mb-6">
              <span className="gold-text">About</span> Thyme
            </h2>
            <p className="text-muted-foreground font-body text-lg leading-relaxed mb-8">
              I built my lifestyle from scratch using strategy, discipline, and smart moves. Now I help other women unlock their potential — in money, mindset, and magnetism.
            </p>
            <div className="flex flex-wrap gap-3">
              {highlights.map((h) => (
                <div key={h.label} className="flex items-center gap-2 px-4 py-2 rounded-full border border-primary/30 bg-primary/5">
                  <h.icon className="w-4 h-4 text-primary" />
                  <span className="text-sm font-body text-foreground">{h.label}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
