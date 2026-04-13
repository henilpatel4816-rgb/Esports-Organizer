import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Terminal } from 'lucide-react';

export function LoadingScreen() {
  const [progress, setProgress] = useState(0);
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress(p => {
        if (p >= 100) {
          clearInterval(interval);
          setTimeout(() => setIsVisible(false), 500);
          return 100;
        }
        return p + Math.floor(Math.random() * 10) + 1;
      });
    }, 100);
    return () => clearInterval(interval);
  }, []);

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.8, ease: "easeInOut" }}
          className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#0A0A0F]"
        >
          <div className="relative flex flex-col items-center">
            <motion.div 
              animate={{ rotateY: 360 }}
              transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
              className="w-24 h-24 mb-8 flex items-center justify-center border-2 border-primary rounded-lg glow-box relative"
            >
              <span className="text-5xl font-heading font-bold text-primary glow-text">V</span>
              <div className="absolute inset-0 bg-primary/20 animate-pulse rounded-lg" />
            </motion.div>
            
            <div className="w-64 h-1 bg-muted rounded-full overflow-hidden relative">
              <motion.div 
                className="absolute top-0 left-0 h-full bg-primary glow-box"
                style={{ width: `${progress}%` }}
              />
            </div>
            
            <div className="mt-4 flex items-center text-primary font-mono text-sm tracking-widest">
              <Terminal className="w-4 h-4 mr-2" />
              <span>INITIALIZING SYSTEM... {Math.min(progress, 100)}%</span>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
