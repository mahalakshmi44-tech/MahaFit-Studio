import React from 'react';
import { motion } from 'motion/react';
import { ArrowDown, Flame, ShieldAlert, Zap } from 'lucide-react';

interface HeroProps {
  onJoinClick: () => void;
  onViewMembershipClick: () => void;
}

export default function Hero({ onJoinClick, onViewMembershipClick }: HeroProps) {
  return (
    <section className="relative min-h-screen flex items-center justify-start px-4 sm:px-6 lg:px-8 overflow-hidden pt-20">
      {/* Background Image Container */}
      <div className="absolute inset-0 z-0">
        <div
          className="w-full h-full bg-cover bg-center scale-105"
          style={{
            backgroundImage: `url('https://lh3.googleusercontent.com/aida-public/AB6AXuAnMVYelTbihCOC5GsEWl06Z2GJYUEbfnKcH-MyBjCaV4F_SoyPufCgXlGzSnnfvW65YtC7sxM_F36R1yFSEIc_vDCbkQhKs-HxWtZ5cq6s47udb4SDxlAbQpk7YYDpOQ5BvPLzxFi8hQdaYyrnXgy9HDpxfxDceqttRGQe_3FJoTSrMTsFG5ll4dK5Pb_Hc0b6wAGp8BdWJ_TUwk9MfwxjUs0A-5QsrLzJzVgwjAcM1nJHKmQleXoSSgdOG94wGsEm2Iiwpn0bFg')`,
            filter: 'brightness(0.35) contrast(1.1) saturate(0.9)',
          }}
          aria-label="Elite Dark Gym with Blue Neons"
        />
        {/* Ambient Dark Overlay Masks to ensure maximum readability and fade out on sides */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A0A] via-transparent to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#0A0A0A]/90 via-[#0A0A0A]/30 to-transparent" />
      </div>

      <div className="relative z-10 max-w-4xl mx-auto lg:mx-0 lg:pl-12 space-y-8 text-left">
        {/* Category Pill Tag */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="inline-flex items-center gap-2 px-3 py-1 bg-[#00D4FF]/10 border border-[#00D4FF]/25 rounded-full"
        >
          <Zap className="w-3.5 h-3.5 text-[#00D4FF] animate-pulse" />
          <span className="text-[10px] font-bold font-sans text-[#00D4FF] tracking-[0.2em] uppercase">
            Precision Performance
          </span>
        </motion.div>

        {/* Hero Title and Description */}
        <div className="space-y-4">
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="font-display font-black text-4xl sm:text-6xl lg:text-7xl text-white tracking-tighter leading-[0.95] uppercase"
          >
            Transform Your <br />
            <span className="text-[#00D4FF] relative">
              Body
              <span className="absolute bottom-1 left-0 right-0 h-[6px] bg-[#00D4FF]/20 -z-10 rounded-full" />
            </span>
            , Transform <br />
            Your Life
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-base sm:text-xl text-[#bbc9cf] font-sans max-w-lg leading-relaxed font-light"
          >
            Train smarter with expert coaches, modern biometric tracking, and athletic conditioning programs customized to push your absolute limits.
          </motion.p>
        </div>

        {/* Hero CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="flex flex-col sm:flex-row gap-4 max-w-md"
        >
          <button
            onClick={onJoinClick}
            className="primary-btn h-14 px-8 font-bold rounded-sm uppercase tracking-wider text-xs flex items-center justify-center gap-2 cursor-pointer"
          >
            <span>Join Now</span>
            <Flame className="w-4 h-4" />
          </button>
          <button
            onClick={onViewMembershipClick}
            className="border-[1.5px] border-[#00D4FF] hover:bg-[#00D4FF]/5 text-[#00D4FF] h-14 px-8 font-bold rounded-sm uppercase tracking-wider text-xs flex items-center justify-center gap-2 bg-transparent transition-all cursor-pointer"
          >
            <span>View Membership</span>
          </button>
        </motion.div>

        {/* Feature quick highlights */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.6 }}
          className="pt-8 flex items-center gap-6 text-white/50 border-t border-white/5 max-w-md"
        >
          <div className="flex items-center gap-2">
            <span className="w-1.5 h-1.5 bg-[#00D4FF] rounded-full animate-ping" />
            <span className="text-[10px] uppercase font-bold tracking-widest text-[#bbc9cf]">
              24/7 RFID Access
            </span>
          </div>
          <div className="flex items-center gap-2">
            <span className="w-1.5 h-1.5 bg-[#00D4FF] rounded-full" />
            <span className="text-[10px] uppercase font-bold tracking-widest text-[#bbc9cf]">
              Complimentary Assessment
            </span>
          </div>
        </motion.div>
      </div>

      {/* Slide down mouse indicators */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 hidden md:flex flex-col items-center gap-1.5 opacity-50 hover:opacity-100 transition-opacity">
        <span className="text-[9px] uppercase tracking-widest font-semibold text-white">
          Scroll Down
        </span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ repeat: Infinity, duration: 1.5 }}
        >
          <ArrowDown className="w-4 h-4 text-[#00D4FF]" />
        </motion.div>
      </div>
    </section>
  );
}
