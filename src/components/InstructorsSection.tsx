import React from 'react';
import { motion } from 'framer-motion';
import { Instagram, Sparkles } from 'lucide-react';
import { INSTRUCTORS } from '../data/studioData';

export const InstructorsSection: React.FC = () => {
  return (
    <section id="instructors" className="relative py-24 bg-ink overflow-hidden">
      {/* Background Ambient Glow */}
      <div className="glow-blob-violet top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 opacity-30" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header Title */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center space-x-2 bg-coral/10 border border-coral/30 px-4 py-1.5 rounded-full mb-4">
            <span className="pulse-dot" />
            <span className="font-sans text-xs font-bold uppercase tracking-widest text-coral">
              MEET THE CREW
            </span>
          </div>
          <h2 className="font-display font-extrabold text-4xl sm:text-5xl text-white tracking-tight">
            The People Behind the Energy
          </h2>
          <p className="font-sans text-base sm:text-lg text-muted mt-3">
            Elite movement specialists, playlist curators, and high-vibe motivators dedicated to pushing your limits.
          </p>
        </div>

        {/* Instructor Roster Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10">
          {INSTRUCTORS.map((ins) => (
            <motion.div
              key={ins.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ type: 'spring', stiffness: 200, damping: 20 }}
              className="card-glass rounded-28px p-8 text-center flex flex-col items-center group card-wiggle relative"
            >
              {/* Circular Photo with Gradient Ring (Rotates slowly on hover) */}
              <div className="relative mb-6">
                <div className="w-36 h-36 rounded-full p-1 bg-gradient-to-tr from-violet via-coral to-lime group-hover:rotate-180 transition-transform duration-1000 ease-in-out shadow-coral-glow">
                  <img
                    src={ins.avatar}
                    alt={ins.name}
                    className="w-full h-full rounded-full object-cover border-2 border-ink group-hover:scale-105 transition-transform duration-300"
                  />
                </div>
                <div className="absolute -bottom-2 right-2 bg-lime text-ink p-1.5 rounded-full shadow-lime-glow">
                  <Sparkles className="w-4 h-4" />
                </div>
              </div>

              {/* Info */}
              <h3 className="font-display font-extrabold text-2xl text-white group-hover:text-lime transition-colors">
                {ins.name}
              </h3>
              
              <span className="text-xs font-bold text-coral bg-coral/10 px-3 py-1 rounded-full mt-2 mb-3">
                {ins.role}
              </span>

              <p className="text-sm font-semibold text-lime mb-2">
                Specialty: {ins.specialty}
              </p>

              <p className="text-xs text-muted leading-relaxed mb-6">
                "{ins.bio}"
              </p>

              {/* Instagram Handle Link */}
              <a
                href={`https://instagram.com/${ins.instagram.replace('@', '')}`}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-squish inline-flex items-center space-x-2 text-xs font-bold text-white bg-white/5 hover:bg-white/10 px-4 py-2 rounded-full border border-white/10 hover:border-lime transition-all"
              >
                <Instagram className="w-4 h-4 text-coral" />
                <span>{ins.instagram}</span>
              </a>

            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
};
