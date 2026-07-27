import React from 'react';
import { motion } from 'framer-motion';
import { Heart, Quote, Instagram } from 'lucide-react';
import { COMMUNITY_POSTS, STUDIO_CONFIG } from '../data/studioData';

export const CommunitySection: React.FC = () => {
  return (
    <section id="community" className="relative py-24 bg-ink overflow-hidden">
      {/* Background Ambient Glow */}
      <div className="glow-blob-coral bottom-0 right-10 opacity-40" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header Title */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center space-x-2 bg-coral/10 border border-coral/30 px-4 py-1.5 rounded-full mb-4">
            <span className="pulse-dot" />
            <span className="font-sans text-xs font-bold uppercase tracking-widest text-coral">
              THE COLLECTIVE
            </span>
          </div>
          <h2 className="font-display font-extrabold text-4xl sm:text-5xl text-white tracking-tight">
            Real Members, Real Energy
          </h2>
          <p className="font-sans text-base sm:text-lg text-muted mt-3">
            A living wall of sweat, smiles, and community vibes tagged by our active members every single day.
          </p>
        </div>

        {/* Mixed Masonry Social Wall Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {COMMUNITY_POSTS.map((post) => {
            if (post.type === 'photo') {
              return (
                <motion.div
                  key={post.id}
                  initial={{ opacity: 0, scale: 0.95 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ type: 'spring', stiffness: 200 }}
                  className="card-glass rounded-28px overflow-hidden group relative card-wiggle h-80"
                >
                  <img
                    src={post.image}
                    alt="Community pulse moment"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-ink via-transparent to-transparent opacity-80" />
                  
                  <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between">
                    <span className="text-xs font-bold text-lime bg-ink/70 backdrop-blur-md px-3 py-1 rounded-full border border-lime/30">
                      {post.tag}
                    </span>
                    <div className="flex items-center space-x-1.5 bg-ink/70 backdrop-blur-md px-3 py-1 rounded-full text-coral text-xs font-bold border border-coral/30">
                      <Heart className="w-3.5 h-3.5 fill-coral" />
                      <span>{post.likes}</span>
                    </div>
                  </div>
                </motion.div>
              );
            } else {
              return (
                <motion.div
                  key={post.id}
                  initial={{ opacity: 0, scale: 0.95 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ type: 'spring', stiffness: 200 }}
                  className="card-glass-lg p-8 flex flex-col justify-between border-t-4 border-t-coral bg-gradient-to-br from-violet/20 via-ink-lift to-ink shadow-coral-glow card-wiggle h-80"
                >
                  <div className="space-y-4">
                    <Quote className="w-8 h-8 text-coral opacity-80" />
                    <p className="font-display font-semibold text-lg text-white leading-relaxed">
                      "{post.quote}"
                    </p>
                  </div>

                  <div className="flex items-center justify-between pt-4 border-t border-white/10">
                    <div>
                      <h4 className="font-display font-bold text-base text-lime">{post.author}</h4>
                      <p className="text-xs text-muted">{post.role}</p>
                    </div>
                    <span className="text-[11px] font-bold text-coral bg-coral/10 px-2.5 py-1 rounded-full">
                      {post.tag}
                    </span>
                  </div>
                </motion.div>
              );
            }
          })}
        </div>

        {/* Social IG CTA Footer */}
        <div className="mt-16 text-center">
          <a
            href={`https://instagram.com/${STUDIO_CONFIG.instagram.replace('@', '')}`}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-squish inline-flex items-center space-x-3 bg-gradient-to-r from-violet via-coral to-lime p-0.5 rounded-full shadow-coral-glow"
          >
            <div className="bg-ink hover:bg-transparent px-8 py-3.5 rounded-full transition-colors flex items-center space-x-2">
              <Instagram className="w-5 h-5 text-lime" />
              <span className="font-display font-bold text-sm text-white">
                Follow {STUDIO_CONFIG.instagram} on Instagram
              </span>
            </div>
          </a>
        </div>

      </div>
    </section>
  );
};
