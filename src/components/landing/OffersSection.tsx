import { useScrollReveal } from "@/hooks/useScrollReveal";
import { useCountdown } from "@/hooks/useCountdown";
import { BookOpen, BarChart3, Users, Check, Clock } from "lucide-react";
import ebookImg from "@/assets/ebook-mockup.jpg";

const offers = [
  {
    icon: BookOpen,
    title: "Ebook",
    subtitle: "How to Build a High-Value Life",
    price: "$19.99",
    oldPrice: "$39.99",
    cta: "Buy Now",
    featured: false,
    benefits: ["Mindset shifts for abundance", "Attraction secrets decoded", "Money habits that stick", "Step-by-step action plan"],
  },
  {
    icon: BarChart3,
    title: "Trading Mentorship",
    subtitle: "Forex & Crypto Basics",
    price: "$99/mo",
    oldPrice: "$199/mo",
    cta: "Join Now",
    featured: true,
    benefits: ["Live trading sessions", "Signals + guidance", "1-on-1 support", "Beginner-friendly curriculum"],
  },
  {
    icon: Users,
    title: "Private Community",
    subtitle: "VIP Access",
    price: "$9.99/mo",
    oldPrice: "$19.99/mo",
    cta: "Join VIP",
    featured: false,
    benefits: ["Exclusive content daily", "Network with like-minded women", "Early access to drops", "Direct Q&A with Thyme"],
  },
];

const OffersSection = () => {
  const { ref, isVisible } = useScrollReveal();
  const { hours, minutes, seconds } = useCountdown(24);

  return (
    <section id="offers" ref={ref} className="py-24 px-6 relative">
      <div className="absolute inset-0 bg-gradient-to-b from-background via-muted/20 to-background" />
      <div className={`container relative z-10 transition-all duration-1000 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}>
        <div className="text-center mb-6">
          <h2 className="font-display text-3xl md:text-5xl font-bold mb-4">
            <span className="gold-text">Level Up</span> Your Life
          </h2>
          <p className="text-muted-foreground font-body text-lg max-w-lg mx-auto">Choose your path to transformation</p>
        </div>

        {/* Countdown */}
        <div className="flex items-center justify-center gap-2 mb-12 text-accent">
          <Clock className="w-4 h-4" />
          <span className="font-body text-sm">Limited offer ends in</span>
          <div className="flex gap-1 font-display font-bold text-lg">
            <span className="bg-muted px-2 py-1 rounded">{String(hours).padStart(2, "0")}</span>
            <span>:</span>
            <span className="bg-muted px-2 py-1 rounded">{String(minutes).padStart(2, "0")}</span>
            <span>:</span>
            <span className="bg-muted px-2 py-1 rounded">{String(seconds).padStart(2, "0")}</span>
          </div>
        </div>

        {/* Ebook image */}
        <div className="flex justify-center mb-12">
          <img src={ebookImg} alt="High Value Life Ebook" className="w-48 md:w-56 rounded-xl shadow-2xl" loading="lazy" width={800} height={1024} style={{ animation: "float 6s ease-in-out infinite" }} />
        </div>

        {/* Cards */}
        <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto">
          {offers.map((o) => (
            <div
              key={o.title}
              className={`glass-card p-6 md:p-8 flex flex-col relative overflow-hidden ${o.featured ? "border-primary/50 gold-glow md:scale-105" : ""}`}
            >
              {o.featured && (
                <div className="absolute top-0 right-0 gold-gradient text-primary-foreground text-xs font-body font-bold px-4 py-1 rounded-bl-xl">
                  POPULAR
                </div>
              )}
              <o.icon className="w-8 h-8 text-primary mb-4" />
              <h3 className="font-display text-xl font-bold text-foreground mb-1">{o.title}</h3>
              <p className="text-sm text-muted-foreground font-body mb-4">{o.subtitle}</p>
              <div className="mb-6">
                <span className="text-3xl font-display font-bold gold-text">{o.price}</span>
                <span className="text-sm text-muted-foreground line-through ml-2 font-body">{o.oldPrice}</span>
              </div>
              <ul className="space-y-2 mb-8 flex-1">
                {o.benefits.map((b) => (
                  <li key={b} className="flex items-start gap-2 text-sm font-body text-foreground/80">
                    <Check className="w-4 h-4 text-primary shrink-0 mt-0.5" />
                    {b}
                  </li>
                ))}
              </ul>
              <button className={`w-full py-3 rounded-full font-body font-semibold transition-all ${o.featured ? "gold-gradient text-primary-foreground hover:opacity-90" : "border border-primary/40 text-primary hover:bg-primary/10"}`}>
                {o.cta}
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default OffersSection;
