import { useScrollReveal } from "@/hooks/useScrollReveal";
import { Play, Heart, MessageCircle, Share2 } from "lucide-react";

const reels = [
  { title: "How I made $500 this week", views: "12.4K", likes: "2.1K" },
  { title: "Attraction tips nobody tells you", views: "45K", likes: "8.7K" },
  { title: "My morning trading routine", views: "23K", likes: "5.3K" },
  { title: "Glow up on a budget", views: "67K", likes: "14K" },
  { title: "Mindset shift that changed everything", views: "31K", likes: "6.2K" },
];

const ContentPreviewSection = () => {
  const { ref, isVisible } = useScrollReveal();

  return (
    <section ref={ref} className="py-24 px-6 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-background via-muted/20 to-background" />
      <div className={`container relative z-10 transition-all duration-1000 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}>
        <h2 className="font-display text-3xl md:text-5xl font-bold text-center mb-4">
          <span className="gold-text">Content</span> That Hits
        </h2>
        <p className="text-center text-muted-foreground font-body mb-12 text-lg">Watch, learn, level up</p>

        <div className="flex gap-4 overflow-x-auto pb-4 snap-x snap-mandatory">
          {reels.map((r) => (
            <div key={r.title} className="snap-center shrink-0 w-48 md:w-56 rounded-2xl bg-muted border border-border/50 overflow-hidden group cursor-pointer">
              <div className="h-72 md:h-80 relative flex items-center justify-center bg-gradient-to-br from-muted via-card to-muted">
                <Play className="w-12 h-12 text-primary/40 group-hover:text-primary group-hover:scale-110 transition-all" />
                <div className="absolute bottom-0 inset-x-0 bg-gradient-to-t from-background/90 to-transparent p-4">
                  <p className="text-xs font-body text-foreground font-medium mb-2 line-clamp-2">{r.title}</p>
                  <div className="flex items-center gap-3 text-muted-foreground">
                    <span className="flex items-center gap-1 text-xs"><Play className="w-3 h-3" />{r.views}</span>
                    <span className="flex items-center gap-1 text-xs"><Heart className="w-3 h-3" />{r.likes}</span>
                  </div>
                </div>
                {/* TikTok-style sidebar */}
                <div className="absolute right-2 bottom-20 flex flex-col items-center gap-4 opacity-0 group-hover:opacity-100 transition-opacity">
                  <Heart className="w-5 h-5 text-foreground/60" />
                  <MessageCircle className="w-5 h-5 text-foreground/60" />
                  <Share2 className="w-5 h-5 text-foreground/60" />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ContentPreviewSection;
