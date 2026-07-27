import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Activity, Menu, X, MessageCircle } from 'lucide-react';
import { STUDIO_CONFIG } from '../data/studioData';

interface NavbarProps {
  onOpenBookingModal: (classType?: string) => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onOpenBookingModal }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeHover, setActiveHover] = useState<string | null>(null);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { label: 'Classes', href: '#classes' },
    { label: 'Schedule', href: '#schedule' },
    { label: 'Instructors', href: '#instructors' },
    { label: 'Community', href: '#community' },
    { label: 'Membership', href: '#membership' },
    { label: 'Contact', href: '#contact' },
  ];

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
          isScrolled
            ? 'bg-ink/85 backdrop-blur-xl border-b border-violet/20 py-3 shadow-lg shadow-ink/50'
            : 'bg-ink/40 backdrop-blur-md py-5 border-b border-white/5'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
          
          {/* Logo Brand Left */}
          <a href="#" className="flex items-center space-x-3 group">
            <div className="w-9 h-9 rounded-full bg-gradient-to-tr from-violet via-coral to-lime flex items-center justify-center shadow-lime-glow group-hover:scale-105 transition-transform duration-300">
              <Activity className="w-5 h-5 text-ink stroke-[2.5]" />
            </div>
            <span className="font-display font-extrabold text-lg sm:text-xl tracking-tight text-white group-hover:text-lime transition-colors">
              {STUDIO_CONFIG.studioName.toUpperCase()}
            </span>
          </a>

          {/* Desktop Links Navigation Center */}
          <nav className="hidden md:flex items-center space-x-8">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                onMouseEnter={() => setActiveHover(link.label)}
                onMouseLeave={() => setActiveHover(null)}
                className="relative font-sans text-sm font-semibold text-muted hover:text-white transition-colors duration-200 py-1 flex items-center space-x-1.5"
              >
                {activeHover === link.label && (
                  <motion.span
                    layoutId="activeDot"
                    className="w-1.5 h-1.5 rounded-full bg-lime inline-block shadow-lime-glow"
                    transition={{ type: 'spring', stiffness: 400, damping: 25 }}
                  />
                )}
                <span>{link.label}</span>
              </a>
            ))}
          </nav>

          {/* Right Action CTA */}
          <div className="hidden md:flex items-center space-x-4">
            <button
              onClick={() => onOpenBookingModal()}
              className="btn-squish bg-lime hover:bg-lime-hover text-ink font-display font-bold text-sm px-6 py-2.5 rounded-full shadow-lime-glow hover:shadow-lg transition-all"
            >
              Book Free Trial
            </button>
          </div>

          {/* Mobile Hamburger Toggle */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2 rounded-xl text-white hover:text-lime hover:bg-white/10 transition-colors"
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? <X className="w-7 h-7" /> : <Menu className="w-7 h-7" />}
          </button>
        </div>
      </header>

      {/* Mobile Menu Fullscreen Overlay */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: '-100%' }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: '-100%' }}
            transition={{ type: 'spring', stiffness: 300, damping: 30 }}
            className="fixed inset-0 z-30 bg-ink/98 backdrop-blur-2xl flex flex-col justify-between p-8 pt-24 md:hidden overflow-hidden"
          >
            {/* Background SVG Vertical Pulse Line */}
            <div className="absolute inset-y-0 right-10 w-24 pointer-events-none opacity-20">
              <svg className="w-full h-full text-lime stroke-current" viewBox="0 0 100 800" fill="none">
                <path d="M 50 0 L 50 250 L 10 300 L 90 350 L 50 400 L 50 800" strokeWidth="3" strokeDasharray="8 8" />
              </svg>
            </div>

            <div className="flex flex-col space-y-6 z-10">
              <span className="text-coral font-bold text-xs uppercase tracking-widest flex items-center space-x-2">
                <span className="pulse-dot" />
                <span>Navigation Menu</span>
              </span>
              
              <div className="flex flex-col space-y-4">
                {navLinks.map((link, idx) => (
                  <motion.a
                    key={link.label}
                    href={link.href}
                    onClick={() => setMobileMenuOpen(false)}
                    initial={{ opacity: 0, x: -30 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.1 + idx * 0.06, type: 'spring', stiffness: 300 }}
                    className="font-display font-bold text-3xl text-white hover:text-lime transition-colors"
                  >
                    {link.label}
                  </motion.a>
                ))}
              </div>
            </div>

            <div className="z-10 pt-8 border-t border-white/10 flex flex-col space-y-4">
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenBookingModal();
                }}
                className="w-full btn-squish bg-lime hover:bg-lime-hover text-ink font-display font-bold text-base py-3.5 rounded-full shadow-lime-glow text-center"
              >
                Book Free Trial Class
              </button>
              <p className="text-xs text-muted text-center">
                {STUDIO_CONFIG.address}
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Floating WhatsApp Action Button */}
      <a
        href={`https://wa.me/${STUDIO_CONFIG.whatsapp}?text=Hi%20Pulse%20Collective!%20I%20want%20to%20know%20more%20about%20free%20trial%20classes.`}
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-6 right-6 z-40 w-14 h-14 rounded-full bg-gradient-to-br from-violet via-coral to-lime p-0.5 shadow-coral-glow transition-transform hover:scale-110 animate-pulse-subtle flex items-center justify-center"
        title="Chat on WhatsApp"
      >
        <div className="w-full h-full rounded-full bg-ink flex items-center justify-center hover:bg-transparent transition-colors">
          <MessageCircle className="w-7 h-7 text-lime" />
        </div>
      </a>
    </>
  );
};
