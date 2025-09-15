import React, { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Home, HelpCircle, CheckCircle, Phone, Menu, X } from 'lucide-react';

const FloatingNav = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 100);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    element?.scrollIntoView({ behavior: 'smooth' });
    setIsMobileMenuOpen(false);
  };

  return (
    <>
      {/* Desktop Navigation */}
      <nav className={`fixed top-6 left-1/2 transform -translate-x-1/2 z-50 transition-all duration-300 hidden md:block ${
        isScrolled ? 'scale-95' : 'scale-100'
      }`}>
        <div className="bg-card/80 backdrop-blur-md border border-border/50 rounded-full px-6 py-3 shadow-glow">
          <div className="flex items-center gap-6">
            <button
              onClick={() => scrollToSection('hero')}
              className="flex items-center gap-2 text-card-foreground hover:text-primary transition-colors"
            >
              <Home className="w-4 h-4" />
              <span className="text-sm font-medium">Home</span>
            </button>
            <button
              onClick={() => scrollToSection('problem')}
              className="flex items-center gap-2 text-card-foreground hover:text-primary transition-colors"
            >
              <HelpCircle className="w-4 h-4" />
              <span className="text-sm font-medium">Problem</span>
            </button>
            <button
              onClick={() => scrollToSection('solution')}
              className="flex items-center gap-2 text-card-foreground hover:text-primary transition-colors"
            >
              <CheckCircle className="w-4 h-4" />
              <span className="text-sm font-medium">Solution</span>
            </button>
            <Button variant="hero" size="sm">
              <Phone className="w-4 h-4 mr-2" />
              Contact
            </Button>
          </div>
        </div>
      </nav>

      {/* Mobile Navigation */}
      <div className="fixed top-6 right-6 z-50 md:hidden">
        <Button
          variant="floating"
          size="icon"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          className="animate-pulse-glow"
        >
          {isMobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </Button>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="fixed inset-0 z-40 md:hidden">
          <div className="absolute inset-0 bg-background/80 backdrop-blur-sm" onClick={() => setIsMobileMenuOpen(false)} />
          <div className="absolute top-20 right-6 bg-card border border-border rounded-2xl p-6 shadow-glow min-w-[200px]">
            <div className="space-y-4">
              <button
                onClick={() => scrollToSection('hero')}
                className="flex items-center gap-3 w-full text-left text-card-foreground hover:text-primary transition-colors p-2 rounded-lg hover:bg-muted/50"
              >
                <Home className="w-5 h-5" />
                <span>Home</span>
              </button>
              <button
                onClick={() => scrollToSection('problem')}
                className="flex items-center gap-3 w-full text-left text-card-foreground hover:text-primary transition-colors p-2 rounded-lg hover:bg-muted/50"
              >
                <HelpCircle className="w-5 h-5" />
                <span>Problem</span>
              </button>
              <button
                onClick={() => scrollToSection('solution')}
                className="flex items-center gap-3 w-full text-left text-card-foreground hover:text-primary transition-colors p-2 rounded-lg hover:bg-muted/50"
              >
                <CheckCircle className="w-5 h-5" />
                <span>Solution</span>
              </button>
              <div className="pt-2 border-t border-border">
                <Button variant="hero" size="sm" className="w-full">
                  <Phone className="w-4 h-4 mr-2" />
                  Contact
                </Button>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default FloatingNav;