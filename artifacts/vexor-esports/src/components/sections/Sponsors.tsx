import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';

const sponsors = [
  { name: 'Asus ROG', category: 'Hardware Partner', abbr: 'ROG' },
  { name: 'SteelSeries', category: 'Peripherals Partner', abbr: 'SS' },
  { name: 'Red Bull', category: 'Energy Partner', abbr: 'RB' },
  { name: 'HyperX', category: 'Headset Partner', abbr: 'HX' },
  { name: 'Discord', category: 'Communication Partner', abbr: 'DC' },
  { name: 'Intel', category: 'Technology Partner', abbr: 'IN' },
];

export function Sponsors() {
  const sectionRef = useRef<HTMLElement>(null);
  const inView = useInView(sectionRef, { once: true, margin: '-80px' });

  return (
    <section id="sponsors" ref={sectionRef} className="relative py-24 px-4 sm:px-8 overflow-hidden bg-[#080810]">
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
          <p className="font-mono text-primary text-xs tracking-[0.3em] uppercase mb-3">Powering Victory</p>
          <h2 className="font-heading text-4xl md:text-5xl font-black text-white uppercase tracking-tight">
            Partners &{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary">
              Sponsors
            </span>
          </h2>
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
          {sponsors.map((sponsor, i) => (
            <motion.div
              key={sponsor.name}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              data-testid={`card-sponsor-${i}`}
              className="group relative p-8 border border-border/40 bg-card/40 backdrop-blur-md text-center cursor-pointer transition-all duration-300 hover:-translate-y-2 hover:border-primary/60 hover:shadow-[0_8px_40px_rgba(0,87,255,0.25)]"
            >
              <div className="absolute inset-0 bg-gradient-to-b from-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

              <div className="relative">
                <div className="w-16 h-16 mx-auto mb-4 border border-primary/40 flex items-center justify-center bg-primary/10 group-hover:bg-primary/20 transition-colors duration-300">
                  <span className="font-heading font-black text-primary text-xl">{sponsor.abbr}</span>
                </div>
                <h3 className="font-heading text-white font-bold text-lg mb-1">{sponsor.name}</h3>
                <p className="text-muted-foreground text-xs font-sans tracking-widest uppercase">{sponsor.category}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
