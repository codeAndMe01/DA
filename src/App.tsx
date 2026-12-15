import { useState } from 'react';
import { MotionConfig } from 'motion/react';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { ServicesSection } from './components/ServicesSection';
import { SectorsAndProjects } from './components/SectorsAndProjects';
import { InfrastructureSection } from './components/InfrastructureSection';
import { AboutAndClients } from './components/AboutAndClients';
import { EnquirySection } from './components/EnquirySection';
import { Footer } from './components/Footer';
import { FloatingQuickActions, ScrollProgressBar } from './components/MotionPrimitives';

export default function App() {
  const [preselectedServiceId, setPreselectedServiceId] = useState<string | null>(null);
  const [preselectedReferenceNote, setPreselectedReferenceNote] = useState<string | null>(null);

  const scrollToEnquiry = () => {
    const el = document.getElementById('contact');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleSelectServiceForQuote = (serviceId: string) => {
    setPreselectedServiceId(serviceId);
    scrollToEnquiry();
  };

  const handleRequestSimilarProject = (serviceId: string, projectTitle: string) => {
    setPreselectedServiceId(serviceId);
    setPreselectedReferenceNote(projectTitle);
    scrollToEnquiry();
  };

  return (
    <MotionConfig reducedMotion="user">
    <div className="min-h-screen bg-white text-[#0A0E14]">
      <ScrollProgressBar />
      <Navbar onOpenQuote={scrollToEnquiry} />

      <main>
        <HeroSection onStartProject={scrollToEnquiry} />
        <ServicesSection onSelectServiceForQuote={handleSelectServiceForQuote} />
        <SectorsAndProjects onRequestSimilarProject={handleRequestSimilarProject} />
        <InfrastructureSection />
        <AboutAndClients />
        <EnquirySection
          preselectedServiceId={preselectedServiceId}
          preselectedReferenceNote={preselectedReferenceNote}
        />
      </main>

      <Footer />
      <FloatingQuickActions onOpenQuote={scrollToEnquiry} />
    </div>
    </MotionConfig>
  );
}
