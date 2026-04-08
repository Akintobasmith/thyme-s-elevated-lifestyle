import { useScrollReveal } from "@/hooks/useScrollReveal";
import { ArrowRight } from "lucide-react";

const transformations = [
  { before: "Confusion", after: "Clarity", emoji: "🧠" },
  { before: "Broke", after: "Earning", emoji: "💰" },
  { before: "Lost", after: "Magnetic", emoji: "✨" },
  { before: "Stuck", after: "Leveling Up", emoji: "🚀" },
];

const TransformationSection = () => {
  const { ref, isVisible } = useScrollReveal();

  return (
    <section ref={ref} className="py-24 px-6">
      <div className={`container max-w-3xl transition-all duration-1000 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}>
        <h2 className="font-display text-3xl md:text-5xl font-bold text-center mb-4">
          Your <span className="gold-text">Transformation</span>
        </h2>
        <p className="text-center text-muted-foreground font-body mb-12 text-lg">Where you are → Where you'll be</p>

        <div className="space-y-4">
          {transformations.map((t, i) => (
            <div
              key={t.before}
              className="glass-card p-5 flex items-center gap-4 group hover:border-primary/40 transition-colors"
              style={{ transitionDelay: `${i * 100}ms` }}
            >
              <span className="text-2xl">{t.emoji}</span>
              <span className="text-muted-foreground font-body line-through">{t.before}</span>
              <ArrowRight className="w-5 h-5 text-primary group-hover:translate-x-1 transition-transform" />
              <span className="font-display font-bold text-foreground gold-text">{t.after}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TransformationSection;
