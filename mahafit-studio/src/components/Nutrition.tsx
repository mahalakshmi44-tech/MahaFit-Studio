import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Apple, Flame, Trophy, Activity, Dumbbell, Sparkles, Plus, CheckCircle2, Droplet, Coffee, Clock } from 'lucide-react';

interface Meal {
  time: string;
  type: string;
  name: string;
  macros: { p: number; c: number; f: number; cal: number };
}

interface GoalPlan {
  id: string;
  title: string;
  description: string;
  macroRatio: { protein: number; carbs: number; fat: number };
  tips: string[];
  meals: Meal[];
}

export default function Nutrition() {
  const [activeGoal, setActiveGoal] = useState<string>('hypertrophy');
  const [weightKg, setWeightKg] = useState<string>('75');
  const [activityFactor, setActivityFactor] = useState<number>(1.5); // moderate activity

  const plans: Record<string, GoalPlan> = {
    hypertrophy: {
      id: 'hypertrophy',
      title: 'Muscle Hypertrophy Plan',
      description: 'Engineered for muscle synthesis, cellular rebuilding, and sustained power output.',
      macroRatio: { protein: 35, carbs: 45, fat: 20 },
      tips: [
        'Consume 1.8g to 2.2g of high-quality protein per kilogram of bodyweight daily.',
        'Prioritize complex carbohydrates 90 minutes before your lifting session to maximize glycogen stores.',
        'Hydrate with electrolytes: target 35ml of water per kg of body weight, plus 1L during training.',
        'Utilize a casein protein shake (30g) right before sleep to minimize nocturnal muscle catabolism.'
      ],
      meals: [
        { time: '07:30', type: 'Breakfast', name: 'Scrambled Egg Whites (5) + Whole Egg (1) + Rolled Oats (75g) with Berries', macros: { p: 35, c: 50, f: 8, cal: 410 } },
        { time: '11:30', type: 'Mid-Morning', name: 'Whey Isolate Shake (1.5 scoops) + Almonds (30g)', macros: { p: 38, c: 6, f: 15, cal: 310 } },
        { time: '13:30', type: 'Lunch', name: 'Grilled Chicken Breast (180g) + Brown Rice (150g) + Steamed Asparagus', macros: { p: 45, c: 45, f: 5, cal: 410 } },
        { time: '17:00', type: 'Pre-Workout Snack', name: 'Banana + Rice Cakes (3) with Organic Peanut Butter (15g)', macros: { p: 7, c: 40, f: 8, cal: 260 } },
        { time: '20:00', type: 'Post-Workout Dinner', name: 'Seared Wild Salmon (180g) + Sweet Potato (200g) + Mixed Leafy Greens', macros: { p: 42, c: 40, f: 14, cal: 460 } }
      ]
    },
    fat_loss: {
      id: 'fat_loss',
      title: 'Lean Definition & Fat Loss',
      description: 'Designed to maximize metabolism, preserve lean tissue mass, and optimize caloric deficits.',
      macroRatio: { protein: 45, carbs: 25, fat: 30 },
      tips: [
        'Maintain a controlled caloric deficit of 15% to 20% below your baseline TDEE.',
        'Prioritize dietary fiber (35g+ daily) to promote satiety and stabilize blood sugar.',
        'Consume essential fatty acids (Omega-3s) to support cardiovascular health and optimal hormonal synthesis.',
        'Utilize green tea extract or black coffee pre-workout to naturally enhance lipid oxidation rates.'
      ],
      meals: [
        { time: '08:00', type: 'Breakfast', name: 'Egg White Omelet (6) with Spinach, Mushrooms + Avocado (50g)', macros: { p: 32, c: 8, f: 10, cal: 250 } },
        { time: '12:00', type: 'Lunch', name: 'Grilled Turkey Breast (180g) + Quinoa (100g) + Roasted Broccoli', macros: { p: 44, c: 28, f: 4, cal: 320 } },
        { time: '15:30', type: 'Mid-Afternoon Snack', name: 'Greek Yogurt 0% (200g) with Cinnamon + Chia Seeds (10g)', macros: { p: 22, c: 12, f: 4, cal: 170 } },
        { time: '19:30', type: 'Dinner', name: 'Baked Cod Fillet (200g) + Steamed Cauliflower Mash + Sautéed Zucchini in Olive Oil', macros: { p: 38, c: 15, f: 11, cal: 310 } }
      ]
    },
    endurance: {
      id: 'endurance',
      title: 'Endurance Performance Fueling',
      description: 'Formulated to optimize glycogen loading, maintain energy reserves, and prevent performance crashing.',
      macroRatio: { protein: 20, carbs: 60, fat: 20 },
      tips: [
        'Focus heavily on easily-digestible complex carbohydrates to fully saturate muscle glycogen reserves.',
        'Intra-workout: consume 30g-60g of fast-acting carbs per hour for training sessions exceeding 75 minutes.',
        'Include medium-chain triglycerides (MCTs) to offer alternative direct cellular energy pathways.',
        'Prioritize post-exercise carb-to-protein ratio of 3:1 to accelerate muscular recovery and glycogen reloading.'
      ],
      meals: [
        { time: '07:00', type: 'Breakfast', name: 'Large Bowl of Oatmeal (100g) cooked with Almond Milk, Chia Seeds + Maple Syrup (1 tbsp)', macros: { p: 15, c: 85, f: 9, cal: 480 } },
        { time: '11:00', type: 'Mid-Morning Snack', name: 'Whole Wheat Toast (2 slices) + Mashed Avocado + 2 Hard-boiled Eggs', macros: { p: 18, c: 30, f: 16, cal: 340 } },
        { time: '13:00', type: 'Lunch', name: 'Baked Sweet Potato (250g) + Black Beans (150g) + Grilled Chicken (100g) + Salsa', macros: { p: 35, c: 68, f: 5, cal: 460 } },
        { time: '16:30', type: 'Pre-Run Fuel', name: 'Oat flapjack bar + Dates (4 pieces)', macros: { p: 5, c: 55, f: 6, cal: 290 } },
        { time: '19:30', type: 'Dinner', name: 'Large Pasta bowl (120g dry weight) with Marinara Sauce, Ground Turkey (150g) + Salad', macros: { p: 40, c: 90, f: 12, cal: 630 } }
      ]
    },
    recovery: {
      id: 'recovery',
      title: 'Active Athletic Recovery & Vitality',
      description: 'Rich in anti-inflammatory micronutrients to heal tissues, reduce stress, and restore mobility.',
      macroRatio: { protein: 30, carbs: 40, fat: 30 },
      tips: [
        'Prioritize colorful antioxidant-rich berries, tart cherry juice, and leafy cruciferous greens.',
        'Integrate natural anti-inflammatory fats like Extra Virgin Olive Oil, walnuts, and wild-caught oily fish.',
        'Consume gut-friendly fermented foods (kefir, kimchi) to reinforce healthy digestive absorption rates.',
        'Limit processed sugars and refined grains that promote systemic muscular soreness and inflammation.'
      ],
      meals: [
        { time: '08:00', type: 'Breakfast', name: 'Anti-Inflammatory Smoothie: Spinach, Kale, Blueberries, Ginger, Turmeric, Flaxseed & Collagen peptides', macros: { p: 25, c: 35, f: 8, cal: 310 } },
        { time: '12:30', type: 'Lunch', name: 'Atlantic Salmon Salad: Wild Salmon (150g), Spinach, Walnuts (30g), Blue Cheese + Olive Oil Dressing', macros: { p: 38, c: 12, f: 26, cal: 440 } },
        { time: '16:00', type: 'Afternoon Fuel', name: 'Mixed Berries with Cottage Cheese 2% fat (200g)', macros: { p: 24, c: 15, f: 4, cal: 190 } },
        { time: '19:30', type: 'Dinner', name: 'Lean Grass-fed Beef Sirloin (150g) + Steamed Quinoa (120g) + Roasted Garlic Brussels Sprouts', macros: { p: 40, c: 35, f: 12, cal: 410 } }
      ]
    }
  };

  const activePlan = plans[activeGoal];

  // Precision Weight-based Macro recommendation calculation:
  // Baseline calories calculated on Mifflin-St Jeor estimate times activity level, modified for target goal
  const calculatePersonalizedMacros = () => {
    const w = parseFloat(weightKg);
    if (isNaN(w) || w <= 0) return { calories: 0, pg: 0, cg: 0, fg: 0 };

    // Baseline metabolic calculation: 10 * weight (kg) + 6.25 * 175 (cm avg) - 5 * 30 (age avg) + 5
    const bmr = 10 * w + 6.25 * 175 - 5 * 30 + 5;
    let targetCal = Math.round(bmr * activityFactor);

    if (activeGoal === 'hypertrophy') {
      targetCal += 300; // Caloric surplus
    } else if (activeGoal === 'fat_loss') {
      targetCal -= 400; // Caloric deficit
    } else if (activeGoal === 'recovery') {
      targetCal = Math.round(targetCal * 0.95); // Mild recovery maintenance
    }

    // Macro distributions based on plan ratios
    const ratio = activePlan.macroRatio;
    const proteinCal = (targetCal * ratio.protein) / 100;
    const carbsCal = (targetCal * ratio.carbs) / 100;
    const fatCal = (targetCal * ratio.fat) / 100;

    const pg = Math.round(proteinCal / 4); // 4 cal/g
    const cg = Math.round(carbsCal / 4); // 4 cal/g
    const fg = Math.round(fatCal / 9); // 9 cal/g

    return { calories: targetCal, pg, cg, fg };
  };

  const personalMacros = calculatePersonalizedMacros();

  return (
    <section id="nutrition" className="py-24 px-4 sm:px-6 lg:px-8 bg-[#0A0A0A] relative border-t border-white/5">
      {/* Visual background lights */}
      <div className="absolute top-1/2 left-1/3 w-80 h-80 bg-[#00D4FF]/5 blur-[120px] rounded-full pointer-events-none" />

      <div className="max-w-6xl mx-auto space-y-16 relative z-10">
        
        {/* Section Header */}
        <div className="text-center space-y-4">
          <span className="text-xs font-bold uppercase tracking-[0.3em] text-[#00D4FF]">
            FUEL THE BODY
          </span>
          <h2 className="font-display font-black text-3xl sm:text-5xl text-white tracking-tight uppercase">
            Personalized Nutrition Plans
          </h2>
          <p className="text-sm sm:text-base text-[#bbc9cf] font-light max-w-xl mx-auto">
            Dynamic sports meal blueprints, targeted macronutrient distribution, and elite healthy tips optimized for high-performance athletic goals.
          </p>

          {/* Goal Selectors */}
          <div className="pt-4 flex flex-wrap justify-center gap-2">
            {[
              { id: 'hypertrophy', label: 'Hypertrophy / Bulk', icon: <Dumbbell className="w-3.5 h-3.5" /> },
              { id: 'fat_loss', label: 'Fat Loss / Definition', icon: <Flame className="w-3.5 h-3.5" /> },
              { id: 'endurance', label: 'Endurance Fueling', icon: <Trophy className="w-3.5 h-3.5" /> },
              { id: 'recovery', label: 'Active Recovery', icon: <Apple className="w-3.5 h-3.5" /> },
            ].map((g) => (
              <button
                key={g.id}
                onClick={() => setActiveGoal(g.id)}
                className={`px-4 py-2 text-xs uppercase tracking-wider font-bold rounded-sm flex items-center gap-2 transition-all cursor-pointer ${
                  activeGoal === g.id
                    ? 'bg-[#00D4FF] text-[#0A0A0A] font-black shadow-[0_0_15px_rgba(0,212,255,0.3)]'
                    : 'bg-white/5 border border-white/10 text-white/70 hover:bg-white/10 hover:text-white'
                }`}
              >
                {g.icon}
                <span>{g.label}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Dynamic Dual Grid Column: Configurator & Tips VS Sample Meals */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left Column: Biometric Macro Configurator & Healthy Tips */}
          <div className="lg:col-span-5 space-y-6">
            
            {/* Biometric Macro Configurator Card */}
            <motion.div
              layout
              className="glass-card p-6 rounded-sm text-left border-white/5 space-y-6"
            >
              <div className="flex items-center gap-2">
                <Activity className="w-5 h-5 text-[#00D4FF]" />
                <h3 className="font-display font-bold text-lg text-white uppercase tracking-tight">
                  Biometric Calculator
                </h3>
              </div>

              <div className="space-y-4">
                {/* Weight Input */}
                <div className="space-y-1">
                  <label className="text-[10px] uppercase font-bold text-[#bbc9cf] tracking-widest">
                    Enter Body Weight (KG)
                  </label>
                  <input
                    type="number"
                    min="30"
                    max="250"
                    value={weightKg}
                    onChange={(e) => setWeightKg(e.target.value)}
                    className="w-full bg-[#0A0A0A] border border-[#333] focus:border-[#00D4FF] text-white px-4 py-3 rounded-sm outline-none text-sm transition-all focus:ring-1 focus:ring-[#00D4FF]/30"
                  />
                </div>

                {/* Activity Level Selector */}
                <div className="space-y-1">
                  <label className="text-[10px] uppercase font-bold text-[#bbc9cf] tracking-widest">
                    Weekly Activity Level
                  </label>
                  <select
                    value={activityFactor}
                    onChange={(e) => setActivityFactor(parseFloat(e.target.value))}
                    className="w-full bg-[#0A0A0A] border border-[#333] focus:border-[#00D4FF] text-white px-4 py-3 rounded-sm outline-none text-sm transition-all focus:ring-1 focus:ring-[#00D4FF]/30 cursor-pointer"
                  >
                    <option value={1.2}>Sedentary (No Training)</option>
                    <option value={1.375}>Lightly Active (1-3 sessions/wk)</option>
                    <option value={1.55}>Moderately Active (3-5 sessions/wk)</option>
                    <option value={1.725}>Very Active (6-7 heavy sessions/wk)</option>
                  </select>
                </div>
              </div>

              {/* Dynamic Macros output */}
              {personalMacros.calories > 0 && (
                <div className="p-4 bg-[#0A0A0A] border border-white/5 rounded-sm space-y-4">
                  <div className="flex items-baseline justify-between">
                    <span className="text-[10px] uppercase font-bold text-white/40 tracking-wider">
                      Daily Target Fuel
                    </span>
                    <span className="text-2xl font-black text-[#00D4FF] font-display">
                      {personalMacros.calories} <span className="text-xs font-normal text-white/60">kcal</span>
                    </span>
                  </div>

                  {/* Macro bars visual representation */}
                  <div className="space-y-2">
                    {/* Visual split progress bar */}
                    <div className="h-2 w-full bg-[#1A1A1A] rounded-full overflow-hidden flex">
                      <div
                        className="h-full bg-blue-400 border-r border-black/20"
                        style={{ width: `${activePlan.macroRatio.protein}%` }}
                        title="Protein"
                      />
                      <div
                        className="h-full bg-green-400 border-r border-black/20"
                        style={{ width: `${activePlan.macroRatio.carbs}%` }}
                        title="Carbs"
                      />
                      <div
                        className="h-full bg-yellow-400"
                        style={{ width: `${activePlan.macroRatio.fat}%` }}
                        title="Fat"
                      />
                    </div>

                    {/* Numerical breakdown with grams */}
                    <div className="grid grid-cols-3 gap-2 text-center pt-2">
                      <div className="bg-blue-400/10 p-2 border border-blue-400/20 rounded">
                        <span className="text-[9px] uppercase font-bold text-blue-400 block tracking-widest">Protein</span>
                        <span className="text-sm font-black text-white font-display">{personalMacros.pg}g</span>
                        <span className="text-[9px] text-white/40 block">({activePlan.macroRatio.protein}%)</span>
                      </div>
                      <div className="bg-green-400/10 p-2 border border-green-400/20 rounded">
                        <span className="text-[9px] uppercase font-bold text-green-400 block tracking-widest">Carbs</span>
                        <span className="text-sm font-black text-white font-display">{personalMacros.cg}g</span>
                        <span className="text-[9px] text-white/40 block">({activePlan.macroRatio.carbs}%)</span>
                      </div>
                      <div className="bg-yellow-400/10 p-2 border border-yellow-400/20 rounded">
                        <span className="text-[9px] uppercase font-bold text-yellow-400 block tracking-widest">Fat</span>
                        <span className="text-sm font-black text-white font-display">{personalMacros.fg}g</span>
                        <span className="text-[9px] text-white/40 block">({activePlan.macroRatio.fat}%)</span>
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </motion.div>

            {/* Precision Healthy Tips list */}
            <div className="glass-card p-6 rounded-sm text-left border-white/5 space-y-4">
              <div className="flex items-center gap-2">
                <Sparkles className="w-5 h-5 text-[#00D4FF]" />
                <h3 className="font-display font-bold text-sm text-white uppercase tracking-widest">
                  Precision Healthy Tips
                </h3>
              </div>
              <ul className="space-y-3">
                {activePlan.tips.map((tip, i) => (
                  <li key={i} className="flex gap-3 text-xs sm:text-sm text-[#bbc9cf] items-start">
                    <CheckCircle2 className="w-4.5 h-4.5 text-[#00D4FF] shrink-0 mt-0.5" />
                    <span className="leading-relaxed">{tip}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Right Column: Sample Meals Blueprints */}
          <div className="lg:col-span-7 space-y-6">
            <div className="glass-card p-6 sm:p-8 rounded-sm text-left border-white/5 space-y-6">
              
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="space-y-1">
                  <span className="text-[10px] uppercase font-bold text-[#00D4FF] tracking-widest block leading-none">
                    Elite Blueprint
                  </span>
                  <h3 className="font-display font-black text-2xl text-white uppercase tracking-tight">
                    Sample Daily Meals
                  </h3>
                </div>
                <div className="flex items-center gap-1.5 text-[10px] text-white/40 uppercase font-bold tracking-widest">
                  <Clock className="w-3.5 h-3.5 text-[#00D4FF]" />
                  <span>Timed Distribution</span>
                </div>
              </div>

              {/* Meals Vertical Timeline */}
              <div className="space-y-4">
                <AnimatePresence mode="popLayout">
                  {activePlan.meals.map((meal, index) => (
                    <motion.div
                      key={meal.name}
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -20 }}
                      transition={{ duration: 0.3, delay: index * 0.05 }}
                      className="bg-[#0A0A0A] p-4 border border-white/5 rounded-sm flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 hover:border-white/10 transition-all group"
                    >
                      {/* Left: Time and description */}
                      <div className="space-y-1.5 flex-1">
                        <div className="flex items-center gap-2">
                          <span className="text-xs font-black text-[#00D4FF] font-mono bg-[#00D4FF]/10 px-2 py-0.5 rounded-sm">
                            {meal.time}
                          </span>
                          <span className="text-[10px] uppercase font-black tracking-widest text-white/40">
                            {meal.type}
                          </span>
                        </div>
                        <p className="text-sm text-white font-medium group-hover:text-[#00D4FF] transition-colors leading-relaxed">
                          {meal.name}
                        </p>
                      </div>

                      {/* Right: Meal macros */}
                      <div className="flex gap-2 sm:flex-col items-center sm:items-end shrink-0">
                        <span className="text-sm font-black text-white font-mono bg-white/5 px-2.5 py-1 rounded border border-white/5">
                          {meal.macros.cal} kcal
                        </span>
                        <div className="flex gap-2 text-[9px] uppercase font-semibold text-white/40 font-mono">
                          <span>P: {meal.macros.p}g</span>
                          <span>C: {meal.macros.c}g</span>
                          <span>F: {meal.macros.f}g</span>
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </AnimatePresence>
              </div>

            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
