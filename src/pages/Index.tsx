import { Navigation } from "@/components/ui/navigation";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { 
  BookOpen, 
  Users, 
  TrendingUp, 
  Zap, 
  Brain, 
  Target,
  PlayCircle,
  CheckCircle,
  Star,
  ArrowRight
} from "lucide-react";
import { useNavigate } from "react-router-dom";
import heroImage from "@/assets/hero-education.jpg";
import edumentorLogo from "@/assets/edumentor-logo.png";

const Index = () => {
  const navigate = useNavigate();

  const features = [
    {
      icon: Brain,
      title: "AI-Powered Learning",
      description: "Personalized learning paths adapted to your unique style and pace"
    },
    {
      icon: Target,
      title: "Smart Recommendations",
      description: "Get curated content and resources based on your progress and goals"
    },
    {
      icon: TrendingUp,
      title: "Progress Tracking",
      description: "Monitor your learning journey with detailed analytics and insights"
    },
    {
      icon: Users,
      title: "Teacher Dashboard",
      description: "Educators can track student progress and provide personalized feedback"
    }
  ];

  const handleStartLearning = () => {
    navigate("/auth");
  };

  const handleViewDemo = () => {
    navigate("/dashboard");
  };

  const handleFeatureClick = (featureTitle: string) => {
    if (featureTitle === "AI-Powered Learning") {
      navigate("/dashboard");
    } else if (featureTitle === "Smart Recommendations") {
      navigate("/dashboard");
    } else if (featureTitle === "Progress Tracking") {
      navigate("/dashboard");
    } else if (featureTitle === "Teacher Dashboard") {
      navigate("/profile");
    }
  };

  const handleStepClick = (stepNumber: number) => {
    if (stepNumber === 1) {
      navigate("/auth");
    } else if (stepNumber === 2) {
      navigate("/profile");
    } else if (stepNumber === 3) {
      navigate("/dashboard");
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      
      {/* Hero Section */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-hero opacity-90" />
        <div 
          className="absolute inset-0 bg-cover bg-center opacity-20"
          style={{ backgroundImage: `url(${heroImage})` }}
        />
        <div className="relative container mx-auto px-4 py-20 text-center">
          <div className="max-w-4xl mx-auto">
            <div className="flex items-center justify-center mb-8">
              <img 
                src={edumentorLogo} 
                alt="Edumentor" 
                className="h-16 w-16 mr-4 animate-float"
              />
              <h1 className="text-6xl font-bold text-white">
                Edumentor
              </h1>
            </div>
            
            <h2 className="text-2xl md:text-3xl font-bold text-white/90 mb-6">
              Personalized Learning Through AI
            </h2>
            
            <p className="text-xl text-white/80 mb-8 max-w-2xl mx-auto">
              Transform your education with our adaptive learning platform that understands 
              your unique learning style and creates personalized study plans just for you.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <Button 
                size="lg" 
                className="bg-white text-primary hover:bg-white/90 text-lg px-8 py-6 animate-glow"
                onClick={handleStartLearning}
              >
                <PlayCircle className="mr-2 h-5 w-5" />
                Start Learning Now
              </Button>
              <Button 
                size="lg" 
                variant="outline" 
                className="border-white text-white hover:bg-white/10 text-lg px-8 py-6"
                onClick={handleViewDemo}
              >
                View Demo
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </div>
          </div>
        </div>
      </section>


      {/* Features Section */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Why Choose Edumentor?
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Our platform combines cutting-edge AI technology with proven educational methodologies 
              to deliver a truly personalized learning experience.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => {
              const Icon = feature.icon;
              return (
                <Card 
                  key={index} 
                  className="group hover:shadow-lg transition-all duration-300 animate-slide-up cursor-pointer"
                  onClick={() => handleFeatureClick(feature.title)}
                >
                  <CardHeader className="text-center">
                    <div className="mx-auto mb-4 p-3 rounded-full bg-gradient-hero w-fit">
                      <Icon className="h-8 w-8 text-white" />
                    </div>
                    <CardTitle className="text-xl">{feature.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <CardDescription className="text-center">
                      {feature.description}
                    </CardDescription>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              How Edumentor Works
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Get started with personalized learning in just three simple steps
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto">
            <Card 
              className="text-center group hover:shadow-lg transition-all duration-300 cursor-pointer"
              onClick={() => handleStepClick(1)}
            >
              <CardHeader>
                <div className="mx-auto mb-4 w-12 h-12 rounded-full bg-progress-beginner text-white flex items-center justify-center text-xl font-bold">
                  1
                </div>
                <CardTitle>Create Your Profile</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription>
                  Tell us about your learning preferences, goals, and current skill level to get started.
                </CardDescription>
              </CardContent>
            </Card>

            <Card 
              className="text-center group hover:shadow-lg transition-all duration-300 cursor-pointer"
              onClick={() => handleStepClick(2)}
            >
              <CardHeader>
                <div className="mx-auto mb-4 w-12 h-12 rounded-full bg-progress-intermediate text-white flex items-center justify-center text-xl font-bold">
                  2
                </div>
                <CardTitle>Get Personalized Plan</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription>
                  Our AI analyzes your profile and creates a customized learning path just for you.
                </CardDescription>
              </CardContent>
            </Card>

            <Card 
              className="text-center group hover:shadow-lg transition-all duration-300 cursor-pointer"
              onClick={() => handleStepClick(3)}
            >
              <CardHeader>
                <div className="mx-auto mb-4 w-12 h-12 rounded-full bg-progress-advanced text-white flex items-center justify-center text-xl font-bold">
                  3
                </div>
                <CardTitle>Start Learning</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription>
                  Follow your personalized curriculum and track your progress as you achieve your goals.
                </CardDescription>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-hero">
        <div className="container mx-auto px-4 text-center">
          <div className="max-w-3xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
              Ready to Transform Your Learning Experience?
            </h2>
            <p className="text-xl text-white/90 mb-8">
              Join thousands of students who are already learning smarter with Edumentor's 
              AI-powered personalized education platform.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button 
                size="lg" 
                className="bg-white text-primary hover:bg-white/90 text-lg px-8 py-6"
                onClick={handleStartLearning}
              >
                <CheckCircle className="mr-2 h-5 w-5" />
                Get Started Free
              </Button>
              <Button 
                size="lg" 
                variant="outline" 
                className="border-white text-white hover:bg-white/10 text-lg px-8 py-6"
                onClick={handleViewDemo}
              >
                View Demo
              </Button>
            </div>
            <div className="mt-6 flex items-center justify-center space-x-4 text-white/70">
              <div className="flex items-center">
                <Star className="h-4 w-4 fill-current mr-1" />
                <span>4.9/5 rating</span>
              </div>
              <span>•</span>
              <span>No credit card required</span>
              <span>•</span>
              <span>Free 14-day trial</span>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 bg-foreground">
        <div className="container mx-auto px-4">
          <div className="text-center">
            <div className="flex items-center justify-center mb-4">
              <img 
                src={edumentorLogo} 
                alt="Edumentor" 
                className="h-8 w-8 mr-2"
              />
              <span className="text-xl font-bold text-white">Edumentor</span>
            </div>
            <p className="text-white/60 mb-4">
              Empowering learners with AI-driven personalized education
            </p>
            <div className="flex justify-center space-x-6 text-white/60">
              <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
              <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
              <a href="#" className="hover:text-white transition-colors">Contact Us</a>
            </div>
            <div className="mt-6 pt-6 border-t border-white/20 text-white/40">
              © 2024 Edumentor. All rights reserved.
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Index;
