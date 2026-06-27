import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Check, X, Shield, Sparkles, Zap, Flame } from 'lucide-react';
import { MembershipTier } from '../types';

interface PricingProps {
  onJoinClick: (tierName: string) => void;
}

export default function Pricing({ onJoinClick }: PricingProps) {
  const [billingCycle, setBillingCycle] = useState<'monthly' | 'yearly'>('monthly');

  const tiers: MembershipTier[] = [
    {
      id: 'basic',
      name: 'Basic',
      priceMonthly: 49,
      priceYearly: 39,
      features: [
        '24/7 RFID Gym Access',
        'Locker Room & Decompression Zones',
        'Standard Biometric Onboarding Card',
      ],
      notIncluded: [
        'Personal Training Coaching Sessions',
        'Elite Biometric Bio-Tracking Suite',
        'Active Sports Therapy Lounge Access',
      ],
    },
    {
      id: 'premium',
      name: 'Premium',
      priceMonthly: 99,
      priceYearly: 79,
      features: [
        'All Standard Basic Features',
        '4x Personal Coaching Sessions / mo',
        'Personalized Macro Nutrition Guidance',
        'Advanced HRV Mass Telemetry Tracking',
      ],
      notIncluded: [
        'Unlimited Elite Training Programs',
        'Sports Massage & Therapy Lounge Access',
      ],
      popular: true,
    },
    {
      id: 'elite',
      name: 'Elite',
      priceMonthly: 199,
      priceYearly: 159,
      features: [
        'Unlimited Performance Coaching Focuses',
        'Advanced Real-Time Bio-Tracking Suite',
        '24/7 Cryotherapy & Recovery Lounge',
        'Priority Workout Station Bookings',
        'Custom Monthly Blood & Biomarker Auditing',
      ],
    },
  ];

  return (
    <section id="membership" className="py-24 px-4 sm:px-6 lg:px-8 bg-[#0E0E0E] relative overflow-hidden border-t border-white/5">
      {/* Decorative side lights */}
      <div className="absolute top-1/2 left-0 w-96 h-96 bg-[#00D4FF]/5 blur-[150px] rounded-full pointer-events-none" />

      <div className="max-w-6xl mx-auto space-y-16 relative z-10">
        
        {/* Header Block */}
        <div className="text-center space-y-4">
          <span className="text-xs font-bold uppercase tracking-[0.3em] text-[#00D4FF]">
            CLUB ACCESS
          </span>
          <h2 className="font-display font-black text-3xl sm:text-5xl text-white tracking-tight uppercase">
            Choose Your Tier
          </h2>
          <p className="text-sm sm:text-base text-[#bbc9cf] font-light max-w-lg mx-auto">
            Invest in your peak potential. Select the dynamic access plan aligned with your training goals.
          </p>

          {/* Billing Cycle Toggle */}
          <div className="pt-4 flex justify-center">
            <div className="bg-[#0A0A0A] p-1.5 rounded-full border border-white/10 flex items-center gap-2 relative">
              <button
                onClick={() => setBillingCycle('monthly')}
                className={`relative px-5 py-2 text-xs font-bold uppercase tracking-wider rounded-full transition-all cursor-pointer ${
                  billingCycle === 'monthly'
                    ? 'text-[#0A0A0A] font-black'
                    : 'text-white/60 hover:text-white'
                }`}
              >
                {billingCycle === 'monthly' && (
                  <motion.div
                    layoutId="activeBilling"
                    className="absolute inset-0 bg-[#00D4FF] rounded-full -z-10"
                    transition={{ type: 'spring', stiffness: 300, damping: 30 }}
                  />
                )}
                Monthly
              </button>
              <button
                onClick={() => setBillingCycle('yearly')}
                className={`relative px-5 py-2 text-xs font-bold uppercase tracking-wider rounded-full transition-all cursor-pointer flex items-center gap-1.5 ${
                  billingCycle === 'yearly'
                    ? 'text-[#0A0A0A] font-black'
                    : 'text-white/60 hover:text-white'
                }`}
              >
                {billingCycle === 'yearly' && (
                  <motion.div
                    layoutId="activeBilling"
                    className="absolute inset-0 bg-[#00D4FF] rounded-full -z-10"
                    transition={{ type: 'spring', stiffness: 300, damping: 30 }}
                  />
                )}
                <span>Annually</span>
                <span className={`px-1.5 py-0.5 rounded-full text-[8px] font-black tracking-normal ${
                  billingCycle === 'yearly' ? 'bg-[#0A0A0A] text-[#00D4FF]' : 'bg-[#00D4FF] text-[#0A0A0A]'
                }`}>
                  SAVE 20%
                </span>
              </button>
            </div>
          </div>
        </div>

        {/* Pricing Cards Container */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-stretch pt-6">
          {tiers.map((tier, index) => {
            const currentPrice = billingCycle === 'monthly' ? tier.priceMonthly : tier.priceYearly;

            return (
              <motion.div
                key={tier.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className={`glass-card p-8 rounded-sm relative flex flex-col justify-between overflow-hidden ${
                  tier.popular
                    ? 'border-[#00D4FF] electric-glow scale-100 md:scale-105 z-10 bg-[#161616]/80'
                    : 'border-white/5'
                }`}
              >
                {/* Most Popular Tag */}
                {tier.popular && (
                  <div className="absolute top-0 right-0 bg-[#00D4FF] px-4 py-1 text-[9px] font-black text-black uppercase tracking-widest rounded-bl-sm">
                    Most Popular
                  </div>
                )}

                {/* Card Top */}
                <div className="space-y-6">
                  <div>
                    <h3 className={`text-xs uppercase font-black tracking-[0.25em] ${
                      tier.popular ? 'text-[#00D4FF]' : 'text-[#bbc9cf]'
                    }`}>
                      {tier.name} Plan
                    </h3>
                    
                    <div className="flex items-baseline gap-1 mt-4">
                      <span className="text-5xl font-black text-white font-display">
                        ${currentPrice}
                      </span>
                      <span className="text-[#bbc9cf] text-xs uppercase font-bold tracking-widest">
                        / month
                      </span>
                    </div>

                    {billingCycle === 'yearly' && (
                      <span className="text-[10px] text-[#00D4FF] font-semibold tracking-wider block mt-2 uppercase">
                        Billed annually (${currentPrice * 12}/yr)
                      </span>
                    )}
                  </div>

                  {/* Divider */}
                  <div className="h-[1px] bg-white/5" />

                  {/* Features list */}
                  <div className="space-y-4">
                    <span className="text-[10px] uppercase font-bold text-white/40 tracking-wider block">
                      Included Privileges
                    </span>
                    <ul className="space-y-3.5">
                      {tier.features.map((feat) => (
                        <li key={feat} className="flex items-start gap-2.5 text-xs sm:text-sm text-white/90">
                          <Check className="w-4 h-4 text-[#00D4FF] shrink-0 mt-0.5" />
                          <span>{feat}</span>
                        </li>
                      ))}

                      {tier.notIncluded?.map((feat) => (
                        <li key={feat} className="flex items-start gap-2.5 text-xs sm:text-sm text-white/30">
                          <X className="w-4 h-4 text-white/20 shrink-0 mt-0.5" />
                          <span className="line-through">{feat}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Card Button */}
                <div className="pt-8">
                  <button
                    onClick={() => onJoinClick(tier.name)}
                    className={`w-full py-4 text-xs font-black uppercase tracking-widest rounded-sm transition-all cursor-pointer flex items-center justify-center gap-2 ${
                      tier.popular
                        ? 'primary-btn font-extrabold'
                        : 'border border-[#00D4FF] hover:bg-[#00D4FF]/5 text-[#00D4FF]'
                    }`}
                  >
                    <span>Get Started</span>
                    {tier.popular ? (
                      <Flame className="w-4 h-4" />
                    ) : (
                      <Zap className="w-3.5 h-3.5" />
                    )}
                  </button>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Access info footer */}
        <div className="pt-8 text-center flex flex-col sm:flex-row items-center justify-center gap-4 text-xs text-[#bbc9cf] max-w-xl mx-auto opacity-70">
          <Shield className="w-5 h-5 text-[#00D4FF] shrink-0" />
          <p className="font-light">
            All memberships include professional facility orientation, private locker access, and a fully customizable digital training tracker app.
          </p>
        </div>
      </div>
    </section>
  );
}
