import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, CheckCircle2, Sparkles, Trophy, Dumbbell } from 'lucide-react';
import { UserLead } from '../types';

interface LeadModalProps {
  isOpen: boolean;
  onClose: () => void;
  selectedTier?: string;
  selectedProgram?: string;
}

export default function LeadModal({ isOpen, onClose, selectedTier, selectedProgram }: LeadModalProps) {
  const [formData, setFormData] = useState<UserLead>({
    name: '',
    email: '',
    phone: '',
    tierId: selectedTier || '',
    programId: selectedProgram || '',
  });

  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  React.useEffect(() => {
    if (isOpen) {
      setFormData({
        name: '',
        email: '',
        phone: '',
        tierId: selectedTier || '',
        programId: selectedProgram || '',
      });
      setSubmitted(false);
    }
  }, [isOpen, selectedTier, selectedProgram]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.phone) return;

    setLoading(true);
    // Simulate API registration call
    setTimeout(() => {
      setLoading(false);
      setSubmitted(true);
    }, 1000);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-black/85 backdrop-blur-md"
          />

          {/* Modal Content */}
          <motion.div
            initial={{ scale: 0.95, opacity: 0, y: 20 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.95, opacity: 0, y: 20 }}
            transition={{ type: 'spring', duration: 0.5 }}
            className="relative w-full max-w-md overflow-hidden rounded-lg bg-[#141414] border border-white/10 shadow-[0_0_50px_rgba(0,212,255,0.15)] z-10"
          >
            {/* Header Glowing accent */}
            <div className="absolute top-0 inset-x-0 h-[2px] bg-gradient-to-r from-transparent via-[#00D4FF] to-transparent" />

            {/* Close Button */}
            <button
              onClick={onClose}
              className="absolute top-4 right-4 text-white/60 hover:text-white transition-colors p-1 hover:bg-white/10 rounded"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="p-6 md:p-8">
              {!submitted ? (
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="space-y-2">
                    <div className="flex items-center gap-2">
                      <Dumbbell className="w-5 h-5 text-[#00D4FF]" />
                      <h3 className="text-xl font-bold font-display text-white tracking-tight">
                        SECURE YOUR SPOT
                      </h3>
                    </div>
                    <p className="text-sm text-[#bbc9cf]">
                      Complete your registration to activate your access pass and kickstart your high-performance journey.
                    </p>
                  </div>

                  <div className="space-y-4">
                    {/* Name input */}
                    <div className="space-y-1">
                      <label className="text-xs uppercase font-semibold text-[#bbc9cf] tracking-wider">
                        Full Name
                      </label>
                      <input
                        type="text"
                        required
                        placeholder="John Doe"
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        className="w-full bg-[#0A0A0A] border border-[#333] focus:border-[#00D4FF] text-white px-4 py-3 rounded-sm outline-none transition-all placeholder:text-white/30 focus:ring-1 focus:ring-[#00D4FF]/30"
                      />
                    </div>

                    {/* Email input */}
                    <div className="space-y-1">
                      <label className="text-xs uppercase font-semibold text-[#bbc9cf] tracking-wider">
                        Email Address
                      </label>
                      <input
                        type="email"
                        required
                        placeholder="john@example.com"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        className="w-full bg-[#0A0A0A] border border-[#333] focus:border-[#00D4FF] text-white px-4 py-3 rounded-sm outline-none transition-all placeholder:text-white/30 focus:ring-1 focus:ring-[#00D4FF]/30"
                      />
                    </div>

                    {/* Phone input */}
                    <div className="space-y-1">
                      <label className="text-xs uppercase font-semibold text-[#bbc9cf] tracking-wider">
                        Phone Number
                      </label>
                      <input
                        type="tel"
                        required
                        placeholder="+1 (555) 000-0000"
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        className="w-full bg-[#0A0A0A] border border-[#333] focus:border-[#00D4FF] text-white px-4 py-3 rounded-sm outline-none transition-all placeholder:text-white/30 focus:ring-1 focus:ring-[#00D4FF]/30"
                      />
                    </div>

                    {/* Auto-selected details (Tier / Program) */}
                    {(formData.tierId || formData.programId) && (
                      <div className="bg-[#1A1A1A] p-3 rounded border border-white/5 space-y-1">
                        <span className="text-[10px] uppercase font-bold text-[#00D4FF] tracking-widest block">
                          Selected Option
                        </span>
                        <div className="text-sm text-white font-medium">
                          {formData.tierId && `Membership: ${formData.tierId.toUpperCase()} TIER`}
                          {formData.programId && `Training Focus: ${formData.programId}`}
                        </div>
                      </div>
                    )}
                  </div>

                  <button
                    type="submit"
                    disabled={loading}
                    className="w-full primary-btn h-12 font-bold uppercase rounded-sm tracking-wider flex items-center justify-center gap-2 cursor-pointer"
                  >
                    {loading ? (
                      <div className="w-5 h-5 border-2 border-[#0A0A0A] border-t-transparent rounded-full animate-spin" />
                    ) : (
                      <>
                        <span>Activate Gym Pass</span>
                        <Sparkles className="w-4 h-4" />
                      </>
                    )}
                  </button>
                </form>
              ) : (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="text-center py-6 space-y-6"
                >
                  <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-[#00D4FF]/10 border border-[#00D4FF]/30 text-[#00D4FF] shadow-[0_0_20px_rgba(0,212,255,0.2)]">
                    <CheckCircle2 className="w-10 h-10" />
                  </div>

                  <div className="space-y-2">
                    <h3 className="text-2xl font-bold font-display text-white tracking-tight">
                      ACCESS CONFIRMED
                    </h3>
                    <p className="text-[#bbc9cf] text-sm max-w-xs mx-auto">
                      Welcome to the elite, <span className="text-white font-semibold">{formData.name}</span>! An onboarding advisor has sent your QR invitation to <span className="text-white font-semibold">{formData.email}</span>.
                    </p>
                  </div>

                  <div className="bg-white/5 border border-white/10 rounded p-4 text-left space-y-3">
                    <div className="flex gap-2 items-center text-xs font-semibold text-[#00D4FF] uppercase tracking-wider">
                      <Trophy className="w-4 h-4" />
                      <span>Next Steps For You:</span>
                    </div>
                    <ul className="text-xs text-[#bbc9cf] space-y-2 list-disc pl-4">
                      <li>Present your email invitation code at the front desk.</li>
                      <li>Unlock your 24/7 RFID wristband activator.</li>
                      <li>Complete your complimentary elite biomechanics tracking evaluation.</li>
                    </ul>
                  </div>

                  <button
                    onClick={onClose}
                    className="w-full border border-[#00D4FF]/30 hover:border-[#00D4FF] text-white/80 hover:text-white py-3 rounded-sm text-xs uppercase font-semibold tracking-widest transition-all"
                  >
                    Let's Begin
                  </button>
                </motion.div>
              )}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
