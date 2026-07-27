import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Check, Zap } from 'lucide-react';
import { MEMBERSHIP_PLANS, MembershipPlan } from '../data/studioData';

interface MembershipSectionProps {
  onSelectPlan: (plan: MembershipPlan) => void;
}

export const MembershipSection: React.FC<MembershipSectionProps> = ({ onSelectPlan }) => {
  const [billingCycle, setBillingCycle] = useState<'monthly' | 'annual'>('monthly');

  return (
    <section id="membership" className="relative py-24 bg-ink-lift overflow-hidden">
      {/* Background Ambient Glow */}
      <div className="glow-blob-coral top-0 right-0 opacity-40" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header Title */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center space-x-2 bg-coral/10 border border-coral/30 px-4 py-1.5 rounded-full mb-4">
            <span className="pulse-dot" />
            <span className="font-sans text-xs font-bold uppercase tracking-widest text-coral">
              JOIN THE COLLECTIVE
            </span>
          </div>
          <h2 className="font-display font-extrabold text-4xl sm:text-5xl text-white tracking-tight">
            Pick Your Plan
          </h2>
          <p className="font-sans text-base sm:text-lg text-muted mt-3">
            Simple, flexible access tiers with zero lock-in contracts. Upgrade or pause anytime.
          </p>

          {/* Monthly / Annual Toggle Switch */}
          <div className="mt-8 inline-flex items-center bg-ink p-1.5 rounded-full border border-white/10 shadow-inner">
            <button
              onClick={() => setBillingCycle('monthly')}
              className={`btn-squish text-xs font-bold px-6 py-2.5 rounded-full transition-all ${
                billingCycle === 'monthly'
                  ? 'bg-lime text-ink shadow-lime-glow font-extrabold'
                  : 'text-muted hover:text-white'
              }`}
            >
              Monthly Billing
            </button>
            <button
              onClick={() => setBillingCycle('annual')}
              className={`btn-squish text-xs font-bold px-6 py-2.5 rounded-full transition-all flex items-center space-x-1.5 ${
                billingCycle === 'annual'
                  ? 'bg-gradient-to-r from-violet to-coral text-white shadow-coral-glow font-extrabold'
                  : 'text-muted hover:text-white'
              }`}
            >
              <span>Annual Billing</span>
              <span className="bg-lime text-ink text-[10px] px-2 py-0.5 rounded-full font-black">
                SAVE 20%
              </span>
            </button>
          </div>
        </div>

        {/* 3 Tier Cards Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-stretch">
          {MEMBERSHIP_PLANS.map((plan) => {
            const displayPrice = billingCycle === 'monthly' ? plan.monthlyPrice : plan.annualPrice;

            return (
              <motion.div
                key={plan.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ type: 'spring', stiffness: 200, damping: 20 }}
                className={`card-glass-lg p-8 rounded-28px flex flex-col justify-between relative card-wiggle ${
                  plan.popular
                    ? 'border-2 border-lime shadow-lime-glow bg-gradient-to-b from-violet/25 via-ink-lift to-ink scale-105 z-10'
                    : 'border border-white/10 hover:border-violet/40'
                }`}
              >
                {/* Popular Tag Badge */}
                {plan.popular && (
                  <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-lime text-ink px-4 py-1 rounded-full font-display font-extrabold text-xs tracking-wider flex items-center space-x-1.5 shadow-lime-glow">
                    <span className="pulse-dot-lime bg-ink" />
                    <span>BEST VALUE ● UNLIMITED</span>
                  </div>
                )}

                <div>
                  <h3 className="font-display font-extrabold text-2xl text-white mt-2">
                    {plan.name}
                  </h3>
                  <p className="text-xs text-muted mt-1 mb-6">
                    {plan.tagline}
                  </p>

                  <div className="flex items-baseline space-x-1 mb-6">
                    <span className="font-display font-extrabold text-4xl sm:text-5xl text-lime">
                      ₹{displayPrice.toLocaleString('en-IN')}
                    </span>
                    <span className="text-xs font-semibold text-muted">
                      / {billingCycle === 'monthly' ? 'month' : 'month (billed annually)'}
                    </span>
                  </div>

                  {/* Feature Checklist */}
                  <ul className="space-y-3.5 border-t border-white/10 pt-6 mb-8 text-sm">
                    {plan.features.map((feat, idx) => (
                      <li key={idx} className="flex items-start space-x-3 text-white/90">
                        <div className="w-5 h-5 rounded-full bg-lime/20 flex items-center justify-center shrink-0 mt-0.5">
                          <Check className="w-3.5 h-3.5 text-lime" />
                        </div>
                        <span className="text-xs leading-relaxed">{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* CTA Button */}
                <button
                  onClick={() => onSelectPlan(plan)}
                  className={`w-full btn-squish font-display font-bold text-sm py-3.5 rounded-full transition-all flex items-center justify-center space-x-2 ${
                    plan.popular
                      ? 'bg-lime hover:bg-lime-hover text-ink shadow-lime-glow'
                      : 'bg-gradient-to-r from-violet to-coral hover:from-violet-dark hover:to-coral-hover text-white shadow-coral-glow'
                  }`}
                >
                  <span>{plan.ctaText}</span>
                  <Zap className="w-4 h-4" />
                </button>

              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
};
