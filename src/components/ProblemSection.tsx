import React from 'react';
import { Card } from '@/components/ui/card';
import { AlertTriangle, Clock, MapPin, TrendingDown, Users2, Phone } from 'lucide-react';
import problemImage from '@/assets/farmer-challenges.jpg';

const problems = [
  {
    icon: MapPin,
    title: "Language Barriers", 
    description: "Most agricultural advisory systems don't support regional languages like Telugu, Hindi, Malayalam, and Tamil",
    color: "text-red-500"
  },
  {
    icon: Clock,
    title: "Delayed Advice",
    description: "Limited access to timely, personalized agricultural guidance when farmers need it most",
    color: "text-orange-500"
  },
  {
    icon: Users2,
    title: "Overloaded Extension Officers",
    description: "Agricultural officers are overwhelmed, unable to provide individual attention to millions of farmers",
    color: "text-yellow-500"
  },
  {
    icon: TrendingDown,
    title: "Crop Losses",
    description: "Significant losses due to delayed detection of diseases, pests, and unsuitable farming practices",
    color: "text-red-600"
  },
  {
    icon: Phone,
    title: "Poor Integration",
    description: "Lack of coordination between government schemes, weather updates, and retailer networks",
    color: "text-purple-500"
  },
  {
    icon: AlertTriangle,
    title: "Knowledge Gap",
    description: "Rural farmers struggle to access modern agricultural knowledge and best practices",
    color: "text-amber-500"
  }
];

const ProblemSection = () => {
  return (
    <section className="py-20 bg-gradient-field">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
            The Challenge We Face
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            Indian farmers across Telugu, Hindi, Malayalam, Tamil, and English-speaking regions face numerous obstacles 
            that prevent them from achieving their full potential. These challenges affect over 50 million farmers nationwide.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Problem Image */}
          <div className="relative animate-slide-in-left">
            <div className="relative overflow-hidden rounded-2xl shadow-deep">
              <img 
                src={problemImage} 
                alt="Farmer facing challenges in Kerala" 
                className="w-full h-[500px] object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-secondary/80 to-transparent"></div>
            </div>
            
            {/* Floating Stat */}
            <div className="absolute -top-6 -right-6 bg-card shadow-glow rounded-2xl p-6 animate-float">
              <div className="text-3xl font-bold text-destructive">60%</div>
              <div className="text-sm text-muted-foreground">Crop Loss Rate</div>
            </div>
          </div>

          {/* Problems Grid */}
          <div className="space-y-6 animate-slide-in-right">
            {problems.map((problem, index) => (
              <Card 
                key={index} 
                className="p-6 hover:shadow-glow transition-all duration-300 card-3d animate-scale-in border-l-4 border-l-primary/30"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="flex items-start gap-4">
                  <div className={`p-3 rounded-lg bg-muted/50 ${problem.color}`}>
                    <problem.icon className="w-6 h-6" />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-xl font-semibold text-foreground mb-2">
                      {problem.title}
                    </h3>
                    <p className="text-muted-foreground leading-relaxed">
                      {problem.description}
                    </p>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>

        {/* Impact Statistics */}
        <div className="mt-20 grid grid-cols-2 md:grid-cols-4 gap-8">
          <div className="text-center animate-bounce-in" style={{ animationDelay: '0.2s' }}>
            <div className="text-4xl font-bold text-destructive mb-2">50M+</div>
            <div className="text-muted-foreground">Affected Farmers</div>
          </div>
          <div className="text-center animate-bounce-in" style={{ animationDelay: '0.4s' }}>
            <div className="text-4xl font-bold text-warning mb-2">5</div>
            <div className="text-muted-foreground">Language Barriers</div>
          </div>
          <div className="text-center animate-bounce-in" style={{ animationDelay: '0.6s' }}>
            <div className="text-4xl font-bold text-destructive mb-2">24hrs</div>
            <div className="text-muted-foreground">Average Delay</div>
          </div>
          <div className="text-center animate-bounce-in" style={{ animationDelay: '0.8s' }}>
            <div className="text-4xl font-bold text-warning mb-2">80%</div>
            <div className="text-muted-foreground">Need Support</div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProblemSection;