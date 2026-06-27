import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowRight, Clock, Award, CheckCircle2, ChevronRight, Sparkles, Filter, X } from 'lucide-react';
import { Program } from '../types';

interface ProgramsProps {
  onJoinClick: (programName?: string) => void;
}

export default function Programs({ onJoinClick }: ProgramsProps) {
  const [activeCategory, setActiveCategory] = useState<'All' | 'Strength' | 'Endurance' | 'Flexibility'>('All');
  const [selectedProgram, setSelectedProgram] = useState<Program | null>(null);

  const programsData: Program[] = [
    {
      id: 'weight-training',
      title: 'Weight Training',
      category: 'Strength',
      description: 'Build explosive power, clean alignment, and lean muscle structure with precision-guided barbell and free weight lifting techniques.',
      image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuC8UHIJ0RIFcICP17hAuYlNGI3A9w48Rc_mnuIgeWRrknkFnlDr5YJY_3EfD9bOWrpYpysULMRBbnOMwsCfL_DoHD2dnqAfW40It0kZQJfLIshZpZgSK2E_sXDduspKGOJMii4uZ5g3lIHl76zhxE9Ki82uQnbmbh5Qp5rlQ1cWFr46pBNCRjCAUvv8rorlweImOCi_zcRPxW4Zcyg-yLAg8JMFE1J5b4FT5zze6sp7urHo41ixyaQQpLwyZwxeoNHpGQUpvFWxQQ',
      duration: '60 mins / Session',
      intensity: 'Intermediate',
      schedule: 'Mon, Wed, Fri — 07:00 / 18:30',
      benefits: [
        'Increases pure mechanical output & explosive force',
        'Improves structural bone density & joint support',
        'Custom 1-on-1 velocity tracking metrics',
        'Comprehensive core stability integration',
      ],
    },
    {
      id: 'fat-loss',
      title: 'Fat Loss & Conditioning',
      category: 'Endurance',
      description: 'High-intensity metabolic conditioning and power interval cycles engineered to incinerate calories and rapidly boost cardiovascular endurance.',
      image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBfdHdnD1p7q0DqKjO4KyiL4Kp9h-iuu9q5mCWoHtqZ8znCq5w0OpdsxyRQdhhaU-Cknl30qBdRdiUzEibUplRfCwI8xiBZ2D-4CEYPZlkHqW-yEAzT84eCbfj8wwsaWIyH0KWCsUYbCKXm0jxa_RlIdg7Lj3ucd3Dkmf3fe8zsR0laNVL2mT6lQCvZpPzhUoQ_VSoG02MU5aP1gKOgHBMqcM5rdXWYHh1dVBxH3Sx1p9TwzzK6E5Q-bYBh18IuCdho-l3TJ2ZXqg',
      duration: '45 mins / Session',
      intensity: 'Elite',
      schedule: 'Tue, Thu, Sat — 06:30 / 19:00',
      benefits: [
        'High metabolic burn continuing hours post-workout',
        'Enhances heart rate variability (HRV) metrics',
        'Incorporates functional calorie-melting circuits',
        'Induces active aerobic & anaerobic metabolic shifts',
      ],
    },
    {
      id: 'yoga-mobility',
      title: 'Yoga & Mobility Recovery',
      category: 'Flexibility',
      description: 'Unlock tight hip flexors, decompress spinal load, and restore mental focus with recovery sessions guided by elite mobility therapists.',
      image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCEm-Z6DN9abMTrt_tslEs3mt0zt9AFVIR0hoVYt_n_5eK_y__4Xtwk83Mw484mbijQ0L07R1xZHPDblWHQ6OXCecHRzhAiu9BppvaI7YvZ53jW5fa2v5ZuMbSYvwmysIyVGOwT86_ZLoMc_Bc-u1iLZYSAz7FEEKpI2iCfCy76Lik_HtgNWDGyDYzrPu5LC_of64LQwr2LyEE4kzivIswHJVgrXtQX9LCa33gZ4LRobty5i-ufl-m2_wDBsVXiA30Uk37ykgRv9g',
      duration: '75 mins / Session',
      intensity: 'Beginner',
      schedule: 'Wed, Sun — 08:30 / 17:00',
      benefits: [
        'Substantially improves joint range of motion (ROM)',
        'Reduces DOMS (Delayed Onset Muscle Soreness)',
        'Active parasympathetic nervous system rebooting',
        'Improves sleep patterns and muscle tissue recovery',
      ],
    },
  ];

  const filteredPrograms = activeCategory === 'All'
    ? programsData
    : programsData.filter(p => p.category === activeCategory);

  return (
    <section id="programs" className="py-24 bg-[#0A0A0A] overflow-hidden border-t border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Title */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <div className="space-y-3 text-left">
            <span className="text-xs font-bold uppercase tracking-[0.25em] text-[#00D4FF] block">
              ATHLETIC TRACKS
            </span>
            <h2 className="font-display font-black text-3xl sm:text-5xl text-white tracking-tight uppercase">
              Elite Programs
            </h2>
            <p className="text-sm sm:text-base text-[#bbc9cf] font-light">
              Tailored pathways and precision modules built to reach your peak physical potential.
            </p>
          </div>

          {/* Filtering Tabs */}
          <div className="flex flex-wrap gap-2">
            {(['All', 'Strength', 'Endurance', 'Flexibility'] as const).map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-4 py-2 text-xs uppercase tracking-wider font-bold rounded-sm transition-all cursor-pointer ${
                  activeCategory === cat
                    ? 'bg-[#00D4FF] text-[#0A0A0A] font-black'
                    : 'bg-white/5 border border-white/10 text-white/70 hover:bg-white/10 hover:text-white'
                }`}
              >
                {cat === 'All' ? 'All Focuses' : `${cat} Focus`}
              </button>
            ))}
          </div>
        </div>

        {/* Horizontal Slider/Responsive Flex Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredPrograms.map((program, index) => (
            <motion.div
              key={program.id}
              layout
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.4, delay: index * 0.1 }}
              className="glass-card overflow-hidden group flex flex-col justify-between"
            >
              <div className="relative h-64 overflow-hidden">
                {/* Image overlay with cover scale */}
                <div
                  className="w-full h-full bg-cover bg-center transition-transform duration-700 group-hover:scale-105"
                  style={{ backgroundImage: `url('${program.image}')` }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#141414] via-transparent to-transparent" />
                
                {/* Floating Tag */}
                <div className="absolute top-4 left-4">
                  <div className="chip-accent px-3 py-1 backdrop-blur-md">
                    <span className="text-[10px] font-bold text-white uppercase tracking-wider">
                      {program.category}
                    </span>
                  </div>
                </div>
              </div>

              {/* Card Body */}
              <div className="p-6 space-y-4 flex-1 flex flex-col justify-between">
                <div className="space-y-2">
                  <h3 className="font-display font-bold text-2xl text-white group-hover:text-[#00D4FF] transition-colors uppercase tracking-tight">
                    {program.title}
                  </h3>
                  <p className="text-sm text-[#bbc9cf] font-light leading-relaxed">
                    {program.description}
                  </p>
                </div>

                <div className="pt-4 border-t border-white/5 flex items-center justify-between">
                  <button
                    onClick={() => setSelectedProgram(program)}
                    className="text-[#00D4FF] font-bold text-xs flex items-center gap-1 uppercase tracking-wider cursor-pointer group/btn"
                  >
                    <span>Explore Program</span>
                    <ArrowRight className="w-4 h-4 group-hover/btn:translate-x-1 transition-transform" />
                  </button>
                  <span className="text-[10px] uppercase font-bold text-white/40 tracking-wider">
                    {program.intensity} Level
                  </span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Program Details Modal */}
      <AnimatePresence>
        {selectedProgram && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedProgram(null)}
              className="absolute inset-0 bg-black/90 backdrop-blur-md"
            />

            {/* Modal Box */}
            <motion.div
              initial={{ scale: 0.95, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.95, opacity: 0, y: 20 }}
              transition={{ type: 'spring', duration: 0.4 }}
              className="relative w-full max-w-2xl overflow-hidden rounded-lg bg-[#141414] border border-white/10 shadow-[0_0_60px_rgba(0,212,255,0.2)] z-10"
            >
              {/* Header Visual with cover overlay */}
              <div className="relative h-56 sm:h-72">
                <div
                  className="w-full h-full bg-cover bg-center"
                  style={{ backgroundImage: `url('${selectedProgram.image}')` }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#141414] via-transparent to-transparent" />
                <button
                  onClick={() => setSelectedProgram(null)}
                  className="absolute top-4 right-4 bg-black/60 backdrop-blur-md p-1.5 rounded-full text-white/80 hover:text-white border border-white/10"
                  aria-label="Close modal"
                >
                  <X className="w-5 h-5" />
                </button>
                <div className="absolute bottom-4 left-6">
                  <div className="chip-accent px-3 py-1 backdrop-blur-md w-fit mb-2">
                    <span className="text-[10px] font-bold text-white uppercase tracking-wider">
                      {selectedProgram.category} TRACK
                    </span>
                  </div>
                  <h3 className="text-2xl sm:text-4xl font-display font-black text-white uppercase tracking-tight">
                    {selectedProgram.title}
                  </h3>
                </div>
              </div>

              {/* Modal Body */}
              <div className="p-6 sm:p-8 space-y-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs sm:text-sm text-[#bbc9cf] bg-[#0A0A0A] p-4 rounded-sm border border-white/5">
                  <div className="flex items-center gap-2">
                    <Clock className="w-4 h-4 text-[#00D4FF]" />
                    <span>Duration: <strong className="text-white">{selectedProgram.duration}</strong></span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Award className="w-4 h-4 text-[#00D4FF]" />
                    <span>Level: <strong className="text-white">{selectedProgram.intensity}</strong></span>
                  </div>
                  <div className="sm:col-span-2 flex items-center gap-2 border-t border-white/5 pt-2 mt-2">
                    <Sparkles className="w-4 h-4 text-[#00D4FF]" />
                    <span>Class Timeline: <strong className="text-white">{selectedProgram.schedule}</strong></span>
                  </div>
                </div>

                {/* Benefits List */}
                <div className="space-y-3">
                  <h4 className="text-xs uppercase font-bold tracking-widest text-[#bbc9cf]">
                    Core Module Outcomes & Benefits
                  </h4>
                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs sm:text-sm">
                    {selectedProgram.benefits.map((benefit, i) => (
                      <li key={i} className="flex items-start gap-2.5 text-[#bbc9cf]">
                        <CheckCircle2 className="w-4.5 h-4.5 text-[#00D4FF] shrink-0 mt-0.5" />
                        <span>{benefit}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Footer Buttons */}
                <div className="pt-6 border-t border-white/5 flex flex-col sm:flex-row gap-4">
                  <button
                    onClick={() => {
                      setSelectedProgram(null);
                      onJoinClick(selectedProgram.title);
                    }}
                    className="flex-1 primary-btn h-12 font-bold uppercase rounded-sm text-xs tracking-wider flex items-center justify-center gap-2"
                  >
                    <span>Reserve Guest Spot</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() => setSelectedProgram(null)}
                    className="px-6 py-3 border border-white/25 hover:border-white text-white rounded-sm text-xs uppercase font-bold tracking-wider"
                  >
                    Close Overview
                  </button>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
