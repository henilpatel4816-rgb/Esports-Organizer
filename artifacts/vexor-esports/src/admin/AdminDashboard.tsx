import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useAdmin } from "./AdminContext";
import { PlayersTab } from "./tabs/PlayersTab";
import { MatchesTab } from "./tabs/MatchesTab";
import { AchievementsTab } from "./tabs/AchievementsTab";
import { CreatorsTab } from "./tabs/CreatorsTab";
import { SponsorsTab } from "./tabs/SponsorsTab";
import { StatsTab } from "./tabs/StatsTab";

const TABS = [
  { id: "players", label: "Players", icon: "👤" },
  { id: "matches", label: "Matches", icon: "⚔️" },
  { id: "achievements", label: "Achievements", icon: "🏆" },
  { id: "creators", label: "Creators", icon: "🎥" },
  { id: "sponsors", label: "Sponsors", icon: "🤝" },
  { id: "stats", label: "Stats", icon: "📊" },
] as const;

type TabId = (typeof TABS)[number]["id"];

export function AdminDashboard() {
  const [activeTab, setActiveTab] = useState<TabId>("players");
  const { logout } = useAdmin();

  return (
    <div className="min-h-screen bg-[#0A0A0F] text-white">
      <div className="absolute inset-0 bg-grid opacity-10 pointer-events-none" />

      <header
        className="sticky top-0 z-50 flex items-center justify-between px-6 py-4"
        style={{
          background: "rgba(10,10,15,0.95)",
          borderBottom: "1px solid #0057FF20",
          backdropFilter: "blur(12px)",
        }}
      >
        <div className="flex items-center gap-3">
          <div
            className="w-9 h-9 rounded-full flex items-center justify-center"
            style={{ background: "linear-gradient(135deg, #0057FF, #00C6FF)" }}
          >
            <span className="text-sm font-black font-['Orbitron'] text-white">V</span>
          </div>
          <div>
            <h1 className="font-black font-['Orbitron'] text-sm tracking-widest text-white">
              VEXOR ADMIN
            </h1>
            <p className="text-xs text-gray-500 font-mono">Command Center</p>
          </div>
        </div>

        <div className="flex items-center gap-4">
          <a
            href="/"
            onClick={() => { window.location.hash = ""; }}
            className="text-xs text-gray-400 hover:text-[#0057FF] transition-colors font-mono tracking-widest"
          >
            ← LIVE SITE
          </a>
          <button
            onClick={() => { logout(); window.location.hash = ""; window.location.replace("/"); }}
            className="text-xs text-red-400 hover:text-red-300 transition-colors font-mono tracking-widest px-3 py-1.5 rounded border border-red-400/20 hover:border-red-400/40"
          >
            LOGOUT
          </button>
        </div>
      </header>

      <div className="flex">
        <nav
          className="w-52 min-h-screen sticky top-[65px] self-start pt-6 px-3 shrink-0"
          style={{ borderRight: "1px solid #0057FF10" }}
        >
          {TABS.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg mb-1 text-sm font-mono tracking-wide transition-all duration-200 text-left ${
                activeTab === tab.id
                  ? "text-white"
                  : "text-gray-500 hover:text-gray-300 hover:bg-white/5"
              }`}
              style={
                activeTab === tab.id
                  ? { background: "rgba(0,87,255,0.15)", border: "1px solid #0057FF30", color: "#fff" }
                  : { border: "1px solid transparent" }
              }
            >
              <span>{tab.icon}</span>
              <span>{tab.label}</span>
              {activeTab === tab.id && (
                <span className="ml-auto w-1.5 h-1.5 rounded-full bg-[#0057FF]" />
              )}
            </button>
          ))}
        </nav>

        <main className="flex-1 p-6 min-w-0">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, x: 16 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -16 }}
              transition={{ duration: 0.2 }}
            >
              {activeTab === "players" && <PlayersTab />}
              {activeTab === "matches" && <MatchesTab />}
              {activeTab === "achievements" && <AchievementsTab />}
              {activeTab === "creators" && <CreatorsTab />}
              {activeTab === "sponsors" && <SponsorsTab />}
              {activeTab === "stats" && <StatsTab />}
            </motion.div>
          </AnimatePresence>
        </main>
      </div>
    </div>
  );
}
