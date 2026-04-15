import { useState, useEffect } from "react";
import { useQueryClient } from "@tanstack/react-query";
import { useGetStats, useUpdateStats, getGetStatsQueryKey } from "@workspace/api-client-react";

export function StatsTab() {
  const qc = useQueryClient();
  const { data: stats, isLoading } = useGetStats();
  const updateStats = useUpdateStats();

  const [form, setForm] = useState({ totalPlayers: 0, tournamentsWon: 0, yearsActive: 0, globalRank: 0 });
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    if (stats) setForm({ totalPlayers: stats.totalPlayers, tournamentsWon: stats.tournamentsWon, yearsActive: stats.yearsActive, globalRank: stats.globalRank });
  }, [stats]);

  function handleChange(e: React.ChangeEvent<HTMLInputElement>) {
    setForm((f) => ({ ...f, [e.target.name]: Number(e.target.value) }));
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    updateStats.mutate(
      { data: form },
      {
        onSuccess: () => {
          qc.invalidateQueries({ queryKey: getGetStatsQueryKey() });
          setSaved(true);
          setTimeout(() => setSaved(false), 3000);
        },
      }
    );
  }

  const STAT_FIELDS = [
    { name: "totalPlayers", label: "Total Players", icon: "👤", description: "Number of active players across all rosters" },
    { name: "tournamentsWon", label: "Tournaments Won", icon: "🏆", description: "Total tournament championships won" },
    { name: "yearsActive", label: "Years Active", icon: "📅", description: "Years since the organization was founded" },
    { name: "globalRank", label: "Global Rank", icon: "🌏", description: "Current global ranking position" },
  ] as const;

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-xl font-black font-['Orbitron'] text-white">Organization Stats</h2>
          <p className="text-xs text-gray-500 font-mono mt-0.5">Displayed on the public About section</p>
        </div>
      </div>

      {isLoading ? (
        <div className="space-y-4">{[...Array(4)].map((_, i) => <div key={i} className="h-20 rounded-xl bg-white/5 animate-pulse" />)}</div>
      ) : (
        <form onSubmit={handleSubmit}>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
            {STAT_FIELDS.map((field) => (
              <div
                key={field.name}
                className="rounded-xl p-5"
                style={{ background: "rgba(0,87,255,0.05)", border: "1px solid #0057FF20" }}
              >
                <div className="flex items-center gap-2 mb-1">
                  <span className="text-xl">{field.icon}</span>
                  <label className="text-xs text-gray-400 font-mono uppercase tracking-widest">{field.label}</label>
                </div>
                <p className="text-xs text-gray-600 mb-3">{field.description}</p>
                <input
                  type="number"
                  name={field.name}
                  value={form[field.name]}
                  onChange={handleChange}
                  min={0}
                  className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white text-2xl font-black font-['Orbitron'] focus:outline-none focus:border-[#0057FF] transition-colors"
                />
              </div>
            ))}
          </div>

          <div className="flex items-center gap-4">
            <button
              type="submit"
              disabled={updateStats.isPending}
              className="px-6 py-3 rounded-lg font-bold font-mono text-sm text-white disabled:opacity-50 transition-all hover:scale-105"
              style={{ background: "linear-gradient(135deg, #0057FF, #00C6FF)" }}
            >
              {updateStats.isPending ? "Saving..." : "Save Stats"}
            </button>
            {saved && (
              <span className="text-green-400 font-mono text-sm flex items-center gap-2">
                <span className="w-2 h-2 bg-green-400 rounded-full" />
                Stats updated successfully!
              </span>
            )}
          </div>
        </form>
      )}
    </div>
  );
}
