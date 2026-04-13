import { useRef, Suspense } from 'react';
import { motion, useInView, useScroll, useTransform } from 'framer-motion';
import { Canvas } from '@react-three/fiber';
import { Float, Stars } from '@react-three/drei';
import { Cpu, Zap, Users } from 'lucide-react';
import { CanvasErrorBoundary } from '@/components/ui/canvas-error-boundary';
import { WebGLCanvas } from '@/components/ui/webgl-canvas';

function ArenaScene() {
  return (
    <>
      <ambientLight intensity={0.3} />
      <directionalLight position={[5, 5, 5]} intensity={0.8} color="#0057FF" />
      <directionalLight position={[-5, 2, -5]} intensity={0.4} color="#00AAFF" />

      <Stars radius={80} depth={50} count={3000} factor={3} saturation={0} fade speed={0.5} />

      <Float speed={1.5} rotationIntensity={0.3} floatIntensity={0.5}>
        <mesh position={[0, 0, 0]}>
          <boxGeometry args={[4, 0.15, 6]} />
          <meshStandardMaterial color="#050510" roughness={0.3} metalness={0.9} />
        </mesh>

        {[-1.5, 0, 1.5].map((x, i) => (
          <mesh key={i} position={[x, 0.5, 0]}>
            <boxGeometry args={[0.8, 0.8, 0.6]} />
            <meshStandardMaterial color="#0A0A1A" roughness={0.2} metalness={0.95} emissive="#001830" emissiveIntensity={0.5} />
          </mesh>
        ))}

        <mesh position={[0, 0, -2.7]}>
          <boxGeometry args={[3.5, 2.5, 0.15]} />
          <meshStandardMaterial color="#020214" roughness={0.1} metalness={0.8} emissive="#001060" emissiveIntensity={0.4} />
        </mesh>

        <mesh position={[0, -0.08, 0]} rotation={[-Math.PI / 2, 0, 0]}>
          <planeGeometry args={[5, 8, 20, 20]} />
          <meshStandardMaterial color="#050510" roughness={0.4} metalness={0.6} wireframe opacity={0.3} transparent />
        </mesh>
      </Float>
    </>
  );
}

const features = [
  { icon: Cpu, title: 'High-Performance Rigs', desc: 'RTX 4090-powered stations, 360Hz monitors, and zero-lag peripherals.' },
  { icon: Users, title: 'Professional Coaching', desc: 'Dedicated strategy coaches, analysts, and mental performance trainers.' },
  { icon: Zap, title: '24/7 Practice Hours', desc: 'Round-the-clock access with structured scrimmage schedules and VOD reviews.' },
];

export function TrainingFacility() {
  const sectionRef = useRef<HTMLElement>(null);
  const inView = useInView(sectionRef, { once: true, margin: '-80px' });
  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ['start end', 'end start'] });
  const y = useTransform(scrollYProgress, [0, 1], [-30, 30]);

  return (
    <section id="den" ref={sectionRef} className="relative min-h-screen flex items-center overflow-hidden bg-[#050508]">
      <div className="absolute inset-0">
        <WebGLCanvas className="w-full h-full">
          <CanvasErrorBoundary>
            <Suspense fallback={<div className="w-full h-full bg-[#050508]" />}>
              <Canvas camera={{ position: [0, 2, 8], fov: 50 }} gl={{ alpha: true }}>
                <ArenaScene />
              </Canvas>
            </Suspense>
          </CanvasErrorBoundary>
        </WebGLCanvas>
      </div>

      <div className="absolute inset-0 bg-gradient-to-b from-[#050508]/80 via-transparent to-[#050508]/80" />
      <div className="absolute inset-0 bg-gradient-to-r from-[#050508]/90 via-transparent to-[#050508]/90" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-8 py-24 grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
        <motion.div
          initial={{ opacity: 0, x: -60 }}
          animate={inView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.9 }}
          style={{ y }}
        >
          <p className="font-mono text-primary text-xs tracking-[0.3em] uppercase mb-3">Our Base of Operations</p>
          <h2 className="font-heading text-4xl md:text-6xl font-black text-white uppercase tracking-tight mb-6">
            The{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary">
              Vexor Den
            </span>
          </h2>
          <p className="text-muted-foreground font-sans text-base leading-relaxed mb-10">
            Our facility is equipped with high-performance rigs and dedicated coaching staff. 
            The Vexor Den is where legends are forged — a dark, focused, purpose-built environment 
            designed for one thing: winning.
          </p>

          <div className="space-y-6">
            {features.map(({ icon: Icon, title, desc }, i) => (
              <motion.div
                key={title}
                initial={{ opacity: 0, x: -30 }}
                animate={inView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.6, delay: 0.2 + i * 0.15 }}
                className="flex gap-4 items-start"
                data-testid={`feature-den-${i}`}
              >
                <div className="w-10 h-10 flex-shrink-0 border border-primary/50 bg-primary/10 flex items-center justify-center">
                  <Icon className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <h4 className="font-heading text-white font-bold text-sm mb-1">{title}</h4>
                  <p className="text-muted-foreground font-sans text-sm">{desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ duration: 1, delay: 0.3 }}
          className="hidden md:flex flex-col items-center justify-center"
        >
          <div className="relative w-64 h-64 flex items-center justify-center">
            {[0, 1, 2].map((i) => (
              <motion.div
                key={i}
                animate={{ rotate: 360 }}
                transition={{ duration: 8 + i * 4, repeat: Infinity, ease: 'linear', direction: i % 2 === 0 ? 'normal' : 'reverse' }}
                className="absolute inset-0 border border-primary/20 rounded-full"
                style={{ transform: `scale(${0.6 + i * 0.2})` }}
              />
            ))}
            <div className="w-28 h-28 border-2 border-primary bg-primary/10 flex items-center justify-center shadow-[0_0_60px_rgba(0,87,255,0.4)]">
              <span className="font-heading font-black text-primary text-6xl">V</span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
