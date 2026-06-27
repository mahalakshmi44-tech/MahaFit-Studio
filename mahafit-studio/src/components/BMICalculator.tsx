import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Activity, Dumbbell, Sparkles, Scale, Info, CheckCircle2 } from 'lucide-react';

export default function BMICalculator() {
  const [weight, setWeight] = useState<string>('');
  const [height, setHeight] = useState<string>('');
  const [bmiResult, setBmiResult] = useState<{
    bmi: number;
    category: 'Underweight' | 'Healthy Weight' | 'Overweight' | 'Obese';
    color: string;
    bgPill: string;
    pointerPos: number;
    advice: string;
    recommendedProgram: string;
  } | null>(null);

  const calculateBMI = (e: React.FormEvent) => {
    e.preventDefault();
    const w = parseFloat(weight);
    const h = parseFloat(height) / 100; // convert cm to m

    if (w > 0 && h > 0) {
      const bmi = parseFloat((w / (h * h)).toFixed(1));
      
      let category: 'Underweight' | 'Healthy Weight' | 'Overweight' | 'Obese' = 'Healthy Weight';
      let color = 'text-[#00D4FF]';
      let bgPill = 'bg-[#00D4FF]/20 text-[#00D4FF] border-[#00D4FF]/30';
      let pointerPos = 45; // percentage on gauge track
      let advice = '';
      let recommendedProgram = '';

      if (bmi < 18.5) {
        category = 'Underweight';
        color = 'text-blue-400';
        bgPill = 'bg-blue-400/20 text-blue-400 border-blue-400/30';
        // Map 10-18.5 into 0% - 20%
        pointerPos = Math.max(5, Math.min(20, ((bmi - 10) / 8.5) * 20));
        advice = 'Focus on controlled muscle hypertrophy and positive caloric surplus with balanced macros.';
        recommendedProgram = 'Weight Training Focus';
      } else if (bmi >= 18.5 && bmi < 25) {
        category = 'Healthy Weight';
        color = 'text-green-400';
        bgPill = 'bg-green-400/20 text-green-400 border-green-400/30';
        // Map 18.5-25 into 20% - 50%
        pointerPos = 20 + ((bmi - 18.5) / 6.5) * 30;
        advice = 'Superb body composition. Focus on conditioning, progressive overload strength, and athletic mobility.';
        recommendedProgram = 'Elite Conditioning Track';
      } else if (bmi >= 25 && bmi < 30) {
        category = 'Overweight';
        color = 'text-yellow-400';
        bgPill = 'bg-yellow-400/20 text-yellow-400 border-yellow-400/30';
        // Map 25-30 into 50% - 75%
        pointerPos = 50 + ((bmi - 25) / 5) * 25;
        advice = 'Increase metabolic conditioning and high-intensity interval pacing to promote premium fat-loss.';
        recommendedProgram = 'Fat Loss & HIIT Conditioning';
      } else {
        category = 'Obese';
        color = 'text-red-400';
        bgPill = 'bg-red-400/20 text-red-400 border-red-400/30';
        // Map 30-40 into 75% - 95%
        pointerPos = 75 + Math.min(20, ((bmi - 30) / 10) * 20);
        advice = 'Recommended structured metabolic conditioning paired with professional low-impact joint alignment plans.';
        recommendedProgram = 'Power Conditioning / Low Impact Strength';
      }

      setBmiResult({
        bmi,
        category,
        color,
        bgPill,
        pointerPos,
        advice,
        recommendedProgram,
      });
    }
  };

  return (
    <section id="bmi" className="py-24 px-4 sm:px-6 lg:px-8 bg-[#0A0A0A] relative border-t border-white/5">
      <div className="absolute top-1/3 right-10 w-72 h-72 bg-[#00D4FF]/5 blur-[120px] rounded-full pointer-events-none" />

      <div className="max-w-4xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
        
        {/* Intro copy */}
        <div className="lg:col-span-5 space-y-6 text-left">
          <div className="space-y-3">
            <span className="text-xs font-bold uppercase tracking-[0.25em] text-[#00D4FF] block">
              BIOMETRIC AUDIT
            </span>
            <h2 className="font-display font-black text-3xl sm:text-4xl text-white tracking-tight uppercase">
              BMI Calculator
            </h2>
            <div className="w-12 h-1 bg-[#00D4FF]" />
          </div>
          <p className="text-sm sm:text-base text-[#bbc9cf] font-light leading-relaxed">
            BMI (Body Mass Index) serves as a baseline biometric proxy to evaluate body mass relative to skeletal structure. Use our precision tracker to calculate your index and check your recommended fitness track.
          </p>
          <div className="bg-[#141414] border border-white/5 p-4 rounded-sm flex items-start gap-3">
            <Info className="w-5 h-5 text-[#00D4FF] shrink-0 mt-0.5" />
            <p className="text-xs text-[#bbc9cf] leading-relaxed">
              MahaFit coaches utilize skeletal dimensions, muscle telemetry ratios, and fat indices for a complete custom formulation, but BMI provides an immediate, verified initial focus baseline.
            </p>
          </div>
        </div>

        {/* Interactive Calculator Card */}
        <div className="lg:col-span-7">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="glass-card p-6 sm:p-8 rounded-sm space-y-8 relative overflow-hidden"
          >
            {/* Dynamic Corner Accent */}
            <div className="absolute top-0 right-0 w-2 h-16 bg-[#00D4FF]" />

            <form onSubmit={calculateBMI} className="space-y-6 text-left">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                
                {/* Weight Input */}
                <div className="space-y-2">
                  <div className="flex items-center gap-1.5 text-xs font-bold uppercase text-[#bbc9cf] tracking-widest">
                    <Scale className="w-4 h-4 text-[#00D4FF]" />
                    <label>Weight (KG)</label>
                  </div>
                  <input
                    type="number"
                    required
                    min="20"
                    max="300"
                    placeholder="e.g. 75"
                    value={weight}
                    onChange={(e) => setWeight(e.target.value)}
                    className="w-full bg-[#0A0A0A] border border-[#333] focus:border-[#00D4FF] text-white p-4 rounded-sm outline-none transition-all placeholder:text-white/20 focus:ring-1 focus:ring-[#00D4FF]/30"
                  />
                </div>

                {/* Height Input */}
                <div className="space-y-2">
                  <div className="flex items-center gap-1.5 text-xs font-bold uppercase text-[#bbc9cf] tracking-widest">
                    <Activity className="w-4 h-4 text-[#00D4FF]" />
                    <label>Height (CM)</label>
                  </div>
                  <input
                    type="number"
                    required
                    min="100"
                    max="250"
                    placeholder="e.g. 180"
                    value={height}
                    onChange={(e) => setHeight(e.target.value)}
                    className="w-full bg-[#0A0A0A] border border-[#333] focus:border-[#00D4FF] text-white p-4 rounded-sm outline-none transition-all placeholder:text-white/20 focus:ring-1 focus:ring-[#00D4FF]/30"
                  />
                </div>
              </div>

              <button
                type="submit"
                className="w-full primary-btn py-4 font-black uppercase text-xs rounded-sm tracking-widest cursor-pointer"
              >
                Calculate Result
              </button>
            </form>

            {/* Results Display Pane */}
            <AnimatePresence>
              {bmiResult && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  exit={{ opacity: 0, height: 0 }}
                  className="space-y-6 pt-6 border-t border-white/10 text-left overflow-hidden"
                >
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div>
                      <span className="text-[10px] uppercase font-bold text-white/40 tracking-widest block leading-none">
                        Your Body Mass Index
                      </span>
                      <div className="flex items-baseline gap-2 mt-2">
                        <span className={`text-5xl font-black font-display ${bmiResult.color}`}>
                          {bmiResult.bmi}
                        </span>
                        <span className="text-white/50 text-xs">BMI units</span>
                      </div>
                    </div>
                    
                    {/* Category pill */}
                    <div className={`px-4 py-2 border rounded-full text-xs uppercase font-extrabold tracking-wider w-fit h-fit ${bmiResult.bgPill}`}>
                      {bmiResult.category}
                    </div>
                  </div>

                  {/* Multi-Colored Range Bar and Needle Indicator */}
                  <div className="space-y-2">
                    <div className="relative pt-4">
                      {/* Range tracks */}
                      <div className="h-2 w-full bg-[#1A1A1A] rounded-full overflow-hidden flex">
                        <div className="h-full bg-blue-400 w-[18.5%] border-r border-black/20" title="Underweight < 18.5" />
                        <div className="h-full bg-green-400 w-[6.5%] border-r border-black/20" title="Healthy 18.5 - 25" />
                        <div className="h-full bg-yellow-400 w-[5%] border-r border-black/20" title="Overweight 25 - 30" />
                        <div className="h-full bg-red-400 flex-1" title="Obese > 30" />
                      </div>

                      {/* Moving needle with Layout animations */}
                      <motion.div
                        animate={{ left: `${bmiResult.pointerPos}%` }}
                        transition={{ type: 'spring', stiffness: 120, damping: 15 }}
                        className="absolute top-2 transform -translate-x-1/2"
                      >
                        <div className="w-0 h-0 border-l-[6px] border-l-transparent border-r-[6px] border-r-transparent border-b-[8px] border-b-[#00D4FF]" />
                      </motion.div>
                    </div>

                    {/* Gauge labels */}
                    <div className="flex justify-between text-[10px] text-white/40 font-bold uppercase tracking-wider">
                      <span>Underweight (18.5)</span>
                      <span>Healthy (25)</span>
                      <span>Overweight (30)</span>
                    </div>
                  </div>

                  {/* Program advice recommendation block */}
                  <motion.div
                    initial={{ scale: 0.98, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    className="p-4 bg-[#0A0A0A] border border-white/5 rounded-sm space-y-3"
                  >
                    <div className="flex items-center gap-2 text-xs font-bold text-[#00D4FF] uppercase tracking-wider">
                      <Sparkles className="w-4 h-4" />
                      <span>Coaching Insight Advisor</span>
                    </div>
                    <p className="text-xs text-[#bbc9cf] leading-relaxed">
                      {bmiResult.advice}
                    </p>
                    <div className="flex items-center gap-2 border-t border-white/5 pt-2 text-xs">
                      <Dumbbell className="w-3.5 h-3.5 text-[#00D4FF]" />
                      <span className="text-white">Recommended track: <strong className="text-[#00D4FF] font-black">{bmiResult.recommendedProgram}</strong></span>
                    </div>
                  </motion.div>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
