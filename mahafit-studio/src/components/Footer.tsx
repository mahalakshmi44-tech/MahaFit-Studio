import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Share2, Mail, Check, Copy, Shield, Sparkles, MessageSquare, Send } from 'lucide-react';

export default function Footer() {
  const [copied, setCopied] = useState(false);
  const [showShareModal, setShowShareModal] = useState(false);
  const [showContactModal, setShowContactModal] = useState(false);
  const [emailInput, setEmailInput] = useState('');
  const [msgInput, setMsgInput] = useState('');
  const [contactSuccess, setContactSuccess] = useState(false);

  const handleCopyLink = () => {
    navigator.clipboard.writeText(window.location.href);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleContactSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!emailInput || !msgInput) return;
    setContactSuccess(true);
    setTimeout(() => {
      setContactSuccess(false);
      setShowContactModal(false);
      setEmailInput('');
      setMsgInput('');
    }, 2000);
  };

  const handleScrollTo = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    const target = document.querySelector(id);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <footer className="bg-[#0E0E0E] w-full py-16 border-t border-white/5 relative z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-12 gap-12">
        
        {/* Brand Column */}
        <div className="md:col-span-5 space-y-6 text-left">
          <a
            href="#"
            onClick={(e) => {
              e.preventDefault();
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="flex items-center gap-2 group w-fit"
          >
            <div className="relative flex items-center justify-center w-8 h-8 rounded-sm bg-[#00D4FF]/10 border border-[#00D4FF]/30">
              <span className="font-display text-sm font-extrabold text-white tracking-tighter">MA</span>
            </div>
            <div className="flex flex-col">
              <span className="font-display text-base font-extrabold text-white tracking-widest leading-none">
                MAHAFIT
              </span>
              <span className="text-[8px] uppercase tracking-[0.25em] text-[#00D4FF] font-semibold">
                STUDIO
              </span>
            </div>
          </a>

          <p className="text-sm text-[#bbc9cf] max-w-sm font-light leading-relaxed">
            Elevating human potential through meticulous precision training, biomechanical tracking, and elite sports sciences.
          </p>

          {/* Social Social Actions */}
          <div className="flex gap-3">
            <button
              onClick={() => setShowShareModal(true)}
              className="w-10 h-10 flex items-center justify-center bg-white/5 border border-white/10 rounded-sm text-[#00D4FF] hover:bg-[#00D4FF] hover:text-[#0A0A0A] transition-all cursor-pointer"
              title="Share Website"
              aria-label="Share this website"
            >
              <Share2 className="w-4 h-4" />
            </button>
            <button
              onClick={() => setShowContactModal(true)}
              className="w-10 h-10 flex items-center justify-center bg-white/5 border border-white/10 rounded-sm text-[#00D4FF] hover:bg-[#00D4FF] hover:text-[#0A0A0A] transition-all cursor-pointer"
              title="Contact Support"
              aria-label="Send email"
            >
              <Mail className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Navigation Column */}
        <div className="md:col-span-3 space-y-4 text-left">
          <h4 className="text-white font-semibold uppercase text-xs tracking-widest">
            Navigation
          </h4>
          <nav className="flex flex-col gap-2">
            <a
              href="#about"
              onClick={(e) => handleScrollTo(e, '#about')}
              className="text-[#bbc9cf] text-xs uppercase tracking-wider hover:text-[#00D4FF] transition-colors"
            >
              manifesto
            </a>
            <a
              href="#excellence"
              onClick={(e) => handleScrollTo(e, '#excellence')}
              className="text-[#bbc9cf] text-xs uppercase tracking-wider hover:text-[#00D4FF] transition-colors"
            >
              Excellence Pillars
            </a>
            <a
              href="#programs"
              onClick={(e) => handleScrollTo(e, '#programs')}
              className="text-[#bbc9cf] text-xs uppercase tracking-wider hover:text-[#00D4FF] transition-colors"
            >
              Elite Programs
            </a>
            <a
              href="#nutrition"
              onClick={(e) => handleScrollTo(e, '#nutrition')}
              className="text-[#bbc9cf] text-xs uppercase tracking-wider hover:text-[#00D4FF] transition-colors"
            >
              Personalized Nutrition
            </a>
            <a
              href="#membership"
              onClick={(e) => handleScrollTo(e, '#membership')}
              className="text-[#bbc9cf] text-xs uppercase tracking-wider hover:text-[#00D4FF] transition-colors"
            >
              membership pricing
            </a>
            <a
              href="#bmi"
              onClick={(e) => handleScrollTo(e, '#bmi')}
              className="text-[#bbc9cf] text-xs uppercase tracking-wider hover:text-[#00D4FF] transition-colors"
            >
              Biometric BMI Tracker
            </a>
          </nav>
        </div>

        {/* Legal Column */}
        <div className="md:col-span-4 space-y-4 text-left">
          <h4 className="text-white font-semibold uppercase text-xs tracking-widest">
            Legal & Compliance
          </h4>
          <nav className="flex flex-col gap-2">
            <a
              href="#"
              onClick={(e) => e.preventDefault()}
              className="text-[#bbc9cf] text-xs uppercase tracking-wider hover:text-[#00D4FF] transition-colors"
            >
              Privacy Policy
            </a>
            <a
              href="#"
              onClick={(e) => e.preventDefault()}
              className="text-[#bbc9cf] text-xs uppercase tracking-wider hover:text-[#00D4FF] transition-colors"
            >
              Terms of Service
            </a>
            <a
              href="#"
              onClick={(e) => e.preventDefault()}
              className="text-[#bbc9cf] text-xs uppercase tracking-wider hover:text-[#00D4FF] transition-colors"
            >
              RFID Liability Waiver
            </a>
          </nav>
        </div>

        {/* Bottom copyright line */}
        <div className="md:col-span-12 pt-8 border-t border-white/5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-center">
          <p className="text-[10px] text-[#bbc9cf] tracking-widest uppercase mx-auto sm:mx-0">
            © 2026 MAHAFIT STUDIO. PRECISION PERFORMANCE. ALL RIGHTS RESERVED.
          </p>
          <div className="flex justify-center items-center gap-1.5 text-[9px] uppercase tracking-widest text-[#bbc9cf] opacity-50">
            <Shield className="w-3.5 h-3.5 text-[#00D4FF]" />
            <span>BIO-TRACKING COMPLIANT</span>
          </div>
        </div>
      </div>

      {/* Share Modal */}
      <AnimatePresence>
        {showShareModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowShareModal(false)}
              className="absolute inset-0 bg-black/85 backdrop-blur-sm"
            />
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="relative w-full max-w-sm rounded-lg bg-[#141414] border border-white/10 p-6 space-y-6 z-10"
            >
              <div className="space-y-1 text-left">
                <span className="text-[10px] text-[#00D4FF] uppercase font-bold tracking-widest">
                  Connect & Inspire
                </span>
                <h3 className="text-lg font-bold font-display text-white uppercase">
                  Share MahaFit Studio
                </h3>
              </div>

              <div className="flex gap-2 items-center bg-[#0A0A0A] border border-white/5 p-3 rounded text-sm text-white/70 overflow-hidden select-all font-mono">
                <span className="truncate flex-1">{window.location.href}</span>
                <button
                  onClick={handleCopyLink}
                  className="p-1.5 hover:bg-white/5 rounded text-[#00D4FF] transition-colors shrink-0"
                >
                  {copied ? <Check className="w-4 h-4 text-green-400" /> : <Copy className="w-4 h-4" />}
                </button>
              </div>

              <button
                onClick={() => setShowShareModal(false)}
                className="w-full py-2.5 bg-white/5 hover:bg-white/10 text-white rounded text-xs uppercase font-bold tracking-widest transition-colors"
              >
                Close
              </button>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Contact Support Mail Modal */}
      <AnimatePresence>
        {showContactModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowContactModal(false)}
              className="absolute inset-0 bg-black/85 backdrop-blur-sm"
            />
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="relative w-full max-w-sm rounded-lg bg-[#141414] border border-white/10 p-6 z-10"
            >
              {contactSuccess ? (
                <div className="py-6 text-center space-y-4">
                  <div className="inline-flex items-center justify-center w-12 h-12 bg-green-500/10 border border-green-500/20 text-green-400 rounded-full">
                    <Check className="w-6 h-6" />
                  </div>
                  <div className="space-y-1">
                    <h3 className="text-lg font-bold font-display text-white">MESSAGE SENT</h3>
                    <p className="text-xs text-[#bbc9cf]">An elite training officer will respond within 1 hour.</p>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleContactSubmit} className="space-y-4 text-left">
                  <div className="space-y-1">
                    <div className="flex items-center gap-1.5 text-xs text-[#00D4FF] uppercase font-bold tracking-widest">
                      <MessageSquare className="w-4 h-4" />
                      <span>Direct Advisory</span>
                    </div>
                    <h3 className="text-lg font-bold font-display text-white uppercase">
                      Contact MahaFit
                    </h3>
                  </div>

                  <div className="space-y-3">
                    <div className="space-y-1">
                      <label className="text-[10px] uppercase font-bold text-[#bbc9cf] tracking-widest">
                        Your Email
                      </label>
                      <input
                        type="email"
                        required
                        value={emailInput}
                        onChange={(e) => setEmailInput(e.target.value)}
                        placeholder="athlete@example.com"
                        className="w-full bg-[#0A0A0A] border border-[#333] text-white px-3 py-2 rounded-sm outline-none text-sm focus:border-[#00D4FF]"
                      />
                    </div>

                    <div className="space-y-1">
                      <label className="text-[10px] uppercase font-bold text-[#bbc9cf] tracking-widest">
                        Your Inquiry
                      </label>
                      <textarea
                        required
                        rows={3}
                        value={msgInput}
                        onChange={(e) => setMsgInput(e.target.value)}
                        placeholder="Ask about schedules, memberships, or assessments..."
                        className="w-full bg-[#0A0A0A] border border-[#333] text-white px-3 py-2 rounded-sm outline-none text-sm focus:border-[#00D4FF] resize-none"
                      />
                    </div>
                  </div>

                  <div className="flex gap-3 pt-2">
                    <button
                      type="submit"
                      className="flex-1 primary-btn py-3 text-xs font-bold uppercase tracking-widest rounded-sm flex items-center justify-center gap-2 cursor-pointer"
                    >
                      <span>Send Advisory</span>
                      <Send className="w-3.5 h-3.5" />
                    </button>
                    <button
                      type="button"
                      onClick={() => setShowContactModal(false)}
                      className="px-4 py-3 bg-white/5 hover:bg-white/10 text-white rounded-sm text-xs font-bold uppercase tracking-widest transition-colors"
                    >
                      Cancel
                    </button>
                  </div>
                </form>
              )}
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </footer>
  );
}
