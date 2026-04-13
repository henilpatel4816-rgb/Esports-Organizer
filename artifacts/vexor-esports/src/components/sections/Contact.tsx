import { useState, useRef } from 'react';
import { motion, useInView, AnimatePresence } from 'framer-motion';
import { Send, CheckCircle } from 'lucide-react';
import { FaInstagram, FaYoutube, FaTwitter, FaDiscord } from 'react-icons/fa';
import { useSubmitContact } from '@workspace/api-client-react';

const games = ['BGMI', 'Valorant', 'Free Fire', 'Pokémon Unite', 'Other'];

const socials = [
  { Icon: FaInstagram, label: 'Instagram', handle: '@vexoresports', href: '#', color: '#E1306C' },
  { Icon: FaYoutube, label: 'YouTube', handle: 'Vexor Esports', href: '#', color: '#FF0000' },
  { Icon: FaTwitter, label: 'Twitter / X', handle: '@VexorGG', href: '#', color: '#1DA1F2' },
  { Icon: FaDiscord, label: 'Discord', handle: 'discord.gg/vexor', href: '#', color: '#5865F2' },
];

export function Contact() {
  const sectionRef = useRef<HTMLElement>(null);
  const inView = useInView(sectionRef, { once: true, margin: '-80px' });
  const [form, setForm] = useState({ name: '', email: '', game: '', message: '' });
  const [success, setSuccess] = useState(false);
  const submitContact = useSubmitContact();

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setForm(f => ({ ...f, [e.target.name]: e.target.value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    submitContact.mutate(
      { data: { name: form.name, email: form.email, game: form.game || undefined, message: form.message } },
      {
        onSuccess: () => {
          setSuccess(true);
          setForm({ name: '', email: '', game: '', message: '' });
          setTimeout(() => setSuccess(false), 5000);
        },
      }
    );
  };

  return (
    <section id="contact" ref={sectionRef} className="relative py-24 px-4 sm:px-8 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-[#0A0A0F] to-[#050508]" />
      <div className="absolute inset-0 opacity-5"
        style={{
          backgroundImage: 'linear-gradient(#0057FF 1px, transparent 1px), linear-gradient(90deg, #0057FF 1px, transparent 1px)',
          backgroundSize: '48px 48px'
        }}
      />

      <div className="relative max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <p className="font-mono text-primary text-xs tracking-[0.3em] uppercase mb-3">Recruit. Connect. Conquer.</p>
          <h2 className="font-heading text-4xl md:text-5xl font-black text-white uppercase tracking-tight">
            Contact &{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary">
              Join Us
            </span>
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          <motion.div
            initial={{ opacity: 0, x: -60 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8 }}
          >
            <AnimatePresence mode="wait">
              {success ? (
                <motion.div
                  key="success"
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.8 }}
                  className="h-full flex flex-col items-center justify-center p-12 border border-green-500/40 bg-green-500/10 text-center"
                >
                  <div className="w-20 h-20 rounded-full bg-green-500/20 border-2 border-green-500 flex items-center justify-center mb-6 shadow-[0_0_30px_rgba(34,197,94,0.4)]">
                    <CheckCircle className="w-10 h-10 text-green-400" />
                  </div>
                  <h3 className="font-heading text-green-400 text-xl font-bold mb-2">Message Received!</h3>
                  <p className="text-muted-foreground font-sans text-sm">
                    The Vexor team will get back to you soon. Stay sharp.
                  </p>
                </motion.div>
              ) : (
                <motion.form
                  key="form"
                  onSubmit={handleSubmit}
                  initial={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="space-y-5"
                  data-testid="form-contact"
                >
                  <div>
                    <label className="block text-xs font-mono text-muted-foreground mb-2 tracking-widest uppercase" htmlFor="name">Name</label>
                    <input
                      id="name"
                      name="name"
                      value={form.name}
                      onChange={handleChange}
                      required
                      data-testid="input-name"
                      placeholder="Your name"
                      className="w-full bg-card/40 backdrop-blur-sm border border-border px-4 py-3 text-white font-sans text-sm outline-none focus:border-primary transition-colors placeholder:text-muted-foreground/50"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-mono text-muted-foreground mb-2 tracking-widest uppercase" htmlFor="email">Email</label>
                    <input
                      id="email"
                      name="email"
                      type="email"
                      value={form.email}
                      onChange={handleChange}
                      required
                      data-testid="input-email"
                      placeholder="your@email.com"
                      className="w-full bg-card/40 backdrop-blur-sm border border-border px-4 py-3 text-white font-sans text-sm outline-none focus:border-primary transition-colors placeholder:text-muted-foreground/50"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-mono text-muted-foreground mb-2 tracking-widest uppercase" htmlFor="game">Game</label>
                    <select
                      id="game"
                      name="game"
                      value={form.game}
                      onChange={handleChange}
                      data-testid="select-game"
                      className="w-full bg-card/40 backdrop-blur-sm border border-border px-4 py-3 text-white font-sans text-sm outline-none focus:border-primary transition-colors appearance-none"
                    >
                      <option value="" className="bg-[#0A0A0F]">Select game...</option>
                      {games.map(g => (
                        <option key={g} value={g} className="bg-[#0A0A0F]">{g}</option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-mono text-muted-foreground mb-2 tracking-widest uppercase" htmlFor="message">Message</label>
                    <textarea
                      id="message"
                      name="message"
                      value={form.message}
                      onChange={handleChange}
                      required
                      data-testid="input-message"
                      rows={5}
                      placeholder="Tell us about yourself..."
                      className="w-full bg-card/40 backdrop-blur-sm border border-border px-4 py-3 text-white font-sans text-sm outline-none focus:border-primary transition-colors resize-none placeholder:text-muted-foreground/50"
                    />
                  </div>
                  <button
                    type="submit"
                    disabled={submitContact.isPending}
                    data-testid="button-submit-contact"
                    className="w-full flex items-center justify-center gap-3 py-4 bg-primary text-white font-heading font-bold text-sm tracking-widest uppercase hover:bg-primary/90 transition-all duration-200 hover:shadow-[0_0_30px_rgba(0,87,255,0.5)] disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {submitContact.isPending ? (
                      <div className="w-5 h-5 border-2 border-white/40 border-t-white rounded-full animate-spin" />
                    ) : (
                      <>
                        <Send className="w-4 h-4" />
                        Send Message
                      </>
                    )}
                  </button>
                </motion.form>
              )}
            </AnimatePresence>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 60 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8 }}
            className="flex flex-col justify-center gap-6"
          >
            <div>
              <p className="font-heading text-white font-bold text-xl mb-2">Connect with the Vexor community</p>
              <p className="text-muted-foreground font-sans text-sm">
                Join thousands of players, fans, and supporters across our social channels. 
                Whether you're looking to try out, spectate, or partner with us — we want to hear from you.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {socials.map(({ Icon, label, handle, href, color }) => (
                <a
                  key={label}
                  href={href}
                  data-testid={`link-social-${label.toLowerCase().replace(/\s/g, '-')}`}
                  className="flex items-center gap-4 p-4 border border-border/40 bg-card/40 backdrop-blur-sm hover:border-primary/40 transition-all duration-200 group hover:-translate-y-1 hover:shadow-[0_4px_20px_rgba(0,87,255,0.2)]"
                >
                  <div
                    className="w-10 h-10 flex items-center justify-center flex-shrink-0"
                    style={{ background: `${color}22`, border: `1px solid ${color}44` }}
                  >
                    <Icon style={{ color }} className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="font-heading text-white text-sm font-bold">{label}</p>
                    <p className="text-muted-foreground text-xs font-sans">{handle}</p>
                  </div>
                </a>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
