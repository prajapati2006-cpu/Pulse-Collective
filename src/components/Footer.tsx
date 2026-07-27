import React from 'react';
import { Activity, Instagram, Phone, MessageCircle } from 'lucide-react';
import { STUDIO_CONFIG, CLASS_TYPES } from '../data/studioData';

export const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-ink-deep text-white pt-16 pb-12 border-t border-white/10 relative overflow-hidden">
      {/* Subtle Bottom Glow */}
      <div className="glow-blob-violet -bottom-40 left-1/2 -translate-x-1/2 opacity-20 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* 3 Column Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 pb-12 border-b border-white/10">
          
          {/* Col 1: Brand & Energetic Tagline */}
          <div className="space-y-4">
            <div className="flex items-center space-x-3">
              <div className="w-9 h-9 rounded-full bg-gradient-to-tr from-violet via-coral to-lime flex items-center justify-center shadow-lime-glow">
                <Activity className="w-5 h-5 text-ink stroke-[2.5]" />
              </div>
              <span className="font-display font-extrabold text-xl tracking-tight text-white">
                {STUDIO_CONFIG.studioName.toUpperCase()}
              </span>
            </div>

            <p className="text-sm text-muted leading-relaxed max-w-sm">
              {STUDIO_CONFIG.tagline} High-energy boutique HIIT, dance cardio, power yoga, reformer pilates & boxing studio based in {STUDIO_CONFIG.city}.
            </p>

            <div className="pt-2 flex items-center space-x-2 text-xs font-semibold text-coral">
              <span className="pulse-dot" />
              <span>Founded in {STUDIO_CONFIG.foundedYear} • {STUDIO_CONFIG.membersCount} Members</span>
            </div>
          </div>

          {/* Col 2: Class Formats Quick Links */}
          <div className="space-y-4">
            <h4 className="font-display font-bold text-lg text-white">
              Class Formats
            </h4>
            <ul className="space-y-2.5 text-sm text-muted">
              {CLASS_TYPES.map((ct) => (
                <li key={ct.id}>
                  <a href="#classes" className="hover:text-lime transition-colors flex items-center space-x-1.5">
                    <span className="text-coral">›</span>
                    <span>{ct.name}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 3: Contact & Credits */}
          <div className="space-y-4">
            <h4 className="font-display font-bold text-lg text-white">
              Get in Touch
            </h4>

            <div className="space-y-2 text-sm text-muted">
              <p className="flex items-center space-x-2">
                <Phone className="w-4 h-4 text-lime" />
                <a href={`tel:${STUDIO_CONFIG.phone}`} className="hover:text-white">
                  +91 {STUDIO_CONFIG.phone}
                </a>
              </p>

              <p className="flex items-center space-x-2">
                <MessageCircle className="w-4 h-4 text-coral" />
                <a
                  href={`https://wa.me/${STUDIO_CONFIG.whatsapp}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-lime"
                >
                  WhatsApp: +91 {STUDIO_CONFIG.whatsapp}
                </a>
              </p>

              <p className="flex items-center space-x-2">
                <Instagram className="w-4 h-4 text-violet-glow" />
                <a
                  href={`https://instagram.com/${STUDIO_CONFIG.instagram.replace('@', '')}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white"
                >
                  {STUDIO_CONFIG.instagram}
                </a>
              </p>
            </div>

            {/* MANDATORY CREDIT IN LIME */}
            <div className="pt-4 border-t border-white/5">
              <a
                href="https://vayramedia.in"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block text-xs font-bold text-lime hover:underline tracking-wide bg-lime/10 px-3 py-1.5 rounded-full border border-lime/30"
              >
                Website by Vayra Media · vayramedia.in
              </a>
            </div>
          </div>

        </div>

        {/* Bottom Bar Copyright */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between text-xs text-muted space-y-4 sm:space-y-0">
          <p>
            © {currentYear} {STUDIO_CONFIG.studioName}. All Rights Reserved.
          </p>
          <div className="flex items-center space-x-6">
            <a href="#privacy" className="hover:text-white">Privacy Policy</a>
            <a href="#terms" className="hover:text-white">Terms of Service</a>
            <a href="#contact" className="hover:text-white">Contact Us</a>
          </div>
        </div>

      </div>
    </footer>
  );
};
