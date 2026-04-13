import React from 'react';
import { useGetMatches } from '@workspace/api-client-react';
import { motion } from 'framer-motion';

function StatusBadge({ status }: { status: string }) {
  const getStyles = () => {
    switch (status.toLowerCase()) {
      case 'live':
        return 'bg-destructive/20 text-destructive border-destructive animate-pulse';
      case 'won':
        return 'bg-green-500/20 text-green-400 border-green-500';
      case 'lost':
        return 'bg-muted text-muted-foreground border-muted-foreground/30';
      case 'upcoming':
        return 'bg-primary/20 text-primary border-primary';
      default:
        return 'bg-muted text-muted-foreground border-muted-foreground/30';
    }
  };

  return (
    <span className={`px-3 py-1 text-xs font-mono uppercase tracking-widest border rounded ${getStyles()}`}>
      {status}
    </span>
  );
}

export function MatchSchedule() {
  const { data: matches, isLoading } = useGetMatches();

  const upcomingMatches = matches?.filter(m => m.status === 'Upcoming' || m.status === 'Live') || [];

  return (
    <section id="matches" className="py-24 bg-grid border-y border-border">
      
      {/* Marquee */}
      {upcomingMatches.length > 0 && (
        <div className="w-full overflow-hidden bg-primary/10 border-y border-primary/30 py-3 mb-16 flex relative">
          <div className="absolute left-0 top-0 bottom-0 w-24 bg-gradient-to-r from-background to-transparent z-10" />
          <div className="absolute right-0 top-0 bottom-0 w-24 bg-gradient-to-l from-background to-transparent z-10" />
          <motion.div
            animate={{ x: [0, -1000] }}
            transition={{ repeat: Infinity, duration: 20, ease: "linear" }}
            className="flex whitespace-nowrap gap-12 px-12"
          >
            {[...upcomingMatches, ...upcomingMatches, ...upcomingMatches].map((match, i) => (
              <div key={i} className="flex items-center text-sm font-mono text-white/80">
                <span className="text-primary font-bold mr-2">{match.game}</span>
                <span>VS {match.opponent}</span>
                <span className="mx-2 opacity-50">•</span>
                <span>{new Date(match.date).toLocaleDateString()}</span>
              </div>
            ))}
          </motion.div>
        </div>
      )}

      <div className="container mx-auto px-4">
        <div className="mb-12">
          <h2 className="text-4xl font-heading font-bold text-white uppercase glow-text">Match Intel</h2>
        </div>

        <div className="glass-card overflow-x-auto">
          {isLoading ? (
            <div className="p-8 text-center text-primary font-mono animate-pulse">DECRYPTING MATCH DATA...</div>
          ) : matches && matches.length > 0 ? (
            <table className="w-full text-left font-sans">
              <thead>
                <tr className="border-b border-border bg-black/40">
                  <th className="p-4 text-xs font-mono text-muted-foreground uppercase tracking-widest">Date</th>
                  <th className="p-4 text-xs font-mono text-muted-foreground uppercase tracking-widest">Tournament</th>
                  <th className="p-4 text-xs font-mono text-muted-foreground uppercase tracking-widest">Game</th>
                  <th className="p-4 text-xs font-mono text-muted-foreground uppercase tracking-widest">Opponent</th>
                  <th className="p-4 text-xs font-mono text-muted-foreground uppercase tracking-widest">Result</th>
                  <th className="p-4 text-xs font-mono text-muted-foreground uppercase tracking-widest">Status</th>
                </tr>
              </thead>
              <tbody>
                {matches.map((match, i) => (
                  <motion.tr 
                    initial={{ opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.1 }}
                    key={match.id} 
                    className="border-b border-border/50 hover:bg-white/5 transition-colors"
                  >
                    <td className="p-4 text-sm text-white/80">{new Date(match.date).toLocaleDateString()}</td>
                    <td className="p-4 font-heading text-white">{match.tournament}</td>
                    <td className="p-4 text-sm text-primary">{match.game}</td>
                    <td className="p-4 font-heading font-bold text-white uppercase">{match.opponent}</td>
                    <td className="p-4 font-mono text-white/90">{match.score || '-'}</td>
                    <td className="p-4"><StatusBadge status={match.status} /></td>
                  </motion.tr>
                ))}
              </tbody>
            </table>
          ) : (
            <div className="p-8 text-center text-muted-foreground font-mono">NO MATCH DATA FOUND</div>
          )}
        </div>
      </div>
    </section>
  );
}
