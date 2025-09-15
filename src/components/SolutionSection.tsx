import React from 'react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { 
  Smartphone, 
  Camera, 
  MessageCircle, 
  TrendingUp, 
  Users, 
  MapPin,
  Clock,
  Shield,
  Zap
} from 'lucide-react';
import solutionImage from '@/assets/digital-solution.jpg';
import featuresImage from '@/assets/app-features-3d.jpg';

const features = [
  {
    icon: MessageCircle,
    title: "Multilingual Support",
    description: "Native language processing in Telugu, English, Hindi, Malayalam, and Tamil for voice, text, and image inputs",
    color: "text-primary"
  },
  {
    icon: Camera,
    title: "AR Field Analysis",
    description: "Real-time crop health, soil type, and pest detection using augmented reality",
    color: "text-primary-glow"
  },
  {
    icon: TrendingUp,
    title: "Smart Recommendations",
    description: "Context-aware advice based on location, crop type, season, and farmer history",
    color: "text-accent"
  },
  {
    icon: Users,
    title: "Community Network",
    description: "Peer-to-peer learning platform connecting farmers across Kerala",
    color: "text-success"
  },
  {
    icon: Shield,
    title: "Trust Scoring",
    description: "Transparent confidence percentages for all agricultural advice",
    color: "text-secondary"
  },
  {
    icon: Zap,
    title: "24/7 Availability",
    description: "Instant access to agricultural guidance whenever you need it",
    color: "text-warning"
  }
];

const SolutionSection = () => {
  return (
    <section className="py-20 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold gradient-text mb-6">
            Our Revolutionary Solution
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            Meet the Digital Krishi Officer - an AI-powered agricultural advisory system designed for India's 
            diverse farming community, speaking their languages and understanding their unique regional needs.
          </p>
        </div>

        {/* Main Solution Showcase */}
        <div className="grid lg:grid-cols-2 gap-16 items-center mb-20">
          {/* Solution Description */}
          <div className="animate-slide-in-left">
            <h3 className="text-3xl font-bold text-foreground mb-6">
              Bridging Technology and Tradition
            </h3>
            <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
              Our Digital Krishi Officer combines cutting-edge AI technology with deep understanding 
              of India's diverse agricultural traditions. It provides personalized, timely advice in Telugu, 
              English, Hindi, Malayalam, and Tamil, making modern farming techniques accessible to every farmer.
            </p>
            
            <div className="space-y-4 mb-8">
              <div className="flex items-center gap-3">
                <div className="w-2 h-2 bg-primary rounded-full"></div>
                <span className="text-foreground">5-language voice and text processing</span>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-2 h-2 bg-primary-glow rounded-full"></div>
                <span className="text-foreground">AR-powered field diagnostics</span>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-2 h-2 bg-accent rounded-full"></div>
                <span className="text-foreground">Government scheme integration</span>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-2 h-2 bg-success rounded-full"></div>
                <span className="text-foreground">Cross-regional knowledge sharing</span>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-4">
              <Button variant="hero" size="lg">
                Try Demo
              </Button>
              <Button variant="community" size="lg">
                Join Community
              </Button>
            </div>
          </div>

          {/* Solution Image */}
          <div className="relative animate-slide-in-right">
            <div className="relative overflow-hidden rounded-2xl shadow-glow">
              <img 
                src={solutionImage} 
                alt="Farmer using Digital Krishi Officer app" 
                className="w-full h-[500px] object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-primary/20 to-transparent"></div>
            </div>
            
            {/* Floating Success Metric */}
            <div className="absolute -bottom-6 -left-6 bg-card shadow-glow rounded-2xl p-6 animate-float">
              <div className="text-3xl font-bold text-success">30%</div>
              <div className="text-sm text-muted-foreground">Yield Increase</div>
            </div>
          </div>
        </div>

        {/* Features Grid */}
        <div className="mb-20">
          <h3 className="text-3xl font-bold text-center text-foreground mb-12">
            Powerful Features for Modern Farming
          </h3>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <Card 
                key={index}
                className="p-6 hover:shadow-glow transition-all duration-300 card-3d animate-scale-in group"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="flex flex-col items-center text-center">
                  <div className={`p-4 rounded-full bg-muted/50 mb-4 group-hover:scale-110 transition-transform duration-300 ${feature.color}`}>
                    <feature.icon className="w-8 h-8" />
                  </div>
                  <h4 className="text-xl font-semibold text-foreground mb-3">
                    {feature.title}
                  </h4>
                  <p className="text-muted-foreground leading-relaxed">
                    {feature.description}
                  </p>
                </div>
              </Card>
            ))}
          </div>
        </div>

        {/* App Showcase */}
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* App Features Image */}
          <div className="relative animate-slide-in-left">
            <div className="relative overflow-hidden rounded-2xl shadow-deep">
              <img 
                src={featuresImage} 
                alt="Digital Krishi Officer app features" 
                className="w-full h-[400px] object-cover"
              />
            </div>
          </div>

          {/* App Benefits */}
          <div className="animate-slide-in-right">
            <h3 className="text-3xl font-bold text-foreground mb-6">
              Designed for Kerala's Farmers
            </h3>
            <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
              Every feature is carefully crafted to address the unique challenges faced by 
              farmers across different linguistic regions, ensuring technology serves diverse traditions.
            </p>
            
            <div className="grid grid-cols-2 gap-6 mb-8">
              <div className="text-center p-4 bg-card rounded-lg shadow-soft">
                <Clock className="w-8 h-8 text-primary mx-auto mb-2" />
                <div className="text-2xl font-bold text-foreground">24/7</div>
                <div className="text-sm text-muted-foreground">Available</div>
              </div>
              <div className="text-center p-4 bg-card rounded-lg shadow-soft">
                <MapPin className="w-8 h-8 text-accent mx-auto mb-2" />
                <div className="text-2xl font-bold text-foreground">5</div>
                <div className="text-sm text-muted-foreground">Languages</div>
              </div>
            </div>

            <Button variant="harvest" size="lg" className="w-full">
              Get Started Today
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default SolutionSection;