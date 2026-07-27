import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Flame, Clock, ArrowRight, User } from 'lucide-react';
import { CLASS_TYPES, INSTRUCTORS } from '../data/studioData';

interface ClassesSectionProps {
  onSelectClassType: (classTypeId: string) => void;
}

export const ClassesSection: React.FC<ClassesSectionProps> = ({ onSelectClassType }) => {
  // Store photo index per class card for short cross-fade loop
  const [photoIndices, setPhotoIndices] = useState<{ [key: string]: number }>({
    'hiit-circuit': 0,
    'dance-cardio': 0,
    'power-yoga': 0,
    'reformer-pilates': 0,
    'boxing-fit': 0,
    'strength-sculpt': 0,
  });

  useEffect(() => {
    const interval = setInterval(() => {
      setPhotoIndices((prev) => {
        const next = { ...prev };
        CLASS_TYPES.forEach((ct) => {
          next[ct.id] = (next[ct.id] + 1) % ct.photos.length;
        });
        return next;
      });
    }, 4000);

    return () => clearInterval(interval);
  }, []);

  return (
    <section id="classes" className="relative py-24 bg-ink-lift overflow-hidden">
      {/* Background Ambient Glow */}
      <div className="glow-blob-violet top-1/3 right-0 opacity-40" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header Title */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center space-x-2 bg-coral/10 border border-coral/30 px-4 py-1.5 rounded-full mb-4">
            <span className="pulse-dot" />
            <span className="font-sans text-xs font-bold uppercase tracking-widest text-coral">
              FIND YOUR CLASS
            </span>
          </div>
          <h2 className="font-display font-extrabold text-4xl sm:text-5xl text-white tracking-tight">
            Every Way to Move
          </h2>
          <p className="font-sans text-base sm:text-lg text-muted mt-4">
            From neon-lit cardio explosions to precise low-impact strength & alignment — find the format that powers your day.
          </p>
        </div>

        {/* Classes Card Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {CLASS_TYPES.map((cls) => {
            const currentPhoto = cls.photos[photoIndices[cls.id] || 0];

            return (
              <motion.div
                key={cls.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ type: 'spring', stiffness: 200, damping: 20 }}
                className="card-glass rounded-20px overflow-hidden card-wiggle group flex flex-col justify-between"
              >
                <div>
                  {/* Photo Tile with Cross-Fade Loop */}
                  <div className="relative h-56 w-full overflow-hidden bg-ink">
                    <AnimatePresence mode="wait">
                      <motion.img
                        key={currentPhoto}
                        src={currentPhoto}
                        alt={cls.name}
                        initial={{ opacity: 0.3, scale: 1.05 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0.3, scale: 0.95 }}
                        transition={{ duration: 0.7 }}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                    </AnimatePresence>

                    {/* Intensity Badge */}
                    <div className="absolute top-4 left-4 bg-ink/80 backdrop-blur-md px-3 py-1 rounded-full border border-white/10 flex items-center space-x-1.5">
                      <Flame className={`w-3.5 h-3.5 ${cls.intensity === 'High Intensity' ? 'text-coral' : 'text-lime'}`} />
                      <span className="text-xs font-bold text-white">{cls.intensity}</span>
                    </div>

                    {/* Duration / Calories Badge */}
                    <div className="absolute top-4 right-4 bg-ink/80 backdrop-blur-md px-3 py-1 rounded-full border border-white/10 flex items-center space-x-1">
                      <Clock className="w-3.5 h-3.5 text-muted" />
                      <span className="text-xs text-muted font-medium">{cls.duration}</span>
                    </div>
                  </div>

                  {/* Card Content Body */}
                  <div className="p-6 space-y-4">
                    <div className="flex items-center justify-between">
                      <h3 className="font-display font-bold text-2xl text-white group-hover:text-lime transition-colors">
                        {cls.name}
                      </h3>
                    </div>

                    {/* Vibe Tags */}
                    <div className="flex flex-wrap gap-1.5">
                      {cls.tags.map((tag, idx) => (
                        <span
                          key={idx}
                          className="text-[11px] font-semibold text-lime bg-lime/10 border border-lime/20 px-2.5 py-0.5 rounded-full"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>

                    <p className="text-sm text-muted line-clamp-3 leading-relaxed">
                      {cls.description}
                    </p>

                    {/* Instructor Chips */}
                    <div className="pt-2 border-t border-white/10">
                      <span className="text-[11px] uppercase tracking-wider text-muted font-bold block mb-2">
                        Taught by:
                      </span>
                      <div className="flex items-center space-x-2 flex-wrap gap-y-2">
                        {cls.instructors.map((instName, i) => {
                          const instObj = INSTRUCTORS.find((ins) => ins.name === instName);
                          return (
                            <div
                              key={i}
                              className="bg-violet/15 border border-violet/30 px-2.5 py-1 rounded-full flex items-center space-x-2"
                            >
                              {instObj ? (
                                <img
                                  src={instObj.avatar}
                                  alt={instName}
                                  className="w-5 h-5 rounded-full object-cover"
                                />
                              ) : (
                                <User className="w-3.5 h-3.5 text-violet-glow" />
                              )}
                              <span className="text-xs font-semibold text-white">{instName}</span>
                            </div>
                          );
                        })}
                      </div>
                    </div>

                  </div>
                </div>

                {/* Bottom Action Footer Link */}
                <div className="p-6 pt-0">
                  <button
                    onClick={() => onSelectClassType(cls.id)}
                    className="w-full btn-squish bg-white/5 hover:bg-lime text-white hover:text-ink font-display font-bold text-sm py-3 rounded-xl border border-white/10 hover:border-lime transition-all flex items-center justify-center space-x-2 group/btn shadow-lime-glow"
                  >
                    <span>See This Week's Times</span>
                    <ArrowRight className="w-4 h-4 transform group-hover/btn:translate-x-1 transition-transform" />
                  </button>
                </div>

              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
};
