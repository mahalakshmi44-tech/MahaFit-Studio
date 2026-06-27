import React, { useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import BentoGrid from './components/BentoGrid';
import Programs from './components/Programs';
import Nutrition from './components/Nutrition';
import Pricing from './components/Pricing';
import BMICalculator from './components/BMICalculator';
import Footer from './components/Footer';
import LeadModal from './components/LeadModal';

export default function App() {
  const [modalOpen, setModalOpen] = useState(false);
  const [selectedTier, setSelectedTier] = useState<string | undefined>(undefined);
  const [selectedProgram, setSelectedProgram] = useState<string | undefined>(undefined);

  const handleOpenJoinModal = (tierName?: string, programName?: string) => {
    setSelectedTier(tierName);
    setSelectedProgram(programName);
    setModalOpen(true);
  };

  const handleScrollToMembership = () => {
    const membershipSection = document.getElementById('membership');
    if (membershipSection) {
      membershipSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div className="relative min-h-screen bg-[#0A0A0A] overflow-x-hidden">
      {/* Dynamic ambient backlights */}
      <div className="absolute top-0 inset-x-0 h-screen bg-gradient-to-b from-[#00D4FF]/5 to-transparent pointer-events-none" />

      {/* Navigation Header */}
      <Navbar onJoinClick={() => handleOpenJoinModal()} />

      {/* Hero Intro Banner */}
      <Hero
        onJoinClick={() => handleOpenJoinModal()}
        onViewMembershipClick={handleScrollToMembership}
      />

      {/* About Manifesto */}
      <About />

      {/* Bento Grid Features */}
      <BentoGrid />

      {/* Elite Programs Grid with explores */}
      <Programs onJoinClick={(prog) => handleOpenJoinModal(undefined, prog)} />

      {/* Personalized Nutrition Plans and Healthy Tips */}
      <Nutrition />

      {/* Membership Tiers */}
      <Pricing onJoinClick={(tier) => handleOpenJoinModal(tier)} />

      {/* Biometric BMI Tracker */}
      <BMICalculator />

      {/* Footer Block */}
      <Footer />

      {/* Global Lead Intake Modal */}
      <LeadModal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        selectedTier={selectedTier}
        selectedProgram={selectedProgram}
      />
    </div>
  );
}
