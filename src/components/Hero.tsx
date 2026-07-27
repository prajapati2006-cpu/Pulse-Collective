import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, CheckCircle2, ChevronRight, MapPin } from 'lucide-react';
import { STUDIO_CONFIG, CLASS_TYPES, SCHEDULE_SLOTS, HERO_MOSAIC_IMAGES, ClassSlot } from '../data/studioData';

interface HeroProps {
  onSelectSlot: (slot: ClassSlot) => void;
}

export const Hero: React.FC<HeroProps> = ({ onSelectSlot }) => {
  // Widget filter state
  const [selectedClassType, setSelectedClassType] = useState<string>('hiit-circuit');
  const [selectedDay, setSelectedDay] = useState<'Mon' | 'Tue' | 'Wed' | 'Thu' | 'Fri' | 'Sat' | 'Sun'>('Mon');
  const [reservedSlotId, setReservedSlotId] = useState<string | null>(null);

  // Mosaic Shuffle Tile state
  const [tileImages, setTileImages] = useState<string[]>(HERO_MOSAIC_IMAGES.slice(0, 9));

  // Independent randomized tile image cross-fade loop
  useEffect(() => {
    const interval = setInterval(() => {
      const randomTileIndex = Math.floor(Math.random() * 9);
      const randomImageIndex = Math.floor(Math.random() * HERO_MOSAIC_IMAGES.length);
      const newImage = HERO_MOSAIC_IMAGES[randomImageIndex];

      setTileImages((prev) => {
        const next = [...prev];
        next[randomTileIndex] = newImage;
        return next;
      });
    }, 3200);

    return () => clearInterval(interval);
  }, []);

  // Filter matching slots for the widget
  const filteredSlots = SCHEDULE_SLOTS.filter(
    (s) => s.classTypeId === selectedClassType && s.day === selectedDay
  );

  const daysList: ('Mon' | 'Tue' | 'Wed' | 'Thu' | 'Fri' | 'Sat' | 'Sun')[] = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];

  const handleReserve = (slot: ClassSlot) => {
    setReservedSlotId(slot.id);
    onSelectSlot(slot);
  };

  return (
    <section className="relative min-h-screen pt-28 pb-16 lg:pt-36 lg:pb-24 overflow-hidden bg-ink flex items-center">
      {/* Background Mesh Gradient Glow Blobs */}
      <div className="glow-blob-violet top-0 left-0" />
      <div className="glow-blob-coral bottom-0 right-0 opacity-70" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Column: 45% Text & Trial Widget */}
          <div className="lg:col-span-6 flex flex-col space-y-6">
            
            {/* Section Label + Metro Landmark */}
            <div className="flex flex-wrap items-center gap-2">
              <div className="inline-flex items-center space-x-2 bg-white/5 border border-white/10 px-4 py-1.5 rounded-full">
                <span className="pulse-dot" />
                <span className="font-sans text-xs font-bold uppercase tracking-widest text-coral">
                  {STUDIO_CONFIG.membersCount} MEMBERS AND COUNTING
                </span>
              </div>

              <div className="inline-flex items-center space-x-1.5 bg-lime/10 border border-lime/30 px-3 py-1 rounded-full text-xs font-bold text-lime">
                <MapPin className="w-3.5 h-3.5" />
                <span>{STUDIO_CONFIG.landmark}</span>
              </div>
            </div>

            {/* Main Headline H1 */}
            <h1 className="font-display font-extrabold text-4xl sm:text-6xl lg:text-7xl tracking-tight text-white leading-[1.05]">
              Sweat Together. <br />
              <span className="text-lime drop-shadow-sm">Glow</span> Forever.
            </h1>

            {/* Body Description */}
            <p className="font-sans text-base sm:text-lg text-muted max-w-xl leading-relaxed">
              {STUDIO_CONFIG.classesPerWeek} classes a week across HIIT, dance, yoga and strength — pick your vibe, we'll bring the electric energy.
            </p>

            {/* INSTANT TRIAL BOOKING WIDGET */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, type: 'spring', stiffness: 200 }}
              className="card-glass-lg border-t-4 border-t-lime p-5 sm:p-6 shadow-violet-glow relative overflow-hidden"
            >
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center space-x-2">
                  <Sparkles className="w-5 h-5 text-lime animate-spin-slow" />
                  <h3 className="font-display font-bold text-lg text-white">Instant Class Finder</h3>
                </div>
                <span className="text-xs text-lime bg-lime/10 px-2.5 py-1 rounded-full font-semibold border border-lime/30">
                  Step 1 & 2 Demo
                </span>
              </div>

              {/* Step 1: Pick Class Type Chips */}
              <div className="mb-4">
                <label className="block text-xs font-semibold uppercase tracking-wider text-muted mb-2">
                  1. Select Vibe / Class Type
                </label>
                <div className="flex flex-wrap gap-2">
                  {CLASS_TYPES.map((ct) => (
                    <button
                      key={ct.id}
                      onClick={() => setSelectedClassType(ct.id)}
                      className={`text-xs font-semibold px-3 py-1.5 rounded-full transition-all btn-squish ${
                        selectedClassType === ct.id
                          ? 'bg-lime text-ink font-bold shadow-lime-glow'
                          : 'bg-white/5 text-muted hover:text-white hover:bg-white/10'
                      }`}
                    >
                      {ct.name}
                    </button>
                  ))}
                </div>
              </div>

              {/* Step 2: Pick Day Horizontal Chips */}
              <div className="mb-4">
                <label className="block text-xs font-semibold uppercase tracking-wider text-muted mb-2">
                  2. Select Day
                </label>
                <div className="flex space-x-2 overflow-x-auto no-scrollbar pb-1">
                  {daysList.map((day) => (
                    <button
                      key={day}
                      onClick={() => setSelectedDay(day)}
                      className={`text-xs font-bold px-4 py-2 rounded-xl min-w-[54px] transition-all btn-squish flex flex-col items-center ${
                        selectedDay === day
                          ? 'bg-gradient-to-r from-violet to-coral text-white shadow-coral-glow scale-105'
                          : 'bg-white/5 text-muted hover:text-white border border-white/5'
                      }`}
                    >
                      <span>{day}</span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Live Matching Slots Output */}
              <div className="border-t border-white/10 pt-4 space-y-2.5">
                <div className="flex items-center justify-between text-xs font-semibold text-muted">
                  <span>Available Slots ({filteredSlots.length})</span>
                  <span className="text-coral">● Live Spot Count</span>
                </div>

                {filteredSlots.length > 0 ? (
                  filteredSlots.map((slot) => (
                    <motion.div
                      key={slot.id}
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      className="flex items-center justify-between bg-ink-lift/90 p-3 rounded-xl border border-violet/20 hover:border-lime/40 transition-colors group"
                    >
                      <div className="flex items-center space-x-3">
                        <img
                          src={slot.instructorAvatar}
                          alt={slot.instructorName}
                          className="w-9 h-9 rounded-full object-cover border border-coral"
                        />
                        <div>
                          <div className="flex items-center space-x-2">
                            <span className="font-display font-bold text-sm text-lime">{slot.time}</span>
                            <span className="text-xs text-white/70">({slot.studioRoom})</span>
                          </div>
                          <p className="text-xs text-muted">with {slot.instructorName}</p>
                        </div>
                      </div>

                      <div className="flex items-center space-x-3">
                        <span className="hidden sm:inline-block text-xs font-semibold text-coral bg-coral/10 px-2 py-0.5 rounded">
                          {slot.spotsLeft} spots left
                        </span>
                        <button
                          onClick={() => handleReserve(slot)}
                          className={`btn-squish font-display font-bold text-xs px-3.5 py-1.5 rounded-full flex items-center space-x-1 transition-all ${
                            reservedSlotId === slot.id
                              ? 'bg-emerald-500 text-white'
                              : 'bg-lime text-ink hover:bg-lime-hover shadow-lime-glow'
                          }`}
                        >
                          {reservedSlotId === slot.id ? (
                            <>
                              <CheckCircle2 className="w-3.5 h-3.5" />
                              <span>Selected</span>
                            </>
                          ) : (
                            <>
                              <span>Reserve</span>
                              <ChevronRight className="w-3.5 h-3.5" />
                            </>
                          )}
                        </button>
                      </div>
                    </motion.div>
                  ))
                ) : (
                  <div className="text-center py-4 text-xs text-muted bg-white/5 rounded-xl border border-dashed border-white/10">
                    No classes listed for {selectedDay} in this category. Try another day or class!
                  </div>
                )}
              </div>

            </motion.div>

            {/* Bottom-left: 3 Pulse Dot Stat Chips */}
            <div className="grid grid-cols-3 gap-3 pt-2">
              <div className="bg-white/5 border border-white/10 p-3 rounded-2xl flex items-center space-x-2.5">
                <span className="pulse-dot-lime" />
                <div>
                  <div className="font-display font-bold text-lg text-white">{STUDIO_CONFIG.membersCount}</div>
                  <div className="text-[11px] text-muted">Active Members</div>
                </div>
              </div>
              <div className="bg-white/5 border border-white/10 p-3 rounded-2xl flex items-center space-x-2.5">
                <span className="pulse-dot" />
                <div>
                  <div className="font-display font-bold text-lg text-lime">{STUDIO_CONFIG.classesPerWeek}</div>
                  <div className="text-[11px] text-muted">Classes/Wk</div>
                </div>
              </div>
              <div className="bg-white/5 border border-white/10 p-3 rounded-2xl flex items-center space-x-2.5">
                <span className="pulse-dot-lime" />
                <div>
                  <div className="font-display font-bold text-lg text-white">{STUDIO_CONFIG.instructorsCount}</div>
                  <div className="text-[11px] text-muted">Instructors</div>
                </div>
              </div>
            </div>

          </div>

          {/* Right Column: 55% Self-Animating Photo Mosaic Grid */}
          <div className="lg:col-span-6 relative">
            <div className="grid grid-cols-3 gap-3.5 p-2 bg-white/5 rounded-3xl border border-white/10 backdrop-blur-md shadow-violet-glow">
              {tileImages.map((src, index) => (
                <div
                  key={index}
                  className="relative aspect-square rounded-2xl overflow-hidden group shadow-md"
                >
                  <AnimatePresence mode="wait">
                    <motion.img
                      key={src}
                      src={src}
                      alt={`Pulse Studio photo moment ${index + 1}`}
                      initial={{ opacity: 0.2, scale: 1.1 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0.2, scale: 0.95 }}
                      transition={{ duration: 0.8, ease: 'easeInOut' }}
                      className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-500"
                    />
                  </AnimatePresence>
                  {/* Subtle Gradient Overlay on Hover */}
                  <div className="absolute inset-0 bg-gradient-to-t from-ink/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-2">
                    <span className="text-[10px] font-bold text-lime tracking-wide uppercase">
                      Pulse Energy ●
                    </span>
                  </div>
                </div>
              ))}
            </div>

            {/* Floating Glass Badge Overlay */}
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ delay: 0.5, type: 'spring' }}
              className="absolute -bottom-6 -left-6 bg-ink-lift/95 border border-lime/40 backdrop-blur-xl p-4 rounded-2xl shadow-lime-glow flex items-center space-x-3 hidden sm:flex"
            >
              <div className="w-10 h-10 rounded-full bg-lime/20 flex items-center justify-center text-lime font-bold font-display">
                ⚡
              </div>
              <div>
                <p className="font-display font-bold text-sm text-white">Live Pulse Motion</p>
                <p className="text-xs text-muted">Cross-fading studio moments</p>
              </div>
            </motion.div>
          </div>

        </div>
      </div>
    </section>
  );
};
