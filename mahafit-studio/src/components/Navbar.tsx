import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Menu, X, User, ArrowRight, Shield } from 'lucide-react';

interface NavbarProps {
  onJoinClick: (tier?: string) => void;
}

export default function Navbar({ onJoinClick }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Monitor page scroll to apply background blur effect on header
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { label: 'About', href: '#about' },
    { label: 'Excellence', href: '#excellence' },
    { label: 'Programs', href: '#programs' },
    { label: 'Nutrition', href: '#nutrition' },
    { label: 'Membership', href: '#membership' },
    { label: 'BMI Tracker', href: '#bmi' },
  ];

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setMobileMenuOpen(false);
    const targetElement = document.querySelector(href);
    if (targetElement) {
      targetElement.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <>
      <header
        className={`fixed top-0 inset-x-0 z-40 transition-all duration-300 ${
          scrolled
            ? 'bg-[#0A0A0A]/85 backdrop-blur-md border-b border-white/10 shadow-[0_4px_30px_rgba(0,212,255,0.05)] py-4'
            : 'bg-transparent py-5'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
          {/* Brand Logo */}
          <a
            href="#"
            onClick={(e) => {
              e.preventDefault();
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="flex items-center gap-2 group"
          >
            <div className="relative flex items-center justify-center w-9 h-9 rounded-sm bg-[#00D4FF]/10 border border-[#00D4FF]/30 group-hover:border-[#00D4FF] transition-all overflow-hidden">
              <span className="font-display text-lg font-extrabold text-white tracking-tighter">
                MA
              </span>
              <div className="absolute inset-0 bg-[#00D4FF]/10 translate-y-full group-hover:translate-y-0 transition-transform duration-300" />
            </div>
            <div className="flex flex-col">
              <span className="font-display text-lg font-extrabold text-white tracking-widest leading-none">
                MAHAFIT
              </span>
              <span className="text-[9px] uppercase tracking-[0.25em] text-[#00D4FF] font-semibold">
                STUDIO
              </span>
            </div>
          </a>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                onClick={(e) => handleLinkClick(e, link.href)}
                className="text-xs uppercase tracking-widest font-semibold text-[#bbc9cf] hover:text-[#00D4FF] transition-colors relative py-1 group"
              >
                {link.label}
                <span className="absolute bottom-0 left-0 w-0 h-[2px] bg-[#00D4FF] transition-all group-hover:w-full" />
              </a>
            ))}
          </nav>

          {/* Desktop Actions */}
          <div className="hidden md:flex items-center gap-4">
            <button
              onClick={() => onJoinClick()}
              className="text-xs font-bold uppercase tracking-wider text-white border border-white/20 hover:border-[#00D4FF]/80 px-4 py-2 rounded-sm transition-colors cursor-pointer"
            >
              Day Pass
            </button>
            <button
              onClick={() => onJoinClick()}
              className="primary-btn text-xs font-bold uppercase tracking-wider px-5 py-2 rounded-sm cursor-pointer"
            >
              Join Club
            </button>
            <button
              onClick={() => onJoinClick()}
              className="text-white/70 hover:text-[#00D4FF] transition-colors p-1"
              aria-label="User account details"
            >
              <User className="w-5 h-5" />
            </button>
          </div>

          {/* Mobile Navigation Trigger */}
          <div className="flex md:hidden items-center gap-3">
            <button
              onClick={() => onJoinClick()}
              className="text-[10px] font-bold uppercase tracking-widest text-[#0a0a0a] bg-[#00D4FF] px-3 py-1.5 rounded-sm"
            >
              Join
            </button>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="text-[#00D4FF] hover:bg-white/5 p-1 rounded"
              aria-label="Toggle navigation drawer"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Drawer Overlay */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <div className="fixed inset-0 z-30 md:hidden">
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMobileMenuOpen(false)}
              className="fixed inset-0 bg-black/90 backdrop-blur-lg"
            />

            {/* Menu container */}
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className="fixed right-0 top-0 bottom-0 w-4/5 max-w-sm bg-[#121212] border-l border-white/10 p-6 flex flex-col justify-between pt-24"
            >
              <div className="space-y-8">
                <div className="space-y-1">
                  <span className="text-[10px] uppercase font-bold text-[#00D4FF] tracking-widest">
                    MahaFit Platform
                  </span>
                  <h4 className="text-xl font-bold font-display text-white tracking-tight">
                    PRECISION ATHLETICS
                  </h4>
                </div>

                <nav className="flex flex-col gap-6">
                  {navLinks.map((link) => (
                    <a
                      key={link.label}
                      href={link.href}
                      onClick={(e) => handleLinkClick(e, link.href)}
                      className="text-lg font-bold font-display text-white hover:text-[#00D4FF] flex items-center justify-between border-b border-white/5 pb-2 group"
                    >
                      <span>{link.label}</span>
                      <ArrowRight className="w-4 h-4 text-white/30 group-hover:text-[#00D4FF] group-hover:translate-x-1 transition-all" />
                    </a>
                  ))}
                </nav>
              </div>

              <div className="space-y-4">
                <button
                  onClick={() => {
                    setMobileMenuOpen(false);
                    onJoinClick();
                  }}
                  className="w-full primary-btn h-12 font-bold uppercase rounded-sm text-xs tracking-wider"
                >
                  Activate Free Day Pass
                </button>
                <div className="flex justify-center items-center gap-2 text-[10px] text-white/40 font-semibold tracking-wider uppercase">
                  <Shield className="w-3.5 h-3.5 text-[#00D4FF]" />
                  <span>24/7 RFID Secure Control</span>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}
