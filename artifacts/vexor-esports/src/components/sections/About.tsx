import { Suspense } from 'react';
import { useGetStats } from '@workspace/api-client-react';
import { motion } from 'framer-motion';
import { Canvas } from '@react-three/fiber';
import { Box, Float, OrbitControls } from '@react-three/drei';
import { CanvasErrorBoundary } from '@/components/ui/canvas-error-boundary';
import { WebGLCanvas } from '@/components/ui/webgl-canvas';

function ShieldScene() {
  return (
    <>
      <ambientLight intensity={0.5} />
      <pointLight position={[10, 10, 10]} color="#0057FF" intensity={2} />
      <pointLight position={[-10, -10, -10]} color="#00AAFF" intensity={1} />
      
      <Float speed={2} rotationIntensity={0.5} floatIntensity={1}>
        <group rotation={[0, Math.PI / 4, 0]}>
          <Box args={[2, 3, 0.5]} position={[0, 0, 0]}>
            <meshStandardMaterial color="#0A0A0F" roughness={0.2} metalness={0.8} />
          </Box>
          <Box args={[2.2, 3.2, 0.1]} position={[0, 0, -0.3]}>
            <meshStandardMaterial color="#0057FF" emissive="#0057FF" emissiveIntensity={0.5} />
          </Box>
          <Box args={[0.5, 1, 0.6]} position={[0, 0.5, 0.1]}>
            <meshStandardMaterial color="#00AAFF" emissive="#00AAFF" emissiveIntensity={1} />
          </Box>
        </group>
      </Float>
      <OrbitControls enableZoom={false} autoRotate autoRotateSpeed={2} />
    </>
  );
}

function StatCounter({ label, value, delay = 0 }: { label: string, value: number, delay?: number }) {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay }}
      className="glass-card p-6 flex flex-col items-center justify-center text-center relative overflow-hidden group"
    >
      <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-primary to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
      <motion.span 
        initial={{ scale: 0.5 }}
        whileInView={{ scale: 1 }}
        viewport={{ once: true }}
        transition={{ type: "spring", stiffness: 100, delay: delay + 0.2 }}
        className="text-4xl md:text-5xl font-heading font-bold text-white mb-2 glow-text"
      >
        {value}
      </motion.span>
      <span className="text-sm font-sans text-muted-foreground uppercase tracking-wider">{label}</span>
    </motion.div>
  );
}

export function About() {
  const { data: stats, isLoading } = useGetStats();

  return (
    <section id="about" className="py-24 relative w-full bg-grid">
      <div className="container mx-auto px-4 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="flex flex-col justify-center h-[400px] lg:h-[600px] relative glass-card"
          >
            <div className="absolute inset-0 z-0">
              <WebGLCanvas className="w-full h-full">
                <CanvasErrorBoundary>
                  <Suspense fallback={null}>
                    <Canvas camera={{ position: [0, 0, 6], fov: 45 }}>
                      <ShieldScene />
                    </Canvas>
                  </Suspense>
                </CanvasErrorBoundary>
              </WebGLCanvas>
            </div>
            <div className="absolute bottom-6 left-0 right-0 text-center pointer-events-none">
              <span className="text-primary/50 font-mono text-xs tracking-[0.2em] uppercase">Vexor Shield Protocol Active</span>
            </div>
          </motion.div>
          
          <div className="flex flex-col space-y-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="text-sm font-mono text-primary tracking-widest mb-2">Initialize Origin</h2>
              <h3 className="text-4xl md:text-5xl font-heading font-bold text-white uppercase glow-text mb-6">
                Built For Champions
              </h3>
              <p className="text-lg text-muted-foreground font-sans leading-relaxed border-l-2 border-primary pl-6">
                Vexor Esports is a competitive gaming organization built for champions. We train, compete, and conquer. Our mission is to dominate every arena we enter, pushing the boundaries of human performance in digital worlds.
              </p>
            </motion.div>

            {isLoading ? (
              <div className="grid grid-cols-2 gap-4">
                {[...Array(4)].map((_, i) => (
                  <div key={i} className="h-32 glass-card animate-pulse" />
                ))}
              </div>
            ) : stats ? (
              <div className="grid grid-cols-2 gap-4">
                <StatCounter label="Total Players" value={stats.totalPlayers} delay={0.1} />
                <StatCounter label="Tournaments Won" value={stats.tournamentsWon} delay={0.2} />
                <StatCounter label="Years Active" value={stats.yearsActive} delay={0.3} />
                <StatCounter label="Global Rank" value={stats.globalRank} delay={0.4} />
              </div>
            ) : null}
          </div>

        </div>
      </div>
    </section>
  );
}
