import { FaInstagram, FaYoutube, FaTwitter, FaDiscord } from 'react-icons/fa';

const navLinks = ['Home', 'About', 'Teams', 'Matches', 'Achievements', 'Contact'];
const social = [
  { icon: FaInstagram, href: '#', label: 'Instagram', testid: 'link-footer-instagram' },
  { icon: FaYoutube, href: '#', label: 'YouTube', testid: 'link-footer-youtube' },
  { icon: FaTwitter, href: '#', label: 'Twitter', testid: 'link-footer-twitter' },
  { icon: FaDiscord, href: '#', label: 'Discord', testid: 'link-footer-discord' },
];

export function Footer() {
  return (
    <footer className="relative bg-[#050508] border-t-2 border-primary/60">
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary to-transparent" />

      <div className="max-w-7xl mx-auto px-4 sm:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 mb-10">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 border-2 border-primary flex items-center justify-center">
                <span className="font-heading font-black text-primary text-lg leading-none">V</span>
              </div>
              <span className="font-heading font-bold text-white text-lg tracking-widest uppercase">
                Vexor Esports
              </span>
            </div>
            <p className="text-muted-foreground text-sm font-sans leading-relaxed">
              Competitive gaming organization built for champions. We train, compete, and conquer.
            </p>
          </div>

          <div>
            <h4 className="font-heading text-white text-sm font-bold tracking-widest uppercase mb-4">
              Navigation
            </h4>
            <div className="flex flex-col gap-2">
              {navLinks.map((link) => (
                <a
                  key={link}
                  href={`#${link.toLowerCase()}`}
                  data-testid={`link-footer-${link.toLowerCase()}`}
                  className="text-muted-foreground hover:text-primary transition-colors text-sm font-sans tracking-wide"
                >
                  {link}
                </a>
              ))}
            </div>
          </div>

          <div>
            <h4 className="font-heading text-white text-sm font-bold tracking-widest uppercase mb-4">
              Follow Us
            </h4>
            <div className="flex gap-4">
              {social.map(({ icon: Icon, href, label, testid }) => (
                <a
                  key={label}
                  href={href}
                  data-testid={testid}
                  aria-label={label}
                  className="w-10 h-10 border border-border flex items-center justify-center text-muted-foreground hover:text-primary hover:border-primary transition-all duration-200 hover:shadow-[0_0_12px_rgba(0,87,255,0.4)]"
                >
                  <Icon className="w-4 h-4" />
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="pt-6 border-t border-border/40 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-muted-foreground text-xs font-sans tracking-wide" data-testid="text-copyright">
            &copy; 2025 Vexor Esports. All rights reserved.
          </p>
          <p className="text-muted-foreground text-xs font-sans tracking-widest uppercase">
            Dominate the Game
          </p>
        </div>
      </div>
    </footer>
  );
}
