import { useState } from "react";
import { Navigation } from "@/components/navigation";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { LoginModal } from "@/components/login-modal";
import { InvitationModal } from "@/components/invitation-modal";
import { ChevronDown, Crown, Star, Car, Key, Instagram, Twitter, Linkedin } from "lucide-react";
import { InfinityLogo } from "@/lib/infinity-logo";

export default function Landing() {
  const [showLoginModal, setShowLoginModal] = useState(false);
  const [showInvitationModal, setShowInvitationModal] = useState(false);

  return (
    <div className="min-h-screen bg-infinity-black text-white">
      <Navigation />
      
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-infinity-black via-infinity-black/80 to-transparent z-10"></div>
        <div 
          className="absolute inset-0" 
          style={{
            backgroundImage: 'url(https://images.unsplash.com/photo-1544636331-e26879cd4d9b?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&h=1080)',
            backgroundSize: 'cover',
            backgroundPosition: 'center',
            filter: 'brightness(0.3)'
          }}
        ></div>
        
        <div className="relative z-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="fade-in">
            <h1 className="text-5xl md:text-7xl font-bold mb-6" style={{ fontFamily: 'Playfair Display, serif' }}>
              <span className="block text-white">Experience</span>
              <span className="block metallic-text">Automotive Excellence</span>
            </h1>
            <p className="text-xl md:text-2xl text-muted-foreground mb-8 max-w-3xl mx-auto leading-relaxed">
              Join the most exclusive luxury car sharing community. Drive extraordinary vehicles. Share your automotive passion.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <Button 
                onClick={() => setShowInvitationModal(true)}
                className="bg-gradient-gold text-infinity-black px-8 py-4 rounded-lg font-bold text-lg hover:gold-glow transform hover:scale-105"
              >
                <Key className="mr-2 h-5 w-5" />
                Enter Invitation Code
              </Button>
              <Button 
                onClick={() => setShowLoginModal(true)}
                variant="outline"
                className="glass-card text-white px-8 py-4 rounded-lg font-semibold text-lg border-primary/30 hover:bg-white/10"
              >
                <Car className="mr-2 h-5 w-5" />
                List Your Vehicle
              </Button>
            </div>
          </div>
        </div>
        
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
          <ChevronDown className="h-8 w-8 text-primary" />
        </div>
      </section>

      {/* How It Works Section */}
      <section className="py-20 bg-gradient-dark">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16 fade-in">
            <h2 className="text-4xl md:text-5xl font-bold mb-6" style={{ fontFamily: 'Playfair Display, serif' }}>
              How <span className="metallic-text">Infinity Rides</span> Works
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Two exclusive communities united by automotive passion
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 gap-12 mb-16">
            {/* Car Owners Section */}
            <Card className="glass-card hover-lift">
              <CardContent className="p-8">
                <div className="text-center mb-8">
                  <div className="w-20 h-20 bg-gradient-gold rounded-full flex items-center justify-center mx-auto mb-4">
                    <Crown className="h-8 w-8 text-infinity-black" />
                  </div>
                  <h3 className="text-2xl font-bold mb-4 metallic-text" style={{ fontFamily: 'Playfair Display, serif' }}>
                    Vehicle Owners
                  </h3>
                  <p className="text-muted-foreground">Share your luxury vehicles and earn exclusive rewards</p>
                </div>
                
                <div className="space-y-4">
                  <div className="flex items-start space-x-4">
                    <div className="w-8 h-8 bg-primary/20 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                      <span className="text-primary font-bold text-sm">1</span>
                    </div>
                    <div>
                      <h4 className="font-semibold mb-1">Register Your Vehicle</h4>
                      <p className="text-sm text-muted-foreground">List your luxury car or sports vehicle in our exclusive fleet</p>
                    </div>
                  </div>
                  
                  <div className="flex items-start space-x-4">
                    <div className="w-8 h-8 bg-primary/20 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                      <span className="text-primary font-bold text-sm">2</span>
                    </div>
                    <div>
                      <h4 className="font-semibold mb-1">Manage Bookings</h4>
                      <p className="text-sm text-muted-foreground">Control when and where your vehicle is available</p>
                    </div>
                  </div>
                  
                  <div className="flex items-start space-x-4">
                    <div className="w-8 h-8 bg-primary/20 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                      <span className="text-primary font-bold text-sm">3</span>
                    </div>
                    <div>
                      <h4 className="font-semibold mb-1">Earn Rewards</h4>
                      <p className="text-sm text-muted-foreground">Accumulate points and exclusive member benefits</p>
                    </div>
                  </div>
                </div>
                
                <Button 
                  onClick={() => setShowLoginModal(true)}
                  className="w-full bg-gradient-gold text-infinity-black py-3 rounded-lg font-semibold mt-6 hover:shadow-lg"
                >
                  Owner Dashboard
                </Button>
              </CardContent>
            </Card>
            
            {/* Car Borrowers Section */}
            <Card className="glass-card hover-lift">
              <CardContent className="p-8">
                <div className="text-center mb-8">
                  <div className="w-20 h-20 bg-gradient-gold rounded-full flex items-center justify-center mx-auto mb-4">
                    <Star className="h-8 w-8 text-infinity-black" />
                  </div>
                  <h3 className="text-2xl font-bold mb-4 metallic-text" style={{ fontFamily: 'Playfair Display, serif' }}>
                    Members
                  </h3>
                  <p className="text-muted-foreground">Experience extraordinary vehicles for special occasions</p>
                </div>
                
                <div className="space-y-4">
                  <div className="flex items-start space-x-4">
                    <div className="w-8 h-8 bg-primary/20 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                      <span className="text-primary font-bold text-sm">1</span>
                    </div>
                    <div>
                      <h4 className="font-semibold mb-1">Get Invited</h4>
                      <p className="text-sm text-muted-foreground">Receive an exclusive invitation code from existing members</p>
                    </div>
                  </div>
                  
                  <div className="flex items-start space-x-4">
                    <div className="w-8 h-8 bg-primary/20 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                      <span className="text-primary font-bold text-sm">2</span>
                    </div>
                    <div>
                      <h4 className="font-semibold mb-1">Browse Fleet</h4>
                      <p className="text-sm text-muted-foreground">Explore our curated collection of luxury vehicles</p>
                    </div>
                  </div>
                  
                  <div className="flex items-start space-x-4">
                    <div className="w-8 h-8 bg-primary/20 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                      <span className="text-primary font-bold text-sm">3</span>
                    </div>
                    <div>
                      <h4 className="font-semibold mb-1">Book Experience</h4>
                      <p className="text-sm text-muted-foreground">Reserve your dream vehicle for unforgettable journeys</p>
                    </div>
                  </div>
                </div>
                
                <Button 
                  onClick={() => setShowLoginModal(true)}
                  variant="outline"
                  className="w-full border-primary text-primary py-3 rounded-lg font-semibold mt-6 hover:bg-primary hover:text-primary-foreground"
                >
                  Member Portal
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Featured Fleet Section */}
      <section className="py-20 bg-infinity-black">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16 fade-in">
            <h2 className="text-4xl md:text-5xl font-bold mb-6" style={{ fontFamily: 'Playfair Display, serif' }}>
              Featured <span className="metallic-text">Fleet</span>
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Discover extraordinary vehicles from our exclusive community
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {/* Sample vehicles for display */}
            {[
              {
                name: "Lamborghini Huracán",
                year: "2023",
                location: "Beverly Hills, CA",
                category: "Premium",
                rating: 4.9,
                image: "https://images.unsplash.com/photo-1544636331-e26879cd4d9b?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=400"
              },
              {
                name: "Ferrari 488 GTB",
                year: "2022", 
                location: "Miami, FL",
                category: "Exclusive",
                rating: 5.0,
                image: "https://images.unsplash.com/photo-1583121274602-3e2820c69888?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=400"
              },
              {
                name: "Porsche 911 Turbo S",
                year: "2023",
                location: "Manhattan, NY", 
                category: "Premium",
                rating: 4.8,
                image: "https://images.unsplash.com/photo-1503376780353-7e6692767b70?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=400"
              }
            ].map((vehicle, index) => (
              <Card key={index} className="glass-card rounded-2xl overflow-hidden hover-lift">
                <img 
                  src={vehicle.image} 
                  alt={vehicle.name}
                  className="w-full h-48 object-cover"
                />
                <CardContent className="p-6">
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="text-xl font-bold" style={{ fontFamily: 'Playfair Display, serif' }}>
                      {vehicle.name}
                    </h3>
                    <Badge className="bg-primary/20 text-primary">
                      {vehicle.category}
                    </Badge>
                  </div>
                  <div className="space-y-2 text-sm text-muted-foreground mb-4">
                    <div className="flex items-center justify-between">
                      <span>Year</span>
                      <span className="text-white">{vehicle.year}</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span>Location</span>
                      <span className="text-white">{vehicle.location}</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span>Owner Rating</span>
                      <div className="flex items-center">
                        <Star className="h-4 w-4 text-primary fill-current mr-1" />
                        <span className="text-white">{vehicle.rating}</span>
                      </div>
                    </div>
                  </div>
                  <Button 
                    onClick={() => setShowLoginModal(true)}
                    className="w-full bg-infinity-charcoal hover:bg-primary hover:text-primary-foreground"
                  >
                    View Details
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
          
          <div className="text-center mt-12">
            <Button 
              onClick={() => setShowLoginModal(true)}
              className="bg-gradient-gold text-infinity-black px-8 py-3 rounded-lg font-semibold text-lg hover:shadow-lg"
            >
              Explore Full Fleet
            </Button>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 bg-gradient-dark relative overflow-hidden">
        <div className="absolute inset-0 opacity-10" style={{
          backgroundImage: 'url(https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&h=1080)',
          backgroundSize: 'cover',
          backgroundPosition: 'center'
        }}></div>
        
        <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="fade-in">
            <h2 className="text-4xl md:text-5xl font-bold mb-6" style={{ fontFamily: 'Playfair Display, serif' }}>
              Join the <span className="metallic-text">Circle</span>
            </h2>
            <p className="text-xl text-muted-foreground mb-12 max-w-2xl mx-auto">
              Exclusive membership by invitation only. Enter your code to unlock access to the world's most extraordinary vehicles.
            </p>
            
            <Button 
              onClick={() => setShowInvitationModal(true)}
              className="bg-gradient-gold text-infinity-black px-8 py-4 rounded-lg font-bold text-lg hover:gold-glow transform hover:scale-105"
            >
              Enter Invitation Code
            </Button>
            
            <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-8">
              <div>
                <div className="text-3xl font-bold text-primary mb-2">2,847</div>
                <div className="text-sm text-muted-foreground">Exclusive Members</div>
              </div>
              <div>
                <div className="text-3xl font-bold text-primary mb-2">486</div>
                <div className="text-sm text-muted-foreground">Luxury Vehicles</div>
              </div>
              <div>
                <div className="text-3xl font-bold text-primary mb-2">23</div>
                <div className="text-sm text-muted-foreground">Global Cities</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-infinity-black border-t border-primary/20 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-4 gap-8">
            <div className="md:col-span-2">
              <div className="flex items-center space-x-3 mb-6">
                <InfinityLogo />
                <span className="font-bold text-xl metallic-text" style={{ fontFamily: 'Playfair Display, serif' }}>
                  INFINITY RIDES
                </span>
              </div>
              <p className="text-muted-foreground mb-6 max-w-md">
                The world's most exclusive luxury car sharing community. Experience automotive excellence, share extraordinary vehicles.
              </p>
              <div className="flex space-x-4">
                <Button size="icon" variant="outline" className="rounded-full border-primary/30">
                  <Instagram className="h-4 w-4" />
                </Button>
                <Button size="icon" variant="outline" className="rounded-full border-primary/30">
                  <Twitter className="h-4 w-4" />
                </Button>
                <Button size="icon" variant="outline" className="rounded-full border-primary/30">
                  <Linkedin className="h-4 w-4" />
                </Button>
              </div>
            </div>
            
            <div>
              <h4 className="font-semibold mb-4">For Owners</h4>
              <ul className="space-y-3 text-muted-foreground">
                <li><Button variant="link" className="p-0 h-auto text-muted-foreground hover:text-primary">List Your Vehicle</Button></li>
                <li><Button variant="link" className="p-0 h-auto text-muted-foreground hover:text-primary">Owner Dashboard</Button></li>
                <li><Button variant="link" className="p-0 h-auto text-muted-foreground hover:text-primary">Earnings Calculator</Button></li>
                <li><Button variant="link" className="p-0 h-auto text-muted-foreground hover:text-primary">Insurance & Protection</Button></li>
              </ul>
            </div>
            
            <div>
              <h4 className="font-semibold mb-4">For Members</h4>
              <ul className="space-y-3 text-muted-foreground">
                <li><Button variant="link" className="p-0 h-auto text-muted-foreground hover:text-primary">Browse Fleet</Button></li>
                <li><Button variant="link" className="p-0 h-auto text-muted-foreground hover:text-primary">Membership Benefits</Button></li>
                <li><Button variant="link" className="p-0 h-auto text-muted-foreground hover:text-primary">Concierge Service</Button></li>
                <li><Button variant="link" className="p-0 h-auto text-muted-foreground hover:text-primary">Trip Planning</Button></li>
              </ul>
            </div>
          </div>
          
          <div className="border-t border-primary/20 mt-12 pt-8 flex flex-col md:flex-row items-center justify-between">
            <p className="text-muted-foreground text-sm">
              © 2024 Infinity Rides. All rights reserved.
            </p>
            <div className="flex space-x-6 text-sm text-muted-foreground mt-4 md:mt-0">
              <Button variant="link" className="p-0 h-auto text-muted-foreground hover:text-primary">Privacy Policy</Button>
              <Button variant="link" className="p-0 h-auto text-muted-foreground hover:text-primary">Terms of Service</Button>
              <Button variant="link" className="p-0 h-auto text-muted-foreground hover:text-primary">Contact</Button>
            </div>
          </div>
        </div>
      </footer>

      {/* Modals */}
      <LoginModal isOpen={showLoginModal} onClose={() => setShowLoginModal(false)} />
      <InvitationModal isOpen={showInvitationModal} onClose={() => setShowInvitationModal(false)} />
    </div>
  );
}
