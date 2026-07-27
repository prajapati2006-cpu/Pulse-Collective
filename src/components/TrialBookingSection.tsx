import React, { useState, FormEvent, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import confetti from 'canvas-confetti';
import { Send, MapPin, Phone, Clock, CheckCircle2, Sparkles, MessageCircle } from 'lucide-react';
import { STUDIO_CONFIG, CLASS_TYPES, ClassSlot, MembershipPlan } from '../data/studioData';

interface TrialBookingSectionProps {
  preselectedSlot?: ClassSlot | null;
  preselectedPlan?: MembershipPlan | null;
  preselectedClassType?: string | null;
}

export const TrialBookingSection: React.FC<TrialBookingSectionProps> = ({
  preselectedSlot,
  preselectedPlan,
  preselectedClassType,
}) => {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    classType: preselectedClassType || preselectedSlot?.classTypeId || 'hiit-circuit',
    preferredTime: preselectedSlot ? `${preselectedSlot.day} @ ${preselectedSlot.time}` : 'Morning Slot (07:00 AM)',
    workedOutBefore: 'Yes',
  });

  useEffect(() => {
    if (preselectedClassType) {
      setFormData((prev) => ({ ...prev, classType: preselectedClassType }));
    }
    if (preselectedSlot) {
      setFormData((prev) => ({
        ...prev,
        classType: preselectedSlot.classTypeId,
        preferredTime: `${preselectedSlot.day} @ ${preselectedSlot.time}`,
      }));
    }
  }, [preselectedClassType, preselectedSlot]);

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Simulate submission / Formspree action delay
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSubmitted(true);

      // Trigger Confetti Burst Particle Celebration
      try {
        confetti({
          particleCount: 100,
          spread: 80,
          origin: { y: 0.6 },
          colors: ['#CFFF04', '#7C3AED', '#FF5C7A', '#FFFFFF'],
        });
      } catch (err) {
        console.log('Confetti burst:', err);
      }
    }, 900);
  };

  return (
    <section id="contact" className="relative py-24 bg-ink overflow-hidden">
      {/* Background Ambient Glow */}
      <div className="glow-blob-violet top-0 left-10 opacity-30" />
      <div className="glow-blob-coral bottom-0 right-0 opacity-30" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header Title */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center space-x-2 bg-white/5 border border-white/10 px-4 py-1.5 rounded-full mb-4">
            <span className="pulse-dot-lime" />
            <span className="font-sans text-xs font-bold uppercase tracking-widest text-lime">
              LET'S GO
            </span>
          </div>
          <h2 className="font-display font-extrabold text-4xl sm:text-5xl text-white tracking-tight">
            Book Your Free Trial Class
          </h2>
          <p className="font-sans text-base sm:text-lg text-muted mt-3">
            Experience the Pulse energy firsthand. No strings attached — just 45 minutes of pure good vibes and sweat.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Left Column: Form / Success State (7 cols) */}
          <div className="lg:col-span-7">
            <div className="card-glass-lg p-6 sm:p-10 border-t-4 border-t-lime shadow-violet-glow relative">
              
              <AnimatePresence mode="wait">
                {!isSubmitted ? (
                  <motion.form
                    key="booking-form"
                    action={`https://formspree.io/f/${STUDIO_CONFIG.formspreeId}`}
                    method="POST"
                    onSubmit={handleSubmit}
                    initial={{ opacity: 1 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    className="space-y-6"
                  >
                    {preselectedPlan && (
                      <div className="bg-lime/10 border border-lime/30 p-3 rounded-xl flex items-center justify-between text-xs">
                        <span className="text-lime font-bold">Selected Plan: {preselectedPlan.name}</span>
                        <span className="text-white">Trial included</span>
                      </div>
                    )}

                    {preselectedSlot && (
                      <div className="bg-coral/10 border border-coral/30 p-3 rounded-xl flex items-center justify-between text-xs">
                        <span className="text-coral font-bold">Selected Slot: {preselectedSlot.className} ({preselectedSlot.day} @ {preselectedSlot.time})</span>
                        <span className="text-white">Reserve confirmed</span>
                      </div>
                    )}

                    {/* Name */}
                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-muted mb-2">
                        Full Name *
                      </label>
                      <input
                        type="text"
                        name="name"
                        required
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        placeholder="e.g. Ananya Sharma"
                        className="w-full bg-ink-lift border border-white/10 rounded-xl px-4 py-3.5 text-white placeholder-white/30 focus:outline-none focus:border-lime transition-colors"
                      />
                    </div>

                    {/* Phone & Email Row */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-bold uppercase tracking-wider text-muted mb-2">
                          Phone / WhatsApp *
                        </label>
                        <input
                          type="tel"
                          name="phone"
                          required
                          value={formData.phone}
                          onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                          placeholder="9876543210"
                          className="w-full bg-ink-lift border border-white/10 rounded-xl px-4 py-3.5 text-white placeholder-white/30 focus:outline-none focus:border-lime transition-colors"
                        />
                      </div>

                      <div>
                        <label className="block text-xs font-bold uppercase tracking-wider text-muted mb-2">
                          Email Address *
                        </label>
                        <input
                          type="email"
                          name="email"
                          required
                          value={formData.email}
                          onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                          placeholder="hello@gmail.com"
                          className="w-full bg-ink-lift border border-white/10 rounded-xl px-4 py-3.5 text-white placeholder-white/30 focus:outline-none focus:border-lime transition-colors"
                        />
                      </div>
                    </div>

                    {/* Preferred Class & Time Row */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-bold uppercase tracking-wider text-muted mb-2">
                          Preferred Class Format
                        </label>
                        <select
                          name="classType"
                          value={formData.classType}
                          onChange={(e) => setFormData({ ...formData, classType: e.target.value })}
                          className="w-full bg-ink-lift border border-white/10 rounded-xl px-4 py-3.5 text-white focus:outline-none focus:border-lime transition-colors"
                        >
                          {CLASS_TYPES.map((ct) => (
                            <option key={ct.id} value={ct.id} className="bg-ink-lift text-white">
                              {ct.name}
                            </option>
                          ))}
                        </select>
                      </div>

                      <div>
                        <label className="block text-xs font-bold uppercase tracking-wider text-muted mb-2">
                          Preferred Time Slot
                        </label>
                        <select
                          name="preferredTime"
                          value={formData.preferredTime}
                          onChange={(e) => setFormData({ ...formData, preferredTime: e.target.value })}
                          className="w-full bg-ink-lift border border-white/10 rounded-xl px-4 py-3.5 text-white focus:outline-none focus:border-lime transition-colors"
                        >
                          <option value="Morning Slot (07:00 AM)">Morning Slot (07:00 AM)</option>
                          <option value="Midday Slot (09:00 AM)">Midday Slot (09:00 AM)</option>
                          <option value="Evening Slot (06:00 PM)">Evening Slot (06:00 PM)</option>
                          <option value="Night Slot (07:30 PM)">Night Slot (07:30 PM)</option>
                        </select>
                      </div>
                    </div>

                    {/* Worked out before & Bring Friend Row */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-bold uppercase tracking-wider text-muted mb-2">
                          Worked out at a studio before?
                        </label>
                        <div className="flex space-x-2">
                          {['Yes', 'No, beginner'].map((opt) => (
                            <button
                              type="button"
                              key={opt}
                              onClick={() => setFormData({ ...formData, workedOutBefore: opt })}
                              className={`flex-1 py-3 rounded-xl font-bold text-xs btn-squish border transition-all ${
                                formData.workedOutBefore === opt
                                  ? 'bg-gradient-to-r from-violet to-coral text-white border-coral shadow-coral-glow'
                                  : 'bg-ink-lift text-muted border-white/10 hover:text-white'
                              }`}
                            >
                              {opt}
                            </button>
                          ))}
                        </div>
                      </div>

                      <div>
                        <label className="block text-xs font-bold uppercase tracking-wider text-muted mb-2">
                          Trial Special Perk
                        </label>
                        <div className="bg-lime/10 border border-lime/30 p-3 rounded-xl flex items-center space-x-2 text-xs text-lime font-bold">
                          <input
                            type="checkbox"
                            defaultChecked
                            id="bringFriend"
                            className="w-4 h-4 accent-lime rounded"
                          />
                          <label htmlFor="bringFriend" className="cursor-pointer">
                            Bring 1 Friend Free (+₹0 extra)
                          </label>
                        </div>
                      </div>
                    </div>

                    {/* Submit Button */}
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="w-full btn-squish bg-lime hover:bg-lime-hover text-ink font-display font-extrabold text-base py-4 rounded-full shadow-lime-glow transition-all flex items-center justify-center space-x-2 mt-4"
                    >
                      {isSubmitting ? (
                        <span>Reserving Your Spot...</span>
                      ) : (
                        <>
                          <span>Reserve My Free Trial 🎉</span>
                          <Send className="w-5 h-5" />
                        </>
                      )}
                    </button>

                  </motion.form>
                ) : (
                  /* Engineered Peak Success State */
                  <motion.div
                    key="booking-success"
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ type: 'spring', stiffness: 200 }}
                    className="text-center py-8 space-y-6"
                  >
                    <div className="w-20 h-20 rounded-full bg-gradient-to-tr from-violet via-coral to-lime p-1 mx-auto shadow-lime-glow flex items-center justify-center">
                      <div className="w-full h-full rounded-full bg-ink flex items-center justify-center">
                        <CheckCircle2 className="w-10 h-10 text-lime animate-bounce" />
                      </div>
                    </div>

                    <h3 className="font-display font-extrabold text-3xl text-white">
                      You're In! 🎉
                    </h3>

                    <div className="bg-white/5 border border-white/10 p-6 rounded-2xl max-w-md mx-auto space-y-3 text-left">
                      <div className="flex items-center space-x-2 text-lime font-bold text-sm">
                        <Sparkles className="w-4 h-4" />
                        <span>A Personal Note from {STUDIO_CONFIG.founderName}</span>
                      </div>
                      <p className="text-sm text-muted leading-relaxed">
                        "{STUDIO_CONFIG.founderName} and the whole Pulse team can't wait to sweat with you! We've saved your trial spot for <strong className="text-white">{formData.classType.toUpperCase()}</strong> ({formData.preferredTime}). Check your inbox for class prep details."
                      </p>

                      <div className="pt-2">
                        <a
                          href={`https://wa.me/${STUDIO_CONFIG.whatsapp}?text=Hi%20Pulse%20Collective!%20I%20just%20booked%20my%20Free%20Trial%20for%20${encodeURIComponent(formData.classType)}%20(${encodeURIComponent(formData.preferredTime)}).%20My%20Name:%20${encodeURIComponent(formData.name)}.`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="w-full btn-squish bg-emerald-500 hover:bg-emerald-600 text-white font-display font-bold text-xs py-3 px-4 rounded-xl flex items-center justify-center space-x-2 shadow-lg"
                        >
                          <MessageCircle className="w-4 h-4 fill-white" />
                          <span>Get Instant Confirmation on WhatsApp →</span>
                        </a>
                      </div>
                    </div>

                    <button
                      onClick={() => setIsSubmitted(false)}
                      className="btn-squish text-xs text-lime underline hover:text-white font-bold"
                    >
                      Book another class or reset form
                    </button>
                  </motion.div>
                )}
              </AnimatePresence>

            </div>
          </div>

          {/* Right Column: Studio Info & Map Sidebar (5 cols) */}
          <div className="lg:col-span-5 space-y-6">
            
            <div className="card-glass p-6 sm:p-8 rounded-28px space-y-6">
              <h3 className="font-display font-bold text-2xl text-white">
                Studio Location & Info
              </h3>

              <div className="space-y-4 text-sm">
                <div className="flex items-start space-x-3">
                  <MapPin className="w-5 h-5 text-lime shrink-0 mt-1" />
                  <div>
                    <strong className="text-white block">Address</strong>
                    <p className="text-muted leading-relaxed">{STUDIO_CONFIG.address}</p>
                  </div>
                </div>

                <div className="flex items-center space-x-3">
                  <Phone className="w-5 h-5 text-coral shrink-0" />
                  <div>
                    <strong className="text-white block">Call Us</strong>
                    <a href={`tel:${STUDIO_CONFIG.phone}`} className="text-muted hover:text-lime">
                      +91 {STUDIO_CONFIG.phone}
                    </a>
                  </div>
                </div>

                <div className="flex items-center space-x-3">
                  <MessageCircle className="w-5 h-5 text-lime shrink-0" />
                  <div>
                    <strong className="text-white block">WhatsApp Direct</strong>
                    <a
                      href={`https://wa.me/${STUDIO_CONFIG.whatsapp}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-lime font-bold hover:underline"
                    >
                      Chat on WhatsApp (+91 {STUDIO_CONFIG.whatsapp})
                    </a>
                  </div>
                </div>

                <div className="flex items-start space-x-3">
                  <Clock className="w-5 h-5 text-violet-glow shrink-0 mt-1" />
                  <div>
                    <strong className="text-white block">Studio Hours</strong>
                    <p className="text-muted">Mon - Sun: 06:00 AM - 10:00 PM</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Google Maps Embed Container */}
            <div className="card-glass rounded-28px overflow-hidden h-64 border border-white/10 shadow-lg">
              <iframe
                title="Pulse Collective Location Map"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3503.743141154562!2d77.3204975!3d28.561726!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390ce5480749007f%3A0x6b8eb7c223c21a4f!2sDLF%20Mall%20of%20India!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin"
                width="100%"
                height="100%"
                style={{ border: 0, filter: 'invert(90%) hue-rotate(180deg) contrast(1.1)' }}
                allowFullScreen={false}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>

          </div>

        </div>

      </div>
    </section>
  );
};
