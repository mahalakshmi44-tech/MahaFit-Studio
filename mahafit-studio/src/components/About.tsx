import React from 'react';
import { motion } from 'motion/react';
import { Users, Shield, Award, Sparkles } from 'lucide-react';

export default function About() {
  return (
    <section id="about" className="py-24 px-4 sm:px-6 lg:px-8 bg-black relative overflow-hidden">
      {/* Decorative dark background mesh */}
      <div className="absolute top-1/4 right-0 w-80 h-80 bg-[#00D4FF]/5 blur-[120px] rounded-full pointer-events-none" />

      <div className="max-w-5xl mx-auto space-y-12">
        {/* Section Header */}
        <div className="space-y-4">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="flex items-center gap-2"
          >
            <Sparkles className="w-4 h-4 text-[#00D4FF]" />
            <span className="text-xs font-bold uppercase tracking-[0.25em] text-[#00D4FF]">
              THE MANIFESTO
            </span>
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="font-display font-black text-3xl sm:text-4xl text-white tracking-tight uppercase"
          >
            About MahaFit Studio
          </motion.h2>
          <div className="w-16 h-1 bg-[#00D4FF]" />
        </div>

        {/* Content Box */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="glass-card p-6 sm:p-10 rounded-sm relative overflow-hidden border border-white/5 shadow-2xl"
        >
          {/* Subtle background glow */}
          <div className="absolute -top-12 -left-12 w-24 h-24 bg-white/5 blur-2xl rounded-full pointer-events-none" />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            {/* Written Copy */}
            <div className="lg:col-span-7 space-y-6 text-sm sm:text-base text-[#bbc9cf] leading-relaxed">
              <p>
                At <span className="text-white font-semibold">MahaFit Studio</span>, we believe that fitness is more than just lifting weights; it's about pushing boundaries and engineering a better version of yourself. Our facility is meticulously designed for athletes and high-performers who demand the absolute best in technology and coaching.
              </p>
              <p>
                From our state-of-the-art sports recovery zones to our real-time biometric tracking systems, every element of MahaFit is fully optimized for your physical and mental growth. We combine elite, sports-science backed training methodologies with an uncompromising community of goal-driven achievers.
              </p>
            </div>

            {/* Stats Grid */}
            <div className="lg:col-span-5 grid grid-cols-2 gap-4">
              <div className="bg-[#141414] border border-white/5 p-6 rounded-sm space-y-2 group hover:border-[#00D4FF]/30 transition-all">
                <Users className="w-6 h-6 text-[#00D4FF]" />
                <div className="text-3xl font-black text-white font-display">10+</div>
                <div className="text-[10px] uppercase font-bold tracking-widest text-[#bbc9cf] leading-none">
                  Expert Coaches
                </div>
                <p className="text-[11px] text-white/40 leading-snug">
                  Elite athletes & master trainers guiding you.
                </p>
              </div>

              <div className="bg-[#141414] border border-white/5 p-6 rounded-sm space-y-2 group hover:border-[#00D4FF]/30 transition-all">
                <Shield className="w-6 h-6 text-[#00D4FF]" />
                <div className="text-3xl font-black text-white font-display">24/7</div>
                <div className="text-[10px] uppercase font-bold tracking-widest text-[#bbc9cf] leading-none">
                  Access Control
                </div>
                <p className="text-[11px] text-white/40 leading-snug">
                  Secure access tags for anytime training.
                </p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
