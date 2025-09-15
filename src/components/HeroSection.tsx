import React from 'react';
import { Button } from '@/components/ui/button';
import { ArrowDown, Smartphone, Users, TrendingUp } from 'lucide-react';
import heroImage from '@/assets/kerala-fields-hero.jpg';

const HeroSection = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <img 
          src={heroImage} 
          alt="Lush Kerala agricultural fields" 
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-br from-primary/90 via-primary/70 to-primary-glow/80"></div>
      </div>

      {/* Floating Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 left-10 w-12 h-12 bg-accent/20 rounded-full animate-float"></div>
        <div className="absolute top-40 right-20 w-8 h-8 bg-primary-glow/30 rounded-full animate-float" style={{ animationDelay: '1s' }}></div>
        <div className="absolute bottom-40 left-1/4 w-16 h-16 bg-accent/10 rounded-full animate-float" style={{ animationDelay: '2s' }}></div>
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="animate-fade-in">
          {/* Title */}
          <h1 className="text-5xl md:text-7xl font-bold text-primary-foreground mb-6 leading-tight">
            Digital
            <span className="block gradient-text text-6xl md:text-8xl">
              Krishi Officer
            </span>
          </h1>
          
          {/* Subtitle */}
          <p className="text-xl md:text-2xl text-primary-foreground/90 mb-8 max-w-3xl mx-auto leading-relaxed">
            Empowering Indian farmers with AI-powered agricultural guidance in Telugu, English, Hindi, Malayalam, and Tamil
          </p>

          {/* Stats */}
          <div className="flex flex-wrap justify-center gap-8 mb-12 text-primary-foreground/80">
            <div className="flex items-center gap-2 animate-bounce-in" style={{ animationDelay: '0.2s' }}>
              <Users className="w-6 h-6 text-accent" />
              <span className="text-lg font-semibold">50M+ Farmers</span>
            </div>
            <div className="flex items-center gap-2 animate-bounce-in" style={{ animationDelay: '0.4s' }}>
              <Smartphone className="w-6 h-6 text-accent" />
              <span className="text-lg font-semibold">5 Languages</span>
            </div>
            <div className="flex items-center gap-2 animate-bounce-in" style={{ animationDelay: '0.6s' }}>
              <TrendingUp className="w-6 h-6 text-accent" />
              <span className="text-lg font-semibold">30% Better Yields</span>
            </div>
          </div>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-16">
            <Button 
              variant="hero" 
              size="xl"
              className="animate-scale-in"
              style={{ animationDelay: '0.8s' }}
            >
              Experience the Future
            </Button>
            <Button 
              variant="floating" 
              size="xl"
              className="animate-scale-in"
              style={{ animationDelay: '1s' }}
            >
              Learn More
            </Button>
          </div>

          {/* Scroll Indicator */}
          <div className="animate-bounce">
            <ArrowDown className="w-8 h-8 text-primary-foreground/60 mx-auto" />
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;