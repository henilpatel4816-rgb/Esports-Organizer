import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Menu, X } from 'lucide-react';

const navLinks = [
  { label: 'Home', href: '#hero' },
  { label: 'About', href: '#about' },
  { label: 'Teams', href: '#teams' },
  { label: 'Matches', href: '#matches' },
  { label: 'Den', href: '#den' },
  { label: 'Achievements', href: '#achievements' },
  { label: 'Contact', href: '#contact' },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <motion.nav
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, ease: 'easeOut' }}
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
        scrolled
          ? 'bg-[#0A0A0F]/90 backdrop-blur-md border-b border-[#0057FF]/30'
          : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-8 h-16 flex items-center justify-between">
        <a href="#hero" data-testid="link-logo" className="flex items-center gap-2 group">
          <div className="w-8 h-8 border-2 border-primary flex items-center justify-center relative">
            <span className="font-heading font-black text-primary text-lg leading-none">V</span>
            <div className="absolute inset-0 bg-primary/20 group-hover:bg-primary/40 transition-colors" />
          </div>
          <span className="font-heading font-bold text-white text-lg tracking-widest uppercase">
            Vexor
          </span>
        </a>

        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              data-testid={`link-nav-${link.label.toLowerCase()}`}
              className="font-sans text-sm text-muted-foreground hover:text-primary transition-colors tracking-wider uppercase relative group"
            >
              {link.label}
              <span className="absolute -bottom-0.5 left-0 w-0 h-px bg-primary group-hover:w-full transition-all duration-300" />
            </a>
          ))}
          <a
            href="#contact"
            data-testid="button-join-nav"
            className="px-4 py-2 border border-primary text-primary font-heading text-xs font-bold tracking-widest uppercase hover:bg-primary hover:text-white transition-all duration-200"
          >
            Join Us
          </a>
          <a
            href="#admin"
            data-testid="button-admin-nav"
            className="px-4 py-2 bg-white/5 border border-white/20 text-gray-400 font-heading text-xs font-bold tracking-widest uppercase hover:bg-white/10 hover:text-white transition-all duration-200"
          >
            Admin
          </a>
        </div>

        <button
          className="md:hidden text-white p-2"
          onClick={() => setMobileOpen(!mobileOpen)}
          data-testid="button-mobile-menu"
        >
          {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {mobileOpen && (
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="md:hidden bg-[#0A0A0F]/95 backdrop-blur-md border-b border-[#0057FF]/30 px-4 pb-4"
        >
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setMobileOpen(false)}
              className="block py-3 text-sm text-muted-foreground hover:text-primary font-sans tracking-wider uppercase border-b border-border/30 last:border-0"
            >
              {link.label}
            </a>
          ))}
          <a
            href="#admin"
            onClick={() => setMobileOpen(false)}
            className="block py-3 text-sm text-gray-500 hover:text-white font-sans tracking-wider uppercase"
          >
            Admin Panel
          </a>
        </motion.div>
      )}
    </motion.nav>
  );
}
