import { useState, useEffect } from "react";
import { ShoppingBag } from "lucide-react";

const StickyCTA = () => {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const handleScroll = () => setShow(window.scrollY > 600);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  if (!show) return null;

  return (
    <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 md:hidden animate-fade-in">
      <a
        href="#offers"
        className="gold-gradient px-6 py-3 rounded-full text-primary-foreground font-body font-semibold flex items-center gap-2 shadow-2xl gold-glow"
      >
        <ShoppingBag className="w-4 h-4" />
        Get Started
      </a>
    </div>
  );
};

export default StickyCTA;
