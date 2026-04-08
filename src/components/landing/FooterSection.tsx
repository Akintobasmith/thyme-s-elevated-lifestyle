import { Crown } from "lucide-react";

const FooterSection = () => {
  return (
    <footer className="py-12 px-6 border-t border-border/30">
      <div className="container flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="flex items-center gap-2">
          <Crown className="w-5 h-5 text-primary" />
          <span className="font-display font-bold text-lg gold-text">Thyme</span>
        </div>

        <div className="flex items-center gap-6">
          <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-primary transition-colors font-body text-sm">
            Instagram
          </a>
          <a href="https://t.me" target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-primary transition-colors font-body text-sm">
            Telegram
          </a>
          <a href="https://tiktok.com" target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-primary transition-colors font-body text-sm">
            TikTok
          </a>
        </div>

        <p className="text-xs text-muted-foreground font-body">
          © {new Date().getFullYear()} Thyme. All rights reserved.
        </p>
      </div>
    </footer>
  );
};

export default FooterSection;
