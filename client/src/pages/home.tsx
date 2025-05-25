import { useAuth } from "@/hooks/useAuth";
import { Navigation } from "@/components/navigation";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { useQuery } from "@tanstack/react-query";
import { Link } from "wouter";
import { Car, Users, TrendingUp, Award, ArrowRight } from "lucide-react";
import type { Vehicle } from "@shared/schema";

export default function Home() {
  const { user } = useAuth();
  
  const { data: vehicles = [] } = useQuery<Vehicle[]>({
    queryKey: ["/api/vehicles"],
  });

  const { data: userPoints } = useQuery({
    queryKey: ["/api/points"],
  });

  const recentVehicles = vehicles.slice(0, 3);

  return (
    <div className="min-h-screen bg-infinity-black text-white">
      <Navigation />
      
      <div className="pt-20 pb-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Welcome Section */}
          <div className="mb-12">
            <h1 className="text-4xl md:text-5xl font-bold mb-4" style={{ fontFamily: 'Playfair Display, serif' }}>
              Welcome back, <span className="metallic-text">{user?.firstName || 'Member'}</span>
            </h1>
            <p className="text-xl text-muted-foreground">
              Your gateway to extraordinary automotive experiences
            </p>
          </div>

          {/* Quick Stats */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-12">
            <Card className="glass-card">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground">Your Points</p>
                    <p className="text-2xl font-bold text-primary">
                      {userPoints?.points?.toLocaleString() || '0'}
                    </p>
                  </div>
                  <Award className="h-8 w-8 text-primary" />
                </div>
              </CardContent>
            </Card>

            <Card className="glass-card">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground">Available Vehicles</p>
                    <p className="text-2xl font-bold">{vehicles.length}</p>
                  </div>
                  <Car className="h-8 w-8 text-primary" />
                </div>
              </CardContent>
            </Card>

            <Card className="glass-card">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground">Member Tier</p>
                    <p className="text-2xl font-bold capitalize">
                      {user?.membershipTier || 'Bronze'}
                    </p>
                  </div>
                  <TrendingUp className="h-8 w-8 text-primary" />
                </div>
              </CardContent>
            </Card>

            <Card className="glass-card">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground">Community</p>
                    <p className="text-2xl font-bold">2,847</p>
                  </div>
                  <Users className="h-8 w-8 text-primary" />
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Action Cards */}
          <div className="grid md:grid-cols-2 gap-8 mb-12">
            {/* Member Portal */}
            <Card className="glass-card hover-lift group">
              <CardHeader>
                <CardTitle className="flex items-center justify-between">
                  <span style={{ fontFamily: 'Playfair Display, serif' }}>Browse & Book</span>
                  <ArrowRight className="h-5 w-5 text-primary group-hover:translate-x-1 transition-transform" />
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground mb-4">
                  Explore our exclusive fleet of luxury vehicles and book your next extraordinary experience.
                </p>
                <Link href="/member">
                  <Button className="bg-gradient-gold text-infinity-black hover:gold-glow">
                    Member Portal
                  </Button>
                </Link>
              </CardContent>
            </Card>

            {/* Owner Dashboard */}
            {(user?.userType === 'owner' || user?.userType === 'both') && (
              <Card className="glass-card hover-lift group">
                <CardHeader>
                  <CardTitle className="flex items-center justify-between">
                    <span style={{ fontFamily: 'Playfair Display, serif' }}>Owner Dashboard</span>
                    <ArrowRight className="h-5 w-5 text-primary group-hover:translate-x-1 transition-transform" />
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground mb-4">
                    Manage your vehicles, track earnings, and monitor your fleet performance.
                  </p>
                  <Link href="/owner">
                    <Button variant="outline" className="border-primary text-primary hover:bg-primary hover:text-primary-foreground">
                      Owner Dashboard
                    </Button>
                  </Link>
                </CardContent>
              </Card>
            )}

            {/* Become an Owner */}
            {user?.userType === 'member' && (
              <Card className="glass-card hover-lift group">
                <CardHeader>
                  <CardTitle className="flex items-center justify-between">
                    <span style={{ fontFamily: 'Playfair Display, serif' }}>Become an Owner</span>
                    <ArrowRight className="h-5 w-5 text-primary group-hover:translate-x-1 transition-transform" />
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground mb-4">
                    Share your luxury vehicle with our exclusive community and earn rewards.
                  </p>
                  <Link href="/owner">
                    <Button variant="outline" className="border-primary text-primary hover:bg-primary hover:text-primary-foreground">
                      List Your Vehicle
                    </Button>
                  </Link>
                </CardContent>
              </Card>
            )}
          </div>

          {/* Recent Vehicles */}
          {recentVehicles.length > 0 && (
            <div>
              <div className="flex items-center justify-between mb-8">
                <h2 className="text-3xl font-bold" style={{ fontFamily: 'Playfair Display, serif' }}>
                  Featured <span className="metallic-text">Vehicles</span>
                </h2>
                <Link href="/member">
                  <Button variant="outline" className="border-primary text-primary hover:bg-primary hover:text-primary-foreground">
                    View All
                  </Button>
                </Link>
              </div>

              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {recentVehicles.map((vehicle) => (
                  <Card key={vehicle.id} className="glass-card hover-lift overflow-hidden">
                    <div className="relative">
                      <img 
                        src={vehicle.images?.[0] || "https://images.unsplash.com/photo-1544636331-e26879cd4d9b?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=400"}
                        alt={`${vehicle.make} ${vehicle.model}`}
                        className="w-full h-48 object-cover"
                      />
                      <Badge className="absolute top-4 right-4 bg-primary/20 text-primary">
                        {vehicle.category.charAt(0).toUpperCase() + vehicle.category.slice(1)}
                      </Badge>
                    </div>
                    <CardContent className="p-6">
                      <h3 className="text-xl font-bold mb-2" style={{ fontFamily: 'Playfair Display, serif' }}>
                        {vehicle.make} {vehicle.model}
                      </h3>
                      <p className="text-muted-foreground mb-4">{vehicle.location}</p>
                      <div className="flex items-center justify-between">
                        <span className="text-sm text-muted-foreground">
                          ${Number(vehicle.dailyRate).toFixed(0)}/day
                        </span>
                        <Link href="/member">
                          <Button size="sm" className="bg-infinity-charcoal hover:bg-primary hover:text-primary-foreground">
                            View Details
                          </Button>
                        </Link>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
