import React from 'react';
import HeroSection from '@/components/HeroSection';
import ProblemSection from '@/components/ProblemSection';
import SolutionSection from '@/components/SolutionSection';
import CallToActionSection from '@/components/CallToActionSection';
import FloatingNav from '@/components/FloatingNav';

const Index = () => {
  return (
    <div className="min-h-screen">
      <FloatingNav />
      
      <div id="hero">
        <HeroSection />
      </div>
      
      <div id="problem">
        <ProblemSection />
      </div>
      
      <div id="solution">
        <SolutionSection />
      </div>
      
      <div id="cta">
        <CallToActionSection />
      </div>
      
      {/* Footer */}
      <footer className="bg-secondary text-secondary-foreground py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h3 className="text-2xl font-bold gradient-text mb-4">Digital Krishi Officer</h3>
          <p className="text-secondary-foreground/80 mb-6">
            Empowering Indian farmers with multilingual AI-powered agricultural guidance
          </p>
          <div className="flex justify-center gap-8 text-sm">
            <span>© 2024 Team 404! Fixed</span>
            <span>Smart India Hackathon 2025</span>
            <span>Made with ❤️ for India's farmers</span>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Index;
