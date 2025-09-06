import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Brain, Search, Lightbulb, Users, Shield, Star } from "lucide-react";

export default function Landing() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Header */}
      <header className="border-b border-border bg-sidebar">
        <div className="container mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="w-8 h-8 rounded-full bg-gradient-to-br from-secondary to-purple-600 flex items-center justify-center">
                <Brain className="w-4 h-4 text-white" />
              </div>
              <span className="text-2xl font-bold gradient-text">KnowledgeBase</span>
            </div>
            <div className="flex items-center space-x-4">
              <Button 
                variant="ghost" 
                className="text-white hover:text-primary"
                onClick={() => window.location.href = "/api/login"}
                data-testid="button-login"
              >
                Sign In
              </Button>
              <Button 
                className="bg-primary hover:bg-primary/90 text-primary-foreground"
                onClick={() => window.location.href = "/api/login"}
                data-testid="button-get-started"
              >
                Get Started Free
              </Button>
            </div>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative py-20 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-secondary/20 to-primary/20" />
        <div className="container mx-auto px-6 relative">
          <div className="text-center max-w-4xl mx-auto">
            <h1 className="text-5xl md:text-6xl font-bold mb-6 leading-tight">
              Organize Your Knowledge
              <span className="gradient-text block">Like Never Before</span>
            </h1>
            <p className="text-xl text-muted-foreground mb-8 leading-relaxed">
              Transform the way you collect, organize, and discover knowledge with our Spotify-inspired interface. 
              Let AI help you categorize content and find hidden connections in your personal knowledge base.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button 
                size="lg" 
                className="bg-primary hover:bg-primary/90 text-primary-foreground px-8 py-4 text-lg"
                onClick={() => window.location.href = "/api/login"}
                data-testid="button-start-free"
              >
                Start Free Today
              </Button>
              <Button 
                size="lg" 
                variant="outline" 
                className="border-border text-foreground hover:bg-muted px-8 py-4 text-lg"
                data-testid="button-learn-more"
              >
                Learn More
              </Button>
            </div>
            <p className="text-sm text-muted-foreground mt-4">
              Free tier: 25 notes • 10 AI searches/month • No credit card required
            </p>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-card/50">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Powerful Features for Modern Learning
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Every tool you need to build and maintain your personal knowledge base
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <Card className="bg-card border-border hover:border-primary/50 transition-colors">
              <CardContent className="p-8">
                <div className="w-12 h-12 bg-primary rounded-full flex items-center justify-center mb-6">
                  <Search className="w-6 h-6 text-primary-foreground" />
                </div>
                <h3 className="text-xl font-semibold mb-3">AI-Powered Search</h3>
                <p className="text-muted-foreground">
                  Chat with your knowledge base. Ask questions and get intelligent answers based on your content.
                </p>
              </CardContent>
            </Card>

            <Card className="bg-card border-border hover:border-primary/50 transition-colors">
              <CardContent className="p-8">
                <div className="w-12 h-12 bg-secondary rounded-full flex items-center justify-center mb-6">
                  <Brain className="w-6 h-6 text-secondary-foreground" />
                </div>
                <h3 className="text-xl font-semibold mb-3">Smart Categorization</h3>
                <p className="text-muted-foreground">
                  AI automatically categorizes your content and suggests connections between related topics.
                </p>
              </CardContent>
            </Card>

            <Card className="bg-card border-border hover:border-primary/50 transition-colors">
              <CardContent className="p-8">
                <div className="w-12 h-12 bg-accent rounded-full flex items-center justify-center mb-6">
                  <Lightbulb className="w-6 h-6 text-accent-foreground" />
                </div>
                <h3 className="text-xl font-semibold mb-3">Discover Insights</h3>
                <p className="text-muted-foreground">
                  Find hidden patterns and relationships in your knowledge with AI-powered recommendations.
                </p>
              </CardContent>
            </Card>

            <Card className="bg-card border-border hover:border-primary/50 transition-colors">
              <CardContent className="p-8">
                <div className="w-12 h-12 bg-primary rounded-full flex items-center justify-center mb-6">
                  <Users className="w-6 h-6 text-primary-foreground" />
                </div>
                <h3 className="text-xl font-semibold mb-3">Spotify-Style Interface</h3>
                <p className="text-muted-foreground">
                  Familiar, intuitive design that makes organizing knowledge as easy as managing playlists.
                </p>
              </CardContent>
            </Card>

            <Card className="bg-card border-border hover:border-primary/50 transition-colors">
              <CardContent className="p-8">
                <div className="w-12 h-12 bg-secondary rounded-full flex items-center justify-center mb-6">
                  <Shield className="w-6 h-6 text-secondary-foreground" />
                </div>
                <h3 className="text-xl font-semibold mb-3">Content Moderation</h3>
                <p className="text-muted-foreground">
                  Built-in AI content moderation ensures a safe and professional environment.
                </p>
              </CardContent>
            </Card>

            <Card className="bg-card border-border hover:border-primary/50 transition-colors">
              <CardContent className="p-8">
                <div className="w-12 h-12 bg-accent rounded-full flex items-center justify-center mb-6">
                  <Star className="w-6 h-6 text-accent-foreground" />
                </div>
                <h3 className="text-xl font-semibold mb-3">Rich Text Editor</h3>
                <p className="text-muted-foreground">
                  Create beautiful, formatted notes with our advanced rich text editor and media support.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section className="py-20">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Simple, Transparent Pricing
            </h2>
            <p className="text-xl text-muted-foreground">
              Start free, upgrade when you need more power
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {/* Free Tier */}
            <Card className="bg-card border-border p-8">
              <div className="text-center mb-8">
                <h3 className="text-2xl font-bold mb-2">Free</h3>
                <div className="text-4xl font-bold mb-4">$0<span className="text-lg text-muted-foreground">/month</span></div>
                <p className="text-muted-foreground">Perfect for getting started</p>
              </div>
              <ul className="space-y-4 mb-8">
                <li className="flex items-center">
                  <div className="w-5 h-5 bg-primary rounded-full flex items-center justify-center mr-3">
                    <span className="text-primary-foreground text-xs">✓</span>
                  </div>
                  <span>Up to 25 notes</span>
                </li>
                <li className="flex items-center">
                  <div className="w-5 h-5 bg-primary rounded-full flex items-center justify-center mr-3">
                    <span className="text-primary-foreground text-xs">✓</span>
                  </div>
                  <span>10 AI searches per month</span>
                </li>
                <li className="flex items-center">
                  <div className="w-5 h-5 bg-primary rounded-full flex items-center justify-center mr-3">
                    <span className="text-primary-foreground text-xs">✓</span>
                  </div>
                  <span>Basic organization</span>
                </li>
                <li className="flex items-center">
                  <div className="w-5 h-5 bg-primary rounded-full flex items-center justify-center mr-3">
                    <span className="text-primary-foreground text-xs">✓</span>
                  </div>
                  <span>Content moderation</span>
                </li>
              </ul>
              <Button 
                className="w-full bg-muted hover:bg-muted/80 text-foreground"
                onClick={() => window.location.href = "/api/login"}
                data-testid="button-free-plan"
              >
                Get Started Free
              </Button>
            </Card>

            {/* Pro Tier */}
            <Card className="bg-card border-primary p-8 relative">
              <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                <div className="bg-primary text-primary-foreground px-4 py-1 rounded-full text-sm font-medium">
                  Most Popular
                </div>
              </div>
              <div className="text-center mb-8">
                <h3 className="text-2xl font-bold mb-2">Pro</h3>
                <div className="text-4xl font-bold mb-4">$9.99<span className="text-lg text-muted-foreground">/month</span></div>
                <p className="text-muted-foreground">For power users and professionals</p>
              </div>
              <ul className="space-y-4 mb-8">
                <li className="flex items-center">
                  <div className="w-5 h-5 bg-primary rounded-full flex items-center justify-center mr-3">
                    <span className="text-primary-foreground text-xs">✓</span>
                  </div>
                  <span>Unlimited notes</span>
                </li>
                <li className="flex items-center">
                  <div className="w-5 h-5 bg-primary rounded-full flex items-center justify-center mr-3">
                    <span className="text-primary-foreground text-xs">✓</span>
                  </div>
                  <span>Unlimited AI searches</span>
                </li>
                <li className="flex items-center">
                  <div className="w-5 h-5 bg-primary rounded-full flex items-center justify-center mr-3">
                    <span className="text-primary-foreground text-xs">✓</span>
                  </div>
                  <span>Advanced AI features</span>
                </li>
                <li className="flex items-center">
                  <div className="w-5 h-5 bg-primary rounded-full flex items-center justify-center mr-3">
                    <span className="text-primary-foreground text-xs">✓</span>
                  </div>
                  <span>Priority support</span>
                </li>
              </ul>
              <Button 
                className="w-full bg-primary hover:bg-primary/90 text-primary-foreground"
                onClick={() => window.location.href = "/api/login"}
                data-testid="button-pro-plan"
              >
                Upgrade to Pro
              </Button>
            </Card>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-sidebar border-t border-border py-12">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div>
              <div className="flex items-center space-x-3 mb-4">
                <div className="w-8 h-8 rounded-full bg-gradient-to-br from-secondary to-purple-600 flex items-center justify-center">
                  <Brain className="w-4 h-4 text-white" />
                </div>
                <span className="text-xl font-bold gradient-text">KnowledgeBase</span>
              </div>
              <p className="text-muted-foreground text-sm">
                Organize your knowledge like never before with AI-powered categorization and intelligent search.
              </p>
            </div>
            
            <div>
              <h4 className="font-semibold mb-4">Product</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><a href="#" className="hover:text-white">Features</a></li>
                <li><a href="#" className="hover:text-white">Pricing</a></li>
                <li><a href="#" className="hover:text-white">FAQ</a></li>
              </ul>
            </div>
            
            <div>
              <h4 className="font-semibold mb-4">Company</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><a href="#" className="hover:text-white">About</a></li>
                <li><a href="#" className="hover:text-white">Blog</a></li>
                <li><a href="#" className="hover:text-white">Contact</a></li>
              </ul>
            </div>
            
            <div>
              <h4 className="font-semibold mb-4">Legal</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><a href="/terms" className="hover:text-white">Terms of Service</a></li>
                <li><a href="/privacy" className="hover:text-white">Privacy Policy</a></li>
                <li><a href="/content-policy" className="hover:text-white">Content Policy</a></li>
              </ul>
            </div>
          </div>
          
          <div className="border-t border-border mt-8 pt-8 text-center text-sm text-muted-foreground">
            <p>&copy; 2025 KnowledgeBase. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
