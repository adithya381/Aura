"use client"

import { Button } from "@/components/ui/button"
import { 
  Shield, 
  TrendingUp, 
  Heart, 
  FileText, 
  Wallet, 
  Users,
  Lock,
  ArrowRight,
  CheckCircle2
} from "lucide-react"

interface LandingPageProps {
  onGetStarted: () => void
}

export function LandingPage({ onGetStarted }: LandingPageProps) {
  const features = [
    {
      icon: Wallet,
      title: "Smart Budgeting",
      description: "Track expenses, create budgets, and plan for every household scenario with intelligent insights."
    },
    {
      icon: Shield,
      title: "Identity Management",
      description: "Securely store and manage your identity documents with end-to-end encryption."
    },
    {
      icon: TrendingUp,
      title: "Investment Planning",
      description: "Build long-term wealth with personalized investment strategies tailored to your goals."
    },
    {
      icon: Heart,
      title: "Health Tracking",
      description: "Monitor health habits and factor medical expenses into your financial planning."
    },
    {
      icon: FileText,
      title: "Digital Will",
      description: "Secure your family's future with digital asset allocation and estate planning."
    },
    {
      icon: Users,
      title: "Family Planning",
      description: "Plan for education, insurance, and multi-generational financial security."
    }
  ]

  const benefits = [
    "End-to-end encrypted data storage",
    "Multi-factor authentication",
    "Personalized financial insights",
    "Scenario-based budgeting",
    "Automatic loan management",
    "Cross-household comparison tools"
  ]

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-sm border-b border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center">
                <span className="text-primary-foreground font-bold text-lg">A</span>
              </div>
              <span className="font-semibold text-xl text-foreground">Aura</span>
            </div>
            <nav className="hidden md:flex items-center gap-8">
              <a href="#features" className="text-muted-foreground hover:text-foreground transition-colors">Features</a>
              <a href="#security" className="text-muted-foreground hover:text-foreground transition-colors">Security</a>
              <a href="#compare" className="text-muted-foreground hover:text-foreground transition-colors">Compare Plans</a>
            </nav>
            <Button onClick={onGetStarted} className="bg-primary hover:bg-primary/90 text-primary-foreground">
              Get Started
            </Button>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="pt-32 pb-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-4xl mx-auto">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-secondary text-secondary-foreground text-sm mb-8">
              <Lock className="w-4 h-4" />
              <span>Bank-grade security for your financial data</span>
            </div>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-foreground leading-tight mb-6">
              Your Complete Financial
              <span className="block text-primary">Life Manager</span>
            </h1>
            <p className="text-lg sm:text-xl text-muted-foreground max-w-2xl mx-auto mb-10 leading-relaxed">
              Plan your finances, manage identity documents, track health, and secure your family's future—all in one secure, personalized platform.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button 
                size="lg" 
                onClick={onGetStarted}
                className="bg-primary hover:bg-primary/90 text-primary-foreground px-8 py-6 text-lg"
              >
                Start Your Journey
                <ArrowRight className="ml-2 w-5 h-5" />
              </Button>
              <Button 
                size="lg" 
                variant="outline"
                className="px-8 py-6 text-lg"
              >
                Watch Demo
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section id="features" className="py-20 px-4 sm:px-6 lg:px-8 bg-secondary/30">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-4">
              Everything You Need for Financial Wellness
            </h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              From daily budgeting to long-term estate planning, Aura covers every aspect of your financial life.
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((feature, index) => (
              <div 
                key={index}
                className="bg-card rounded-xl p-6 border border-border hover:border-primary/50 transition-all duration-300 hover:shadow-lg"
              >
                <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
                  <feature.icon className="w-6 h-6 text-primary" />
                </div>
                <h3 className="text-xl font-semibold text-card-foreground mb-2">
                  {feature.title}
                </h3>
                <p className="text-muted-foreground leading-relaxed">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Security Section */}
      <section id="security" className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-6">
                Your Security is Our Priority
              </h2>
              <p className="text-muted-foreground text-lg mb-8 leading-relaxed">
                Every piece of data you share is encrypted end-to-end. Your identity documents, financial information, and personal details are protected with bank-grade security measures.
              </p>
              <ul className="space-y-4">
                {benefits.map((benefit, index) => (
                  <li key={index} className="flex items-center gap-3">
                    <CheckCircle2 className="w-5 h-5 text-primary flex-shrink-0" />
                    <span className="text-foreground">{benefit}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="bg-secondary/50 rounded-2xl p-8 border border-border">
              <div className="space-y-6">
                <div className="flex items-center gap-4 p-4 bg-card rounded-lg border border-border">
                  <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
                    <Shield className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <p className="font-medium text-card-foreground">256-bit AES Encryption</p>
                    <p className="text-sm text-muted-foreground">Military-grade data protection</p>
                  </div>
                </div>
                <div className="flex items-center gap-4 p-4 bg-card rounded-lg border border-border">
                  <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
                    <Lock className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <p className="font-medium text-card-foreground">Multi-Factor Auth</p>
                    <p className="text-sm text-muted-foreground">Phone, email, and biometric verification</p>
                  </div>
                </div>
                <div className="flex items-center gap-4 p-4 bg-card rounded-lg border border-border">
                  <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
                    <Users className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <p className="font-medium text-card-foreground">User-Controlled Privacy</p>
                    <p className="text-sm text-muted-foreground">You decide who sees your data</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Comparison Preview */}
      <section id="compare" className="py-20 px-4 sm:px-6 lg:px-8 bg-secondary/30">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-4">
              Tailored for Every Household
            </h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              Whether you're single, married, or supporting multiple generations—Aura adapts to your unique financial journey.
            </p>
          </div>
          <div className="grid md:grid-cols-2 gap-8">
            {/* Single Person Card */}
            <div className="bg-card rounded-xl p-8 border border-border">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
                  <Users className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-card-foreground">Single Individual</h3>
                  <p className="text-sm text-muted-foreground">Personal financial growth</p>
                </div>
              </div>
              <ul className="space-y-3 text-muted-foreground">
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-primary" />
                  Single income optimization
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-primary" />
                  Personal health tracking
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-primary" />
                  Individual investment goals
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-primary" />
                  Solo expense management
                </li>
              </ul>
            </div>
            {/* Married/Family Card */}
            <div className="bg-card rounded-xl p-8 border border-primary/50">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-12 h-12 rounded-full bg-primary flex items-center justify-center">
                  <Heart className="w-6 h-6 text-primary-foreground" />
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-card-foreground">Married / Family</h3>
                  <p className="text-sm text-muted-foreground">Shared financial planning</p>
                </div>
              </div>
              <ul className="space-y-3 text-muted-foreground">
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-primary" />
                  Dual income management
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-primary" />
                  Shared expense tracking
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-primary" />
                  Children's education planning
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-primary" />
                  Family insurance & medical
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-6">
            Ready to Take Control of Your Financial Future?
          </h2>
          <p className="text-muted-foreground text-lg mb-10">
            Join thousands of individuals and families who trust Aura for their complete financial planning.
          </p>
          <Button 
            size="lg" 
            onClick={onGetStarted}
            className="bg-primary hover:bg-primary/90 text-primary-foreground px-10 py-6 text-lg"
          >
            Get Started Free
            <ArrowRight className="ml-2 w-5 h-5" />
          </Button>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-center gap-6">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center">
                <span className="text-primary-foreground font-bold text-lg">A</span>
              </div>
              <span className="font-semibold text-xl text-foreground">Aura</span>
            </div>
            <p className="text-muted-foreground text-sm">
              Your data is encrypted and secure. We never share your information.
            </p>
          </div>
        </div>
      </footer>
    </div>
  )
}
