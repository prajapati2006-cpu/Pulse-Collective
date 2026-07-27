import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Calendar, Filter, Clock, MapPin, User, X } from 'lucide-react';
import { SCHEDULE_SLOTS, CLASS_TYPES, ClassSlot } from '../data/studioData';

interface ScheduleSectionProps {
  onReserveSlot: (slot: ClassSlot) => void;
}

export const ScheduleSection: React.FC<ScheduleSectionProps> = ({ onReserveSlot }) => {
  const [activeFilter, setActiveFilter] = useState<string>('all');
  const [selectedSlotModal, setSelectedSlotModal] = useState<ClassSlot | null>(null);

  const daysList: ('Mon' | 'Tue' | 'Wed' | 'Thu' | 'Fri' | 'Sat' | 'Sun')[] = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];

  return (
    <section id="schedule" className="relative py-24 bg-ink overflow-hidden">
      {/* Background Ambient Glow */}
      <div className="glow-blob-coral top-1/4 left-0 opacity-30" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header Title */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center space-x-2 bg-white/5 border border-white/10 px-4 py-1.5 rounded-full mb-4">
            <span className="pulse-dot-lime" />
            <span className="font-sans text-xs font-bold uppercase tracking-widest text-lime">
              THIS WEEK
            </span>
          </div>
          <h2 className="font-display font-extrabold text-4xl sm:text-5xl text-white tracking-tight">
            Full Class Calendar
          </h2>
          <p className="font-sans text-base sm:text-lg text-muted mt-3">
            Select your class type below to highlight your favourite workouts. Non-matching slots dim gently to keep your view steady.
          </p>
        </div>

        {/* Filter Chips Bar */}
        <div className="flex items-center justify-center flex-wrap gap-2.5 mb-12">
          <span className="text-xs text-muted font-semibold flex items-center space-x-1 mr-2">
            <Filter className="w-3.5 h-3.5" />
            <span>Filter:</span>
          </span>

          <button
            onClick={() => setActiveFilter('all')}
            className={`btn-squish text-xs font-bold px-4 py-2 rounded-full transition-all ${
              activeFilter === 'all'
                ? 'bg-lime text-ink shadow-lime-glow scale-105'
                : 'bg-white/5 text-muted hover:text-white border border-white/10'
            }`}
          >
            All Classes (65+)
          </button>

          {CLASS_TYPES.map((ct) => (
            <button
              key={ct.id}
              onClick={() => setActiveFilter(ct.id)}
              className={`btn-squish text-xs font-semibold px-3.5 py-2 rounded-full transition-all ${
                activeFilter === ct.id
                  ? 'bg-gradient-to-r from-violet to-coral text-white shadow-coral-glow scale-105'
                  : 'bg-white/5 text-muted hover:text-white border border-white/10'
              }`}
            >
              {ct.name}
            </button>
          ))}
        </div>

        {/* Responsive Calendar Grid */}
        <div className="grid grid-cols-1 md:grid-cols-7 gap-4">
          {daysList.map((day) => {
            const daySlots = SCHEDULE_SLOTS.filter((s) => s.day === day);

            return (
              <div key={day} className="flex flex-col space-y-3">
                
                {/* Day Header Column */}
                <div className="bg-ink-lift border border-white/10 p-3 rounded-2xl text-center">
                  <span className="font-display font-bold text-base text-white block">{day}</span>
                  <span className="text-[11px] font-semibold text-lime">
                    {daySlots.length} sessions
                  </span>
                </div>

                {/* Slots Column */}
                <div className="space-y-3">
                  {daySlots.map((slot) => {
                    const isMatched = activeFilter === 'all' || slot.classTypeId === activeFilter;

                    return (
                      <motion.div
                        key={slot.id}
                        onClick={() => setSelectedSlotModal(slot)}
                        whileHover={{ scale: isMatched ? 1.03 : 1 }}
                        className={`p-3 rounded-2xl border transition-all cursor-pointer ${
                          isMatched
                            ? 'bg-gradient-to-br from-violet/20 to-coral/10 border-violet/40 hover:border-lime opacity-100 shadow-md'
                            : 'bg-white/[0.02] border-white/5 opacity-30 hover:opacity-70'
                        }`}
                      >
                        <div className="flex items-center justify-between mb-1">
                          <span className="font-display font-bold text-xs text-lime">
                            {slot.time}
                          </span>
                          <span className="text-[10px] font-semibold text-coral bg-coral/10 px-1.5 py-0.5 rounded">
                            {slot.spotsLeft} left
                          </span>
                        </div>

                        <div className="font-display font-bold text-xs text-white truncate">
                          {slot.className}
                        </div>

                        <div className="flex items-center justify-between mt-2 pt-1 border-t border-white/5">
                          <div className="flex items-center space-x-1.5">
                            <img
                              src={slot.instructorAvatar}
                              alt={slot.instructorName}
                              className="w-4 h-4 rounded-full object-cover"
                            />
                            <span className="text-[11px] text-muted truncate max-w-[70px]">
                              {slot.instructorName.split(' ')[0]}
                            </span>
                          </div>
                        </div>
                      </motion.div>
                    );
                  })}
                </div>

              </div>
            );
          })}
        </div>

      </div>

      {/* Popover / Modal for Selected Slot Details */}
      <AnimatePresence>
        {selectedSlotModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-ink/80 backdrop-blur-md">
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="bg-ink-lift border-2 border-violet/50 rounded-28px p-6 sm:p-8 max-w-md w-full shadow-violet-glow relative"
            >
              <button
                onClick={() => setSelectedSlotModal(null)}
                className="absolute top-4 right-4 p-2 text-muted hover:text-white rounded-full bg-white/5 hover:bg-white/10"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="flex items-center space-x-3 mb-4">
                <div className="w-12 h-12 rounded-full bg-gradient-to-tr from-violet to-coral flex items-center justify-center">
                  <Calendar className="w-6 h-6 text-lime" />
                </div>
                <div>
                  <span className="text-xs font-bold uppercase tracking-wider text-coral">
                    {selectedSlotModal.day} Class Session
                  </span>
                  <h3 className="font-display font-extrabold text-2xl text-white">
                    {selectedSlotModal.className}
                  </h3>
                </div>
              </div>

              <div className="space-y-3 bg-white/5 p-4 rounded-2xl border border-white/10 mb-6 text-sm">
                <div className="flex items-center justify-between">
                  <span className="text-muted flex items-center space-x-2">
                    <Clock className="w-4 h-4 text-lime" />
                    <span>Time:</span>
                  </span>
                  <span className="font-bold text-white">{selectedSlotModal.time}</span>
                </div>

                <div className="flex items-center justify-between">
                  <span className="text-muted flex items-center space-x-2">
                    <User className="w-4 h-4 text-coral" />
                    <span>Instructor:</span>
                  </span>
                  <span className="font-bold text-white">{selectedSlotModal.instructorName}</span>
                </div>

                <div className="flex items-center justify-between">
                  <span className="text-muted flex items-center space-x-2">
                    <MapPin className="w-4 h-4 text-violet-glow" />
                    <span>Studio Room:</span>
                  </span>
                  <span className="font-bold text-white">{selectedSlotModal.studioRoom}</span>
                </div>

                <div className="flex items-center justify-between">
                  <span className="text-muted">Spots Available:</span>
                  <span className="font-bold text-coral bg-coral/10 px-2 py-0.5 rounded">
                    {selectedSlotModal.spotsLeft} / {selectedSlotModal.maxSpots} left
                  </span>
                </div>
              </div>

              <button
                onClick={() => {
                  const slot = selectedSlotModal;
                  setSelectedSlotModal(null);
                  onReserveSlot(slot);
                }}
                className="w-full btn-squish bg-lime hover:bg-lime-hover text-ink font-display font-bold text-base py-3.5 rounded-full shadow-lime-glow flex items-center justify-center space-x-2"
              >
                <span>Reserve Free Trial Spot Now →</span>
              </button>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </section>
  );
};
