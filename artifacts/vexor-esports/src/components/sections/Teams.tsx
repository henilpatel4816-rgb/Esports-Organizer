import React, { useState } from 'react';
import { useGetTeam } from '@workspace/api-client-react';
import { motion, AnimatePresence } from 'framer-motion';
import { Github, Twitter, Twitch, Link as LinkIcon } from 'lucide-react';

const GAMES = ['Valorant', 'BGMI', 'Free Fire', 'Pokémon Unite'];

function PlayerCard({ player }: { player: any }) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.9 }}
      whileHover={{ scale: 1.05, rotateY: 5, rotateX: -5 }}
      style={{ perspective: 1000 }}
      className="glass-card group relative overflow-hidden"
    >
      <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent z-10" />
      
      {/* Fallback avatar if no image */}
      <div className="w-full h-64 bg-muted/20 relative">
        {player.avatar ? (
          <img src={player.avatar} alt={player.ign} className="w-full h-full object-cover mix-blend-luminosity grayscale group-hover:grayscale-0 transition-all duration-500" />
        ) : (
          <div className="w-full h-full flex items-center justify-center text-primary/20 font-heading text-6xl">{player.ign.substring(0, 2)}</div>
        )}
      </div>

      <div className="p-6 relative z-20 transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
        <div className="text-xs font-mono text-primary mb-1 uppercase tracking-widest">{player.role}</div>
        <h4 className="text-2xl font-heading font-bold text-white uppercase group-hover:text-primary transition-colors">{player.ign}</h4>
        <p className="text-muted-foreground font-sans text-sm mb-4">{player.name}</p>
        
        <div className="flex gap-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300 delay-100">
          <a href={player.socialLink} target="_blank" rel="noopener noreferrer" className="p-2 bg-primary/20 hover:bg-primary text-primary hover:text-white rounded transition-colors" data-testid={`social-${player.id}`}>
            <Twitter className="w-4 h-4" />
          </a>
        </div>
      </div>
      
      {/* Decorative border */}
      <div className="absolute inset-0 border-2 border-transparent group-hover:border-primary/50 transition-colors duration-300 z-30 pointer-events-none" />
    </motion.div>
  );
}

export function Teams() {
  const { data: players, isLoading } = useGetTeam();
  const [activeGame, setActiveGame] = useState(GAMES[0]);

  const filteredPlayers = players?.filter(p => p.game.toLowerCase() === activeGame.toLowerCase()) || [];

  return (
    <section id="teams" className="py-24 relative">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-heading font-bold text-white uppercase glow-text mb-4">The Rosters</h2>
          <div className="w-24 h-1 bg-primary mx-auto glow-box" />
        </div>

        <div className="flex flex-wrap justify-center gap-4 mb-12">
          {GAMES.map(game => (
            <button
              key={game}
              onClick={() => setActiveGame(game)}
              data-testid={`tab-${game}`}
              className={`px-6 py-2 font-heading uppercase text-sm tracking-widest transition-all relative overflow-hidden ${activeGame === game ? 'text-white' : 'text-muted-foreground hover:text-white'}`}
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
                filteredPlayers.map(player => (
                  <PlayerCard key={player.id} player={player} />
                ))
              ) : (
                <motion.div 
                  initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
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
