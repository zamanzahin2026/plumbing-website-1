import { useState } from 'react';
import { MotionConfig } from 'framer-motion';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { AboutSection } from './components/AboutSection';
import { ServicesSection } from './components/ServicesSection';
import { WhyChooseSection } from './components/WhyChooseSection';
import { TransformationsSection } from './components/TransformationsSection';
import { TestimonialsSection } from './components/TestimonialsSection';
import { PricingSection } from './components/PricingSection';
import { FaqSection } from './components/FaqSection';
import { ContactSection } from './components/ContactSection';
import { FooterSection } from './components/FooterSection';
import { VideoModal } from './components/VideoModal';

export function App() {
  const [storyOpen, setStoryOpen] = useState(false);

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-page text-navy">
        <a
          href="#main-content"
          className="visually-hidden focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[100] focus:rounded-lg focus:bg-navy focus:px-4 focus:py-2 focus:text-white"
        >
          Skip to main content
        </a>

        <Navbar />

        <main id="main-content">
          <HeroSection onOpenStory={() => setStoryOpen(true)} />
          <AboutSection />
          <ServicesSection />
          <WhyChooseSection />
          <TransformationsSection />
          <TestimonialsSection />
          <PricingSection />
          <FaqSection />
          <ContactSection />
        </main>

        <FooterSection />

        <VideoModal open={storyOpen} onClose={() => setStoryOpen(false)} />
      </div>
    </MotionConfig>
  );
}

export default App;
