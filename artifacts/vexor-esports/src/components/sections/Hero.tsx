import { Suspense } from 'react';
import { Canvas } from '@react-three/fiber';
import { TorusKnot, OrbitControls, Sparkles, Float, Stars } from '@react-three/drei';
import { motion } from 'framer-motion';
import { ChevronDown } from 'lucide-react';
import { CanvasErrorBoundary } from '@/components/ui/canvas-error-boundary';
import { WebGLCanvas } from '@/components/ui/webgl-canvas';

function Scene() {
  return (
    <>
      <ambientLight intensity={0.5} />
      <directionalLight position={[10, 10, 5]} intensity={1} color="#0057FF" />
      <directionalLight position={[-10, -10, -5]} intensity={0.5} color="#00AAFF" />
      
      <Float speed={2} rotationIntensity={1} floatIntensity={2}>
        <TorusKnot args={[1.5, 0.4, 256, 64]} position={[0, 0, 0]}>
          <meshStandardMaterial color="#0A0A0F" roughness={0.1} metalness={0.8} />
          <lineBasicMaterial color="#0057FF" />
        </TorusKnot>
      </Float>
      
      <Sparkles count={500} scale={12} size={2} speed={0.4} color="#00AAFF" />
      <Stars radius={100} depth={50} count={5000} factor={4} saturation={0} fade speed={1} />
      
      <OrbitControls enableZoom={false} enablePan={false} autoRotate autoRotateSpeed={0.5} />
    </>
  );
}

export function Hero() {
  return (
    <section id="hero" className="relative w-full h-screen overflow-hidden bg-background">
      <div className="absolute inset-0 z-0">
        <WebGLCanvas
          className="w-full h-full"
          fallback={
            <div className="w-full h-full bg-gradient-to-b from-[#050510] to-[#0A0A0F] flex items-center justify-center">
              <motion.div
                animate={{ rotate: 360, scale: [1, 1.1, 1] }}
                transition={{ duration: 6, repeat: Infinity, ease: 'linear' }}
                className="w-80 h-80 border border-primary/10 rounded-full"
              />
            </div>
          }
        >
          <CanvasErrorBoundary>
            <Suspense fallback={null}>
              <Canvas camera={{ position: [0, 0, 8], fov: 45 }}>
                <Scene />
              </Canvas>
            </Suspense>
          </CanvasErrorBoundary>
        </WebGLCanvas>
      </div>
      
      <div className="absolute inset-0 z-10 bg-gradient-to-b from-transparent via-background/50 to-background flex flex-col items-center justify-center px-4 pointer-events-none">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.5 }}
          className="text-center"
        >
          <h1 className="text-6xl md:text-8xl font-heading font-black text-white mb-4 tracking-tighter glow-text uppercase">
            Vexor Esports
          </h1>
          <p className="text-xl md:text-3xl text-secondary font-sans font-medium mb-12 tracking-widest uppercase glow-text">
            Dominate the Game
          </p>
          
          <div className="flex flex-col sm:flex-row items-center justify-center gap-6 pointer-events-auto">
            <a 
              href="#teams" 
              data-testid="link-meet-team"
              className="px-8 py-4 bg-primary text-white font-heading font-bold text-lg rounded-none relative overflow-hidden group transition-all hover:glow-box"
            >
              <span className="relative z-10">Meet the Team</span>
              <div className="absolute inset-0 bg-white/20 transform -translate-x-full group-hover:translate-x-0 transition-transform duration-300 ease-in-out" />
              <div className="absolute inset-0 border border-white/50" />
            </a>
            
            <a 
              href="#matches" 
              data-testid="link-view-matches"
              className="px-8 py-4 bg-transparent text-white font-heading font-bold text-lg rounded-none relative overflow-hidden group transition-all border border-primary hover:bg-primary/10 hover:glow-box"
            >
              <span className="relative z-10">View Matches</span>
              <div className="absolute inset-0 bg-primary/10 transform translate-y-full group-hover:translate-y-0 transition-transform duration-300 ease-in-out" />
            </a>
          </div>
        </motion.div>
      </div>
      
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 1 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center"
      >
        <span className="text-muted-foreground font-mono text-xs mb-2 tracking-widest uppercase">Scroll</span>
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
        >
          <ChevronDown className="w-6 h-6 text-primary" />
        </motion.div>
      </motion.div>
    </section>
  );
}
