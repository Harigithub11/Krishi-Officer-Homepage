import React from 'react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { ArrowRight, Download, Users, Star, MessageCircle } from 'lucide-react';

const CallToActionSection = () => {
  return (
    <section className="py-20 bg-gradient-hero relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-10 left-10 w-20 h-20 bg-primary-glow/20 rounded-full animate-float"></div>
        <div className="absolute bottom-20 right-20 w-16 h-16 bg-accent/20 rounded-full animate-float" style={{ animationDelay: '1s' }}></div>
        <div className="absolute top-1/2 left-1/4 w-12 h-12 bg-primary-foreground/10 rounded-full animate-float" style={{ animationDelay: '2s' }}></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Main CTA */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-6xl font-bold text-primary-foreground mb-6">
            Ready to Transform 
            <span className="block text-accent">Your Farming?</span>
          </h2>
          <p className="text-xl text-primary-foreground/90 max-w-3xl mx-auto mb-12 leading-relaxed">
            Join millions of Indian farmers who are already experiencing the power of 
            AI-driven agricultural guidance in Telugu, English, Hindi, Malayalam, and Tamil.
          </p>

          <div className="flex flex-col sm:flex-row gap-6 justify-center mb-16">
            <Button 
              variant="floating" 
              size="xl"
              className="animate-scale-in group"
              style={{ animationDelay: '0.2s' }}
            >
              <Download className="w-5 h-5 mr-2 group-hover:animate-bounce" />
              Download App
              <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
            </Button>
            <Button 
              variant="hero" 
              size="xl"
              className="animate-scale-in"
              style={{ animationDelay: '0.4s' }}
            >
              <MessageCircle className="w-5 h-5 mr-2" />
              Start Chatting in Your Language
            </Button>
          </div>
        </div>

        {/* Success Stories Preview */}
        <div className="grid md:grid-cols-3 gap-8 mb-16">
          <Card className="p-6 bg-card/80 backdrop-blur-sm shadow-glow animate-slide-in-left border-accent/20">
            <div className="flex items-center mb-4">
              <div className="flex text-accent">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-current" />
                ))}
              </div>
              <span className="ml-2 text-sm text-muted-foreground">5.0</span>
            </div>
            <p className="text-card-foreground/80 italic mb-4">
              "ఈ యాప్ నా వ్యవసాయంలో విప్లవం తెచ్చింది. ఇప్పుడు నాకు ఎప్పుడైనా తెలుగులో సలహాలు లభిస్తున్నాయి."
            </p>
            <div className="flex items-center">
              <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center text-primary-foreground text-sm font-bold">
                V
              </div>
              <div className="ml-3">
                <div className="text-sm font-semibold text-card-foreground">వెంకటేష్ రావు</div>
                <div className="text-xs text-muted-foreground">Rice Farmer, Andhra Pradesh</div>
              </div>
            </div>
          </Card>

          <Card className="p-6 bg-card/80 backdrop-blur-sm shadow-glow animate-scale-in border-accent/20" style={{ animationDelay: '0.2s' }}>
            <div className="flex items-center mb-4">
              <div className="flex text-accent">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-current" />
                ))}
              </div>
              <span className="ml-2 text-sm text-muted-foreground">5.0</span>
            </div>
            <p className="text-card-foreground/80 italic mb-4">
              "इस ऐप ने मेरी खेती में क्रांति ला दी है। अब मुझे हिंदी में तुरंत सलाह मिल जाती है और फसल की पैदावार भी बढ़ गई है।"
            </p>
            <div className="flex items-center">
              <div className="w-8 h-8 bg-primary-glow rounded-full flex items-center justify-center text-primary-foreground text-sm font-bold">
                R
              </div>
              <div className="ml-3">
                <div className="text-sm font-semibold text-card-foreground">राजेश शर्मा</div>
                <div className="text-xs text-muted-foreground">Wheat Farmer, Uttar Pradesh</div>
              </div>
            </div>
          </Card>

          <Card className="p-6 bg-card/80 backdrop-blur-sm shadow-glow animate-slide-in-right border-accent/20" style={{ animationDelay: '0.4s' }}>
            <div className="flex items-center mb-4">
              <div className="flex text-accent">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-current" />
                ))}
              </div>
              <span className="ml-2 text-sm text-muted-foreground">5.0</span>
            </div>
            <p className="text-card-foreground/80 italic mb-4">
              "இந்த செயலி எங்கள் விவசாய சமுதாயத்திற்கு மிகவும் பயனுள்ளதாக உள்ளது. தமிழில் உடனடி ஆலோசனை கிடைக்கிறது."
            </p>
            <div className="flex items-center">
              <div className="w-8 h-8 bg-accent rounded-full flex items-center justify-center text-accent-foreground text-sm font-bold">
                M
              </div>
              <div className="ml-3">
                <div className="text-sm font-semibold text-card-foreground">முருகன் குமார்</div>
                <div className="text-xs text-muted-foreground">Cotton Farmer, Tamil Nadu</div>
              </div>
            </div>
          </Card>
        </div>

        {/* Final Statistics */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          <div className="animate-bounce-in" style={{ animationDelay: '0.2s' }}>
            <div className="flex items-center justify-center mb-2">
              <Users className="w-8 h-8 text-accent mr-2" />
              <span className="text-4xl font-bold text-primary-foreground">2M+</span>
            </div>
            <div className="text-primary-foreground/80">Active Farmers</div>
          </div>
          <div className="animate-bounce-in" style={{ animationDelay: '0.4s' }}>
            <div className="flex items-center justify-center mb-2">
              <Star className="w-8 h-8 text-accent mr-2" />
              <span className="text-4xl font-bold text-primary-foreground">4.9</span>
            </div>
            <div className="text-primary-foreground/80">App Rating</div>
          </div>
          <div className="animate-bounce-in" style={{ animationDelay: '0.6s' }}>
            <div className="flex items-center justify-center mb-2">
              <ArrowRight className="w-8 h-8 text-accent mr-2" />
              <span className="text-4xl font-bold text-primary-foreground">30%</span>
            </div>
            <div className="text-primary-foreground/80">Yield Increase</div>
          </div>
          <div className="animate-bounce-in" style={{ animationDelay: '0.8s' }}>
            <div className="flex items-center justify-center mb-2">
              <MessageCircle className="w-8 h-8 text-accent mr-2" />
              <span className="text-4xl font-bold text-primary-foreground">5</span>
            </div>
            <div className="text-primary-foreground/80">Languages</div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CallToActionSection;