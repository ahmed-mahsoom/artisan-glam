import { useEffect, useState } from 'react';
import { MotionConfig, useReducedMotion } from 'framer-motion';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { AboutSection } from './components/AboutSection';
import { AtHomeExperienceSection } from './components/AtHomeExperienceSection';
import { ServicesSection } from './components/ServicesSection';
import { GallerySection } from './components/GallerySection';
import { BrandStatementSection } from './components/BrandStatementSection';
import { TestimonialsSection } from './components/TestimonialsSection';
import { ServiceAreasSection } from './components/ServiceAreasSection';
import { BookingSection } from './components/BookingSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { AdminPage } from './components/AdminPage';

export function App() {
  const [selectedService, setSelectedService] = useState<string>('Bridal Henna');
  const [isAdminRoute, setIsAdminRoute] = useState<boolean>(
    () => typeof window !== 'undefined' && window.location.hash === '#admin'
  );
  const prefersReduced = useReducedMotion();

  useEffect(() => {
    const syncRoute = () => setIsAdminRoute(window.location.hash === '#admin');
    window.addEventListener('hashchange', syncRoute);
    return () => window.removeEventListener('hashchange', syncRoute);
  }, []);

  if (isAdminRoute) {
    return (
      <AdminPage
        onBackToSite={() => {
          window.location.hash = '';
          setIsAdminRoute(false);
        }}
      />
    );
  }

  const scrollToSection = (selector: string) => {
    const el = document.querySelector(selector);
    if (el) {
      el.scrollIntoView({ behavior: prefersReduced ? 'auto' : 'smooth' });
    }
  };

  const handleBookWithService = (serviceName?: string) => {
    if (serviceName) {
      setSelectedService(serviceName);
    }
    scrollToSection('#booking');
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#FAF6F0] text-[#382A26]">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:bg-[#382A26] focus:px-4 focus:py-2 focus:text-xs focus:uppercase focus:tracking-widest focus:text-[#FAF6F0]"
        >
          Skip to main content
        </a>

        <Navbar onBookClick={() => handleBookWithService()} />

        <main id="main-content" tabIndex={-1} className="focus:outline-none">
          <HeroSection
            onExploreServices={() => scrollToSection('#services')}
            onBookAppointment={() => handleBookWithService()}
          />
          <AboutSection />
          <AtHomeExperienceSection onBookClick={() => handleBookWithService()} />
          <ServicesSection onSelectService={handleBookWithService} />
          <GallerySection onRequestLook={handleBookWithService} />
          <BrandStatementSection />
          <TestimonialsSection />
          <ServiceAreasSection />
          <BookingSection preselectedService={selectedService} />
          <ContactSection onBookClick={() => handleBookWithService()} />
        </main>

        <Footer />
      </div>
    </MotionConfig>
  );
}

export default App;
