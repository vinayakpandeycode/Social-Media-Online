import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { Users, MessageSquare, Award, Shield, Sparkles, ArrowRight } from "lucide-react";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-primary py-20 px-4">
        <div className="container mx-auto text-center">
          <div className="mb-8 inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-2 backdrop-blur-sm">
            <Sparkles className="h-4 w-4 text-white" />
            <span className="text-sm font-medium text-white">Welcome to the Future of Social</span>
          </div>
          
          <h1 className="mb-6 text-5xl font-bold text-white md:text-6xl lg:text-7xl">
            Connect, Share, Engage
          </h1>
          
          <p className="mx-auto mb-8 max-w-2xl text-lg text-white/90 md:text-xl">
            Join ConnectHub - A vibrant community where you can share your moments, 
            connect with friends, earn rewards, and ask questions.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button asChild size="lg" className="bg-white text-primary hover:bg-white/90 shadow-soft">
              <Link to="/auth">
                Get Started <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
            </Button>
            <Button asChild size="lg" variant="outline" className="border-white text-white hover:bg-white/10">
              <Link to="/auth">
                Sign In
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 px-4">
        <div className="container mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold mb-4">Why Choose ConnectHub?</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              A complete social platform with everything you need to connect, learn, and grow.
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="text-center p-6 rounded-lg bg-card shadow-card hover:shadow-soft transition-all">
              <div className="w-14 h-14 bg-gradient-primary rounded-full flex items-center justify-center mx-auto mb-4">
                <Users className="h-7 w-7 text-white" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Social Feed</h3>
              <p className="text-muted-foreground text-sm">
                Share photos and videos with your friends. Post frequency increases with more connections.
              </p>
            </div>
            
            <div className="text-center p-6 rounded-lg bg-card shadow-card hover:shadow-soft transition-all">
              <div className="w-14 h-14 bg-gradient-accent rounded-full flex items-center justify-center mx-auto mb-4">
                <MessageSquare className="h-7 w-7 text-white" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Q&A Platform</h3>
              <p className="text-muted-foreground text-sm">
                Ask questions and get answers from the community. Multiple subscription plans available.
              </p>
            </div>
            
            <div className="text-center p-6 rounded-lg bg-card shadow-card hover:shadow-soft transition-all">
              <div className="w-14 h-14 bg-gradient-primary rounded-full flex items-center justify-center mx-auto mb-4">
                <Award className="h-7 w-7 text-white" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Reward System</h3>
              <p className="text-muted-foreground text-sm">
                Earn points for answering questions and getting upvotes. Transfer points to others.
              </p>
            </div>
            
            <div className="text-center p-6 rounded-lg bg-card shadow-card hover:shadow-soft transition-all">
              <div className="w-14 h-14 bg-gradient-accent rounded-full flex items-center justify-center mx-auto mb-4">
                <Shield className="h-7 w-7 text-white" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Secure Platform</h3>
              <p className="text-muted-foreground text-sm">
                Multi-language support, device tracking, and enhanced security features.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 px-4 bg-muted/50">
        <div className="container mx-auto text-center">
          <h2 className="text-3xl font-bold mb-4">Ready to Join?</h2>
          <p className="text-muted-foreground mb-8 max-w-xl mx-auto">
            Create your account today and start connecting with people around the world.
          </p>
          <Button asChild size="lg" className="shadow-soft">
            <Link to="/auth">
              Create Account <ArrowRight className="ml-2 h-5 w-5" />
            </Link>
          </Button>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 px-4 border-t">
        <div className="container mx-auto text-center text-sm text-muted-foreground">
          <p>© 2024 ConnectHub. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
};

export default Index;
