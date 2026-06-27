import React from 'react';
import { motion } from 'motion/react';
import { UserCheck, Dumbbell, Clock, LineChart, Utensils, ArrowUpRight } from 'lucide-react';

export default function BentoGrid() {
  const pillars = [
    {
      icon: <UserCheck className="w-10 h-10 text-[#00D4FF]" />,
      title: 'Certified Trainers',
      description: 'Train under elite sports performance scientists, former competitive powerlifters, and recovery experts dedicated to your form and precision.',
      colSpan: 'col-span-1',
    },
    {
      icon: <Dumbbell className="w-10 h-10 text-[#00D4FF]" />,
      title: 'Modern Equipment',
      description: 'Machined Olympic racks, biomechanically optimized weight stacks, and premium plate loading stations that align exactly with human anatomy.',
      colSpan: 'col-span-1',
    },
    {
      icon: <Clock className="w-10 h-10 text-[#00D4FF]" />,
      title: 'Flexible Timing',
      description: 'Your life, your schedule. 24-hour physical keycard access and scheduled training bookings fit seamlessly into high-productivity routines.',
      colSpan: 'col-span-1',
    },
    {
      icon: <LineChart className="w-10 h-10 text-[#00D4FF]" />,
      title: 'Progress Tracking',
      description: 'Interactive cellular tracking and body mass telemetry dashboard lets you measure, evaluate, and optimize progress week-over-week.',
      colSpan: 'col-span-1',
    },
    {
      icon: <Utensils className="w-10 h-10 text-[#00D4FF]" />,
      title: 'Personalized Nutrition Plans',
      description: 'Fuel your transformation with custom macro targets and metabolic meal plans created in coordination with certified athletic sports dietitians.',
      colSpan: 'col-span-1 sm:col-span-2 lg:col-span-2',
    },
  ];

  return (
    <section id="excellence" className="py-24 px-4 sm:px-6 lg:px-8 bg-[#0E0E0E] relative overflow-hidden">
      {/* Decorative vertical grid lines for that precision technical feel */}
      <div className="absolute inset-0 opacity-[0.02] bg-[linear-gradient(to_right,#808080_1px,transparent_1px),linear-gradient(to_bottom,#808080_1px,transparent_1px)] bg-[size:40px_40px]" />

      <div className="max-w-6xl mx-auto space-y-16 relative z-10">
        {/* Header Block */}
        <div className="text-center space-y-3">
          <span className="text-xs font-bold uppercase tracking-[0.3em] text-[#00D4FF]">
            BENEFITS PLATFORM
          </span>
          <h2 className="font-display font-black text-3xl sm:text-5xl text-white tracking-tight uppercase">
            Engineered for Excellence
          </h2>
          <p className="text-sm sm:text-base text-[#bbc9cf] max-w-xl mx-auto font-light">
            Every feature is designed with precision engineering, advanced sports science, and personal comfort to foster high-performance results.
          </p>
        </div>

        {/* Bento Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {pillars.map((pillar, i) => (
            <motion.div
              key={pillar.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className={`glass-card p-6 sm:p-8 rounded-sm flex flex-col justify-between space-y-6 relative overflow-hidden group ${pillar.colSpan}`}
            >
              {/* Corner spot gradient on hover */}
              <div className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-br from-[#00D4FF]/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none" />

              {/* Icon Container */}
              <div className="space-y-4">
                <div className="p-3 w-fit bg-[#0A0A0A] border border-white/5 rounded-sm group-hover:border-[#00D4FF]/30 transition-colors">
                  {pillar.icon}
                </div>
                <h3 className="font-display font-bold text-lg sm:text-xl text-white uppercase tracking-tight group-hover:text-[#00D4FF] transition-colors flex items-center justify-between">
                  <span>{pillar.title}</span>
                  <ArrowUpRight className="w-4 h-4 opacity-0 group-hover:opacity-50 transition-opacity" />
                </h3>
              </div>

              {/* Description */}
              <p className="text-xs sm:text-sm text-[#bbc9cf] leading-relaxed font-light">
                {pillar.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
