import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { STUDIO_CONFIG } from '../data/studioData';
import { Activity } from 'lucide-react';

interface LoadingScreenProps {
  onComplete: () => void;
}

export const LoadingScreen: React.FC<LoadingScreenProps> = ({ onComplete }) => {
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsVisible(false);
      setTimeout(onComplete, 500); // Wait for exit animation
    }, 1400);

    return () => clearTimeout(timer);
  }, [onComplete]);

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          key="loader"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, x: '100%', transition: { duration: 0.5, ease: [0.76, 0, 0.24, 1] } }}
          className="fixed inset-0 z-50 bg-ink flex flex-col items-center justify-center overflow-hidden"
        >
          {/* Background Ambient Glow */}
          <div className="glow-blob-violet -top-20 -left-20" />
          <div className="glow-blob-lime -bottom-20 -right-20" />

          {/* Center Graphic Container */}
          <div className="relative flex flex-col items-center z-10 space-y-6">
            
            {/* SVG Heartbeat/Pulse ECG Line Animation */}
            <svg
              className="w-72 h-20 text-lime stroke-current overflow-visible"
              viewBox="0 0 300 100"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <motion.path
                d="M 0 50 L 80 50 L 100 20 L 120 85 L 140 10 L 160 65 L 180 50 L 300 50"
                strokeWidth="4"
                strokeLinecap="round"
                strokeLinejoin="round"
                initial={{ pathLength: 0, opacity: 0 }}
                animate={{ pathLength: 1, opacity: 1 }}
                transition={{ duration: 0.8, ease: "easeInOut" }}
              />
            </svg>

            {/* Logo Icon Spring Pop */}
            <motion.div
              initial={{ scale: 0, opacity: 0 }}
              animate={{ scale: [0, 1.25, 1], opacity: 1 }}
              transition={{ delay: 0.4, duration: 0.5, type: 'spring', stiffness: 300, damping: 15 }}
              className="w-16 h-16 rounded-full bg-gradient-to-tr from-violet to-coral flex items-center justify-center shadow-lime-glow"
            >
              <Activity className="w-9 h-9 text-lime animate-pulse" />
            </motion.div>

            {/* Studio Name & Tagline Fade Up */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6, duration: 0.4 }}
              className="text-center"
            >
              <h1 className="font-display font-extrabold text-3xl tracking-tight text-white">
                {STUDIO_CONFIG.studioName.toUpperCase()}
              </h1>
              <p className="text-lime text-xs font-semibold tracking-widest uppercase mt-1">
                {STUDIO_CONFIG.tagline}
              </p>
            </motion.div>

          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
