import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { useAuthStore } from '@/stores/authStore';
import { Calendar, Users, Star, ArrowRight, Search, Heart } from 'lucide-react';

const Index = () => {
  const { isAuthenticated } = useAuthStore();

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative py-20 lg:py-32 overflow-hidden">
        <div className="absolute inset-0 gradient-primary opacity-10" />
        <div className="container relative z-10">
          <div className="max-w-4xl mx-auto text-center space-y-8">
            <div className="space-y-4">
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight">
                Discover Amazing{' '}
                <span className="gradient-accent bg-clip-text text-transparent">
                  Events
                </span>{' '}
                Near You
              </h1>
              <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
                Join thousands of people connecting through memorable experiences. 
                Find events that match your interests and create lasting memories.
              </p>
            </div>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" variant="accent" asChild>
                <Link to="/events">
                  <Search className="h-5 w-5 mr-2" />
                  Explore Events
                </Link>
              </Button>
              
              {!isAuthenticated && (
                <Button size="lg" variant="outline" asChild>
                  <Link to="/register">
                    Get Started
                    <ArrowRight className="h-5 w-5 ml-2" />
                  </Link>
                </Button>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-card/50">
        <div className="container">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold mb-4">
              Why Choose EventHub?
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              The easiest way to discover, register, and manage events
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <Card className="text-center shadow-soft hover:shadow-medium transition-smooth">
              <CardContent className="p-8">
                <div className="w-16 h-16 mx-auto mb-6 gradient-primary rounded-2xl flex items-center justify-center">
                  <Search className="h-8 w-8 text-primary-foreground" />
                </div>
                <h3 className="text-xl font-semibold mb-4">Discover Events</h3>
                <p className="text-muted-foreground">
                  Find events that match your interests with our powerful search and filtering system.
                </p>
              </CardContent>
            </Card>

            <Card className="text-center shadow-soft hover:shadow-medium transition-smooth">
              <CardContent className="p-8">
                <div className="w-16 h-16 mx-auto mb-6 gradient-accent rounded-2xl flex items-center justify-center">
                  <Calendar className="h-8 w-8 text-accent-foreground" />
                </div>
                <h3 className="text-xl font-semibold mb-4">Easy Registration</h3>
                <p className="text-muted-foreground">
                  Register for events with just one click and manage all your registrations in one place.
                </p>
              </CardContent>
            </Card>

            <Card className="text-center shadow-soft hover:shadow-medium transition-smooth">
              <CardContent className="p-8">
                <div className="w-16 h-16 mx-auto mb-6 bg-success rounded-2xl flex items-center justify-center">
                  <Heart className="h-8 w-8 text-success-foreground" />
                </div>
                <h3 className="text-xl font-semibold mb-4">Save Favorites</h3>
                <p className="text-muted-foreground">
                  Keep track of events you're interested in and never miss out on what matters to you.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20">
        <div className="container">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
            <div className="space-y-2">
              <div className="text-4xl font-bold gradient-primary bg-clip-text text-transparent">
                1000+
              </div>
              <p className="text-muted-foreground">Events Hosted</p>
            </div>
            
            <div className="space-y-2">
              <div className="text-4xl font-bold gradient-accent bg-clip-text text-transparent">
                50k+
              </div>
              <p className="text-muted-foreground">Happy Attendees</p>
            </div>
            
            <div className="space-y-2">
              <div className="text-4xl font-bold text-success">
                100+
              </div>
              <p className="text-muted-foreground">Cities Covered</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 gradient-primary">
        <div className="container">
          <div className="max-w-3xl mx-auto text-center space-y-8">
            <h2 className="text-3xl lg:text-4xl font-bold text-primary-foreground">
              Ready to Start Your Journey?
            </h2>
            <p className="text-xl text-primary-foreground/80">
              Join our community and discover events that will inspire and connect you with like-minded people.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              {isAuthenticated ? (
                <Button size="lg" variant="secondary" asChild>
                  <Link to="/events">
                    Browse Events
                    <ArrowRight className="h-5 w-5 ml-2" />
                  </Link>
                </Button>
              ) : (
                <>
                  <Button size="lg" variant="secondary" asChild>
                    <Link to="/register">
                      Sign Up Now
                    </Link>
                  </Button>
                  <Button size="lg" variant="outline" className="bg-transparent border-primary-foreground text-primary-foreground hover:bg-primary-foreground hover:text-primary" asChild>
                    <Link to="/login">
                      Sign In
                    </Link>
                  </Button>
                </>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Index;
