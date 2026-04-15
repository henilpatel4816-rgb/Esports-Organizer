import { useState } from 'react';
import { useGetTeam } from '@workspace/api-client-react';
import type { GetTeamResponseItem } from '@workspace/api-client-react';
import { motion, AnimatePresence } from 'framer-motion';

const GAMES = ['Valorant', 'BGMI', 'Free Fire', 'Pokémon Unite'];

const SOCIAL_META: Record<string, { icon: string; color: string; label: string }> = {
  twitter:   { icon: "𝕏",  color: "#1DA1F2", label: "Twitter/X" },
  youtube:   { icon: "▶",  color: "#FF0000", label: "YouTube" },
  instagram: { icon: "◉",  color: "#E1306C", label: "Instagram" },
  tiktok:    { icon: "♪",  color: "#69C9D0", label: "TikTok" },
  twitch:    { icon: "◈",  color: "#9146FF", label: "Twitch" },
  facebook:  { icon: "f",  color: "#1877F2", label: "Facebook" },
};

function PlayerCard({ player }: { player: GetTeamResponseItem }) {
  const socialEntries = Object.entries(player.socialLinks ?? {}).filter(([, v]) => !!v);

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.9 }}
      whileHover={{ scale: 1.04, rotateY: 4, rotateX: -4 }}
      style={{ perspective: 1000 }}
      className="glass-card group relative overflow-hidden"
    >
      <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent z-10" />

      <div className="w-full h-64 bg-muted/20 relative">
        {player.avatar ? (
          <img
            src={player.avatar}
            alt={player.ign}
            className="w-full h-full object-cover mix-blend-luminosity grayscale group-hover:grayscale-0 transition-all duration-500"
            onError={(e) => { (e.target as HTMLImageElement).src = `https://api.dicebear.com/9.x/adventurer/svg?seed=${player.ign}`; }}
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center text-primary/20 font-['Orbitron'] text-6xl font-black">
            {player.ign.substring(0, 2)}
          </div>
        )}
      </div>

      <div className="p-6 relative z-20 transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
        <div className="text-xs font-mono text-primary mb-1 uppercase tracking-widest">{player.role}</div>
        <h4 className="text-2xl font-['Orbitron'] font-bold text-white uppercase group-hover:text-primary transition-colors">
          {player.ign}
        </h4>
        <p className="text-muted-foreground font-sans text-sm mb-4">{player.name}</p>

        {socialEntries.length > 0 && (
          <div className="flex gap-2 flex-wrap opacity-0 group-hover:opacity-100 transition-opacity duration-300 delay-100">
            {socialEntries.map(([platform, url]) => {
              const meta = SOCIAL_META[platform];
              if (!meta) return null;
              return (
                <a
                  key={platform}
                  href={url!}
                  target="_blank"
                  rel="noopener noreferrer"
                  title={meta.label}
                  className="w-8 h-8 rounded flex items-center justify-center text-sm transition-all duration-200 hover:scale-110"
                  style={{ background: meta.color + "25", color: meta.color, border: `1px solid ${meta.color}40` }}
                  data-testid={`social-${player.id}-${platform}`}
                >
                  {meta.icon}
                </a>
              );
            })}
          </div>
        )}
      </div>

      <div className="absolute inset-0 border-2 border-transparent group-hover:border-primary/50 transition-colors duration-300 z-30 pointer-events-none" />
    </motion.div>
  );
}

export function Teams() {
  const { data: players, isLoading } = useGetTeam();
  const [activeGame, setActiveGame] = useState(GAMES[0]);

  const filteredPlayers = players?.filter((p) => p.game.toLowerCase() === activeGame.toLowerCase()) ?? [];

  return (
    <section id="teams" className="py-24 relative">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-['Orbitron'] font-bold text-white uppercase glow-text mb-4">The Rosters</h2>
          <div className="w-24 h-1 bg-primary mx-auto glow-box" />
        </div>

        <div className="flex flex-wrap justify-center gap-4 mb-12">
          {GAMES.map((game) => (
            <button
              key={game}
              onClick={() => setActiveGame(game)}
              data-testid={`tab-${game}`}
              className={`px-6 py-2 font-['Orbitron'] uppercase text-sm tracking-widest transition-all relative overflow-hidden ${
                activeGame === game ? 'text-white' : 'text-muted-foreground hover:text-white'
              }`}
            >
              <span className="relative z-10">{game}</span>
              {activeGame === game && (
                <motion.div
                  layoutId="activeTab"
                  className="absolute inset-0 bg-primary/20 border border-primary"
                  initial={false}
                  transition={{ type: "spring", stiffness: 300, damping: 30 }}
                />
              )}
            </button>
          ))}
        </div>

        {isLoading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[...Array(4)].map((_, i) => (
              <div key={i} className="h-96 glass-card animate-pulse" />
            ))}
          </div>
        ) : (
          <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <AnimatePresence mode="popLayout">
              {filteredPlayers.length > 0 ? (
                filteredPlayers.map((player) => <PlayerCard key={player.id} player={player} />)
              ) : (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="col-span-full py-12 text-center text-muted-foreground font-mono"
                >
                  NO OPERATIVES FOUND FOR {activeGame.toUpperCase()}
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        )}
      </div>
    </section>
  );
}
