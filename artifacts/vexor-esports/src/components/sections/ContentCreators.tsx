import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { useGetCreators } from "@workspace/api-client-react";

const PLATFORM_COLORS: Record<string, string> = {
  YouTube: "#FF0000",
  Twitch: "#9146FF",
  Instagram: "#E1306C",
  TikTok: "#010101",
  Twitter: "#1DA1F2",
};

const PLATFORM_ICONS: Record<string, string> = {
  YouTube: "▶",
  Twitch: "◈",
  Instagram: "◉",
  TikTok: "♪",
  Twitter: "✦",
};

export function ContentCreators() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(sectionRef, { once: true, margin: "-100px" });
  const { data: creators = [] } = useGetCreators();

  return (
    <section
      id="creators"
      ref={sectionRef}
      className="py-24 px-4 bg-[#0A0A0F] relative overflow-hidden"
    >
      <div className="absolute inset-0 bg-grid opacity-20 pointer-events-none" />
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#0057FF]/60 to-transparent" />

      <div className="max-w-6xl mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <p className="text-[#0057FF] font-mono text-sm tracking-[0.3em] uppercase mb-4">
            CONTENT ARMY
          </p>
          <h2 className="text-4xl md:text-5xl font-black font-['Orbitron'] glow-text mb-4">
            CONTENT CREATORS
          </h2>
          <p className="text-gray-400 max-w-xl mx-auto text-lg">
            The voices behind the brand — our creators who dominate every platform.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {creators.map((creator, i) => (
            <motion.a
              href={creator.link}
              target="_blank"
              rel="noopener noreferrer"
              key={creator.id}
              initial={{ opacity: 0, y: 40 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              whileHover={{ y: -8, scale: 1.02 }}
              className="glass-card rounded-xl p-6 flex flex-col items-center text-center cursor-pointer group relative overflow-hidden"
              style={{
                border: `1px solid ${PLATFORM_COLORS[creator.platform] ?? "#0057FF"}30`,
              }}
            >
              <div
                className="absolute inset-0 opacity-0 group-hover:opacity-10 transition-opacity duration-300 pointer-events-none"
                style={{
                  background: `radial-gradient(circle at center, ${PLATFORM_COLORS[creator.platform] ?? "#0057FF"}, transparent)`,
                }}
              />

              <div className="relative mb-4">
                <img
                  src={creator.avatar}
                  alt={creator.name}
                  className="w-20 h-20 rounded-full border-2 object-cover"
                  style={{ borderColor: PLATFORM_COLORS[creator.platform] ?? "#0057FF" }}
                />
                <span
                  className="absolute -bottom-1 -right-1 w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold"
                  style={{
                    background: PLATFORM_COLORS[creator.platform] ?? "#0057FF",
                    color: "#fff",
                  }}
                >
                  {PLATFORM_ICONS[creator.platform] ?? "●"}
                </span>
              </div>

              <h3 className="font-bold text-white text-lg font-['Orbitron'] leading-tight">
                {creator.name}
              </h3>
              <p
                className="text-sm font-mono mt-1"
                style={{ color: PLATFORM_COLORS[creator.platform] ?? "#0057FF" }}
              >
                {creator.handle}
              </p>

              <div className="mt-3 flex items-center gap-2 text-xs text-gray-400">
                <span
                  className="px-2 py-0.5 rounded-full font-mono text-xs"
                  style={{
                    background: (PLATFORM_COLORS[creator.platform] ?? "#0057FF") + "20",
                    color: PLATFORM_COLORS[creator.platform] ?? "#0057FF",
                    border: `1px solid ${PLATFORM_COLORS[creator.platform] ?? "#0057FF"}40`,
                  }}
                >
                  {creator.platform}
                </span>
                <span className="text-gray-500">·</span>
                <span className="text-gray-300 font-mono">{creator.game}</span>
              </div>

              <div className="mt-4 text-center">
                <span className="text-2xl font-black font-['Orbitron'] text-white">
                  {creator.followers}
                </span>
                <p className="text-xs text-gray-500 mt-0.5">followers</p>
              </div>

              {creator.bio && (
                <p className="mt-3 text-xs text-gray-500 leading-relaxed line-clamp-2">
                  {creator.bio}
                </p>
              )}
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
}
