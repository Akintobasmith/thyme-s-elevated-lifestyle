import { useScrollReveal } from "@/hooks/useScrollReveal";
import { Users, Heart, Star, Play } from "lucide-react";

const stats = [
  { icon: Users, value: "7K+", label: "Followers" },
  { icon: Heart, value: "88K+", label: "Likes" },
  { icon: Star, value: "500+", label: "Students" },
];

const testimonials = [
  { text: "Made my first $200 in 2 days", author: "Jessica M." },
  { text: "Her advice changed my mindset completely", author: "Tasha R." },
  { text: "Finally understand trading. Life-changing!", author: "Amara K." },
];

const SocialProofSection = () => {
  const { ref, isVisible } = useScrollReveal();

  return (
    <section ref={ref} className="py-20 px-6 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-background via-muted/30 to-background" />
      <div className={`container relative z-10 transition-all duration-1000 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}>
        {/* Stats */}
        <div className="grid grid-cols-3 gap-4 mb-16 max-w-lg mx-auto">
          {stats.map((s) => (
            <div key={s.label} className="text-center">
              <s.icon className="w-6 h-6 text-primary mx-auto mb-2" />
              <div className="text-2xl md:text-3xl font-display font-bold gold-text">{s.value}</div>
              <div className="text-sm text-muted-foreground font-body">{s.label}</div>
            </div>
          ))}
        </div>

        {/* Testimonials */}
        <div className="grid md:grid-cols-3 gap-4 mb-16">
          {testimonials.map((t) => (
            <div key={t.author} className="glass-card p-6 text-center">
              <p className="text-foreground font-body text-lg mb-3 italic">"{t.text}"</p>
              <span className="text-sm text-primary font-body font-semibold">— {t.author}</span>
            </div>
          ))}
        </div>

        {/* TikTok-style video cards */}
        <div className="flex gap-4 overflow-x-auto pb-4 snap-x snap-mandatory scrollbar-hide">
          {[1, 2, 3, 4].map((i) => (
            <div key={i} className="snap-center shrink-0 w-44 h-72 md:w-52 md:h-80 rounded-2xl bg-muted border border-border/50 flex items-center justify-center relative group cursor-pointer overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-transparent to-transparent" />
              <Play className="w-10 h-10 text-primary/60 group-hover:text-primary group-hover:scale-110 transition-all" />
              <div className="absolute bottom-3 left-3 right-3">
                <p className="text-xs text-foreground/80 font-body">Lifestyle tip #{i}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default SocialProofSection;
