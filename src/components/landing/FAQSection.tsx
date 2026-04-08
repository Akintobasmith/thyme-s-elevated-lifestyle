import { useScrollReveal } from "@/hooks/useScrollReveal";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const faqs = [
  { q: "Is this beginner friendly?", a: "Absolutely! Everything is designed for complete beginners. Whether you've never traded before or you're just starting your glow-up journey, I've got you covered." },
  { q: "How fast can I make money?", a: "Results vary, but many students see their first profits within the first week of following the signals and strategies. The ebook alone has helped hundreds start earning within days." },
  { q: "Is this legit?", a: "100%. I share my real results, real strategies, and real student testimonials. No fake promises — just proven methods that work when you put in the effort." },
  { q: "What's included in the VIP community?", a: "Daily trading signals, exclusive lifestyle content, mindset coaching, networking with other ambitious women, and direct access to me for Q&A sessions." },
  { q: "Can I cancel anytime?", a: "Yes! All subscriptions are month-to-month with no long-term contracts. Cancel anytime with zero hassle." },
];

const FAQSection = () => {
  const { ref, isVisible } = useScrollReveal();

  return (
    <section ref={ref} className="py-24 px-6">
      <div className={`container max-w-2xl transition-all duration-1000 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}>
        <h2 className="font-display text-3xl md:text-5xl font-bold text-center mb-12">
          Got <span className="gold-text">Questions</span>?
        </h2>

        <Accordion type="single" collapsible className="space-y-3">
          {faqs.map((f, i) => (
            <AccordionItem key={i} value={`faq-${i}`} className="glass-card px-6 border-border/50">
              <AccordionTrigger className="font-body font-semibold text-foreground hover:text-primary text-left py-5">
                {f.q}
              </AccordionTrigger>
              <AccordionContent className="text-muted-foreground font-body pb-5">
                {f.a}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  );
};

export default FAQSection;
