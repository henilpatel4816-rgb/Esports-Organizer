import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { useGetSponsors } from '@workspace/api-client-react';

const TIER_COLORS: Record<string, string> = {
  platinum: "#E5E4E2",
  gold: "#FFD700",
  silver: "#C0C0C0",
  partner: "#0057FF",
};

export function Sponsors() {
  const sectionRef = useRef<HTMLElement>(null);
  const inView = useInView(sectionRef, { once: true, margin: '-80px' });
  const { data: sponsors = [] } = useGetSponsors();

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
          <h2 className="font-['Orbitron'] text-4xl md:text-5xl font-black text-white uppercase tracking-tight">
            Partners &{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary">
              Sponsors
            </span>
          </h2>
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
          {sponsors.map((sponsor, i) => {
            const tierColor = TIER_COLORS[sponsor.tier] ?? "#0057FF";
            return (
              <motion.a
                key={sponsor.id}
                href={sponsor.website}
                target="_blank"
                rel="noopener noreferrer"
                initial={{ opacity: 0, y: 30 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: i * 0.1 }}
                data-testid={`card-sponsor-${i}`}
                className="group relative p-8 border bg-card/40 backdrop-blur-md text-center cursor-pointer transition-all duration-300 hover:-translate-y-2 hover:shadow-[0_8px_40px_rgba(0,87,255,0.2)]"
                style={{ borderColor: tierColor + "30" }}
              >
                <div className="absolute inset-0 bg-gradient-to-b from-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                <div className="relative">
                  <div
                    className="w-16 h-16 mx-auto mb-4 flex items-center justify-center overflow-hidden border transition-colors duration-300"
                    style={{ borderColor: tierColor + "50", background: tierColor + "12" }}
                  >
                    {sponsor.logo ? (
                      <img src={sponsor.logo} alt={sponsor.name} className="w-full h-full object-contain p-1" />
                    ) : (
                      <span className="font-['Orbitron'] font-black text-xl" style={{ color: tierColor }}>
                        {sponsor.abbr}
                      </span>
                    )}
                  </div>
                  <h3 className="font-['Orbitron'] text-white font-bold text-lg mb-1">{sponsor.name}</h3>
                  <p className="text-muted-foreground text-xs font-sans tracking-widest uppercase mb-2">{sponsor.category}</p>
                  <span
                    className="text-xs font-mono px-2 py-0.5 rounded border capitalize"
                    style={{ color: tierColor, borderColor: tierColor + "40", background: tierColor + "10" }}
                  >
                    {sponsor.tier}
                  </span>
                </div>
              </motion.a>
            );
          })}
        </div>
      </div>
    </section>
  );
}
