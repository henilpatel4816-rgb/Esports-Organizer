import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { Trophy, Star } from 'lucide-react';
import { useGetAchievements } from '@workspace/api-client-react';
import type { Achievement } from '@workspace/api-client-react';

const GAME_COLORS: Record<string, string> = {
  BGMI: '#0057FF',
  Valorant: '#FF4655',
  'Free Fire': '#FFB800',
  'Pokémon Unite': '#00AAFF',
};

function AchievementCard({ achievement, index }: { achievement: Achievement; index: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });
  const gameColor = GAME_COLORS[achievement.game] ?? '#0057FF';

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, x: index % 2 === 0 ? -60 : 60 }}
      animate={inView ? { opacity: 1, x: 0 } : {}}
      transition={{ duration: 0.7, delay: index * 0.08 }}
      className="relative flex gap-6 items-start"
      data-testid={`card-achievement-${achievement.id}`}
    >
      <div className="flex flex-col items-center">
        <div
          className="w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0 border-2"
          style={{ borderColor: gameColor, boxShadow: `0 0 18px ${gameColor}55` }}
        >
          <Trophy className="w-4 h-4" style={{ color: gameColor }} />
        </div>
        <div className="flex-1 w-px bg-gradient-to-b from-primary to-transparent mt-2 min-h-[48px]" />
      </div>

      <div
        className="flex-1 mb-8 p-5 rounded-sm border bg-card/60 backdrop-blur-md transition-all duration-300 group hover:shadow-[0_0_24px_rgba(0,87,255,0.2)]"
        style={{ borderColor: `${gameColor}33` }}
      >
        <div className="flex flex-wrap items-center gap-3 mb-2">
          <span
            className="text-xs font-heading font-bold tracking-widest uppercase px-2 py-0.5 rounded-sm"
            style={{ color: gameColor, background: `${gameColor}22`, border: `1px solid ${gameColor}44` }}
          >
            {achievement.year}
          </span>
          <span className="text-xs text-muted-foreground font-sans">{achievement.game}</span>
          {achievement.placement === '1st Place' && (
            <span className="flex items-center gap-1 text-xs text-yellow-400 font-bold">
              <Star className="w-3 h-3" /> Champion
            </span>
          )}
        </div>

        <h3 className="font-heading text-white font-bold text-base mb-1">{achievement.tournament}</h3>
        <div className="flex flex-wrap gap-4 text-sm mt-2">
          <span className="text-muted-foreground font-sans">
            Placement: <span className="text-white font-medium">{achievement.placement}</span>
          </span>
          {achievement.prize && (
            <span className="text-muted-foreground font-sans">
              Prize: <span style={{ color: gameColor }} className="font-bold">{achievement.prize}</span>
            </span>
          )}
        </div>
      </div>
    </motion.div>
  );
}

export function Achievements() {
  const { data: achievements, isLoading } = useGetAchievements();
  const sectionRef = useRef<HTMLElement>(null);
  const titleInView = useInView(sectionRef, { once: true, margin: '-100px' });

  return (
    <section id="achievements" ref={sectionRef} className="relative py-24 px-4 sm:px-8 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-[#050508] via-[#0A0A0F] to-[#050508]" />
      <div className="absolute inset-0 opacity-5"
        style={{
          backgroundImage: 'linear-gradient(#0057FF 1px, transparent 1px), linear-gradient(90deg, #0057FF 1px, transparent 1px)',
          backgroundSize: '64px 64px'
        }}
      />

      <div className="relative max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={titleInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <p className="font-mono text-primary text-xs tracking-[0.3em] uppercase mb-3">Hall of Fame</p>
          <h2 className="font-heading text-4xl md:text-5xl font-black text-white uppercase tracking-tight">
            Trophies &{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary">
              Achievements
            </span>
          </h2>
        </motion.div>

        {isLoading ? (
          <div className="flex justify-center">
            <div className="w-8 h-8 border-2 border-primary border-t-transparent rounded-full animate-spin" />
          </div>
        ) : (
          <div>
            {(achievements ?? []).map((a, i) => (
              <AchievementCard key={a.id} achievement={a} index={i} />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
