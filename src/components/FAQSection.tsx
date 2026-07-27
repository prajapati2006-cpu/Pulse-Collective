import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { HelpCircle, ChevronDown, Sparkles, ShieldCheck } from 'lucide-react';
import { FAQ_ITEMS } from '../data/studioData';

export const FAQSection: React.FC = () => {
  const [openFaqId, setOpenFaqId] = useState<string | null>('faq-1');

  const toggleFaq = (id: string) => {
    setOpenFaqId((prev) => (prev === id ? null : id));
  };

  return (
    <section id="faq" className="relative py-24 bg-ink-lift overflow-hidden">
      {/* Background Ambient Glow */}
      <div className="glow-blob-violet bottom-0 left-0 opacity-30" />

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header Title */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center space-x-2 bg-lime/10 border border-lime/30 px-4 py-1.5 rounded-full mb-4">
            <span className="pulse-dot-lime" />
            <span className="font-sans text-xs font-bold uppercase tracking-widest text-lime">
              FIRST-TIMER FREQUENT QUESTIONS
            </span>
          </div>
          <h2 className="font-display font-extrabold text-4xl sm:text-5xl text-white tracking-tight">
            Everything You Need to Know
          </h2>
          <p className="font-sans text-base sm:text-lg text-muted mt-3">
            Zero intimidation. We've answered all common questions so you can step into your trial class with 100% confidence.
          </p>
        </div>

        {/* FAQ Accordion List */}
        <div className="space-y-4 mb-16">
          {FAQ_ITEMS.map((item) => {
            const isOpen = openFaqId === item.id;

            return (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className={`card-glass rounded-20px overflow-hidden border transition-all ${
                  isOpen
                    ? 'border-lime/40 bg-white/[0.06] shadow-lime-glow'
                    : 'border-white/10 hover:border-white/20 bg-white/[0.02]'
                }`}
              >
                <button
                  onClick={() => toggleFaq(item.id)}
                  className="w-full p-6 text-left flex items-center justify-between space-x-4 focus:outline-none"
                >
                  <div className="flex items-center space-x-3">
                    <HelpCircle className={`w-5 h-5 shrink-0 ${isOpen ? 'text-lime' : 'text-coral'}`} />
                    <span className="font-display font-bold text-base sm:text-lg text-white">
                      {item.question}
                    </span>
                  </div>
                  <ChevronDown
                    className={`w-5 h-5 text-muted shrink-0 transition-transform duration-300 ${
                      isOpen ? 'rotate-180 text-lime' : ''
                    }`}
                  />
                </button>

                <AnimatePresence>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3, ease: 'easeInOut' }}
                    >
                      <div className="px-6 pb-6 pt-0 text-sm sm:text-base text-muted leading-relaxed border-t border-white/5 mt-2">
                        <p className="pt-4">{item.answer}</p>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>

              </motion.div>
            );
          })}
        </div>

        {/* Studio Luxury Amenities Callout Box */}
        <div className="card-glass-lg p-8 rounded-28px border border-violet/30 bg-gradient-to-r from-violet/20 via-ink to-coral/10 flex flex-col md:flex-row items-center justify-between gap-6 shadow-violet-glow">
          <div className="space-y-2">
            <div className="flex items-center space-x-2 text-lime font-bold text-xs uppercase tracking-widest">
              <Sparkles className="w-4 h-4" />
              <span>Included With Every Trial Pass</span>
            </div>
            <h3 className="font-display font-bold text-2xl text-white">
              Luxury Studio Amenities & Valet Parking
            </h3>
            <p className="text-xs sm:text-sm text-muted max-w-xl">
              Rain showers, Dyson vanity bars, sanitized mats, and 2-hour validated parking at DLF Mall of India included with all bookings.
            </p>
          </div>

          <div className="shrink-0">
            <a
              href="#contact"
              className="btn-squish bg-lime hover:bg-lime-hover text-ink font-display font-bold text-sm px-6 py-3.5 rounded-full shadow-lime-glow inline-flex items-center space-x-2"
            >
              <ShieldCheck className="w-4 h-4" />
              <span>Claim Free Trial Access</span>
            </a>
          </div>
        </div>

      </div>
    </section>
  );
};
