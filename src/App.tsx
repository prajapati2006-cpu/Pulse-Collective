import React, { useState } from 'react';
import { LoadingScreen } from './components/LoadingScreen';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { ClassesSection } from './components/ClassesSection';
import { ScheduleSection } from './components/ScheduleSection';
import { InstructorsSection } from './components/InstructorsSection';
import { CommunitySection } from './components/CommunitySection';
import { MembershipSection } from './components/MembershipSection';
import { FAQSection } from './components/FAQSection';
import { TrialBookingSection } from './components/TrialBookingSection';
import { Footer } from './components/Footer';
import { ClassSlot, MembershipPlan } from './data/studioData';

export const App: React.FC = () => {
  const [isLoading, setIsLoading] = useState(true);
  const [selectedSlot, setSelectedSlot] = useState<ClassSlot | null>(null);
  const [selectedPlan, setSelectedPlan] = useState<MembershipPlan | null>(null);
  const [selectedClassType, setSelectedClassType] = useState<string | null>(null);

  const scrollToContact = () => {
    const contactElem = document.getElementById('contact');
    if (contactElem) {
      contactElem.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleSelectSlot = (slot: ClassSlot) => {
    setSelectedSlot(slot);
    setSelectedPlan(null);
    scrollToContact();
  };

  const handleSelectPlan = (plan: MembershipPlan) => {
    setSelectedPlan(plan);
    setSelectedSlot(null);
    scrollToContact();
  };

  const handleSelectClassType = (classTypeId: string) => {
    setSelectedClassType(classTypeId);
    scrollToContact();
  };

  const handleOpenGeneralBooking = (classType?: string) => {
    if (classType) {
      setSelectedClassType(classType);
    }
    scrollToContact();
  };

  return (
    <div className="min-h-screen bg-ink text-white selection:bg-lime selection:text-ink font-sans relative">
      
      {/* 1.3s Initial Pulse Loading Screen */}
      {isLoading && <LoadingScreen onComplete={() => setIsLoading(false)} />}

      {/* Main App Layout */}
      {!isLoading && (
        <>
          <Navbar onOpenBookingModal={handleOpenGeneralBooking} />

          <main>
            {/* Hero Section with Self-Animating Mosaic & Instant Finder Widget */}
            <Hero onSelectSlot={handleSelectSlot} />

            {/* Classes Card Grid with Wiggle Hover & Mini Cross-Fade */}
            <ClassesSection onSelectClassType={handleSelectClassType} />

            {/* Interactive Weekly Schedule Calendar Grid */}
            <ScheduleSection onReserveSlot={handleSelectSlot} />

            {/* Instructors Roster with Rotating Gradient Rings */}
            <InstructorsSection />

            {/* Instagram-Style Mixed Masonry Community Wall */}
            <CommunitySection />

            {/* Membership Tiers with Monthly/Annual Price Toggle */}
            <MembershipSection onSelectPlan={handleSelectPlan} />

            {/* First-Timer Anxiety Reduction FAQ Accordion */}
            <FAQSection />

            {/* Formspree Trial Booking Form with Confetti Burst */}
            <TrialBookingSection
              preselectedSlot={selectedSlot}
              preselectedPlan={selectedPlan}
              preselectedClassType={selectedClassType}
            />
          </main>

          {/* Deep Ink 3-Column Footer with Vayra Media Credit in Lime */}
          <Footer />
        </>
      )}
    </div>
  );
};

export default App;
