import { useState, useCallback } from 'react';
import { MotionConfig } from 'motion/react';
import { Navbar } from './components/Navbar';
import { HeroUltraSlider } from './components/HeroUltraSlider';
import { TrustStrip } from './components/TrustStrip';
import { ServicesBento } from './components/ServicesBento';
import { BeforeAfterSlider } from './components/BeforeAfterSlider';
import { ProGallerySection } from './components/ProGallerySection';
import { AboutHoursSection } from './components/AboutHoursSection';
import { ContactAndRatingSection } from './components/ContactAndRatingSection';
import { FooterSection } from './components/FooterSection';

export default function App() {
  const [selectedService, setSelectedService] = useState('');

  const scrollToContact = useCallback((serviceTitle?: string) => {
    if (serviceTitle) {
      setSelectedService(serviceTitle);
    }
    const el = document.getElementById('contact');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen flex flex-col bg-[#F7F8F6] text-[#141D18]">
        <Navbar onRequestQuote={() => scrollToContact()} />

        <main className="flex-1">
          <HeroUltraSlider onRequestQuote={() => scrollToContact()} />
          <TrustStrip />
          <ServicesBento onSelectService={(title) => scrollToContact(title)} />
          <BeforeAfterSlider />
          <ProGallerySection onEnquireProject={(project) => scrollToContact(project)} />
          <AboutHoursSection onRequestQuote={() => scrollToContact()} />
          <ContactAndRatingSection preselectedService={selectedService} />
        </main>

        <FooterSection />
      </div>
    </MotionConfig>
  );
}
