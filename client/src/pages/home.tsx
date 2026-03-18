import { useAuth } from "@/hooks/useAuth";
import { Navigation } from "@/components/navigation";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { useQuery } from "@tanstack/react-query";
import { Link } from "wouter";
import { Car, Users, TrendingUp, Award, ArrowRight } from "lucide-react";
import type { Vehicle } from "@shared/schema";
import { T, useT } from "@/components/T";

export default function Home() {
  const { user } = useAuth();
  const t = useT();
  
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
              <T id="home_welcome" /> <span className="metallic-text">{user?.firstName || t("home_member_default")}</span>
            </h1>
            <p className="text-xl text-muted-foreground">
              <T id="home_subtitle" />
            </p>
          </div>

          {/* Quick Stats */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-12">
            <Card className="glass-card">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground"><T id="home_points" /></p>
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
                    <p className="text-sm text-muted-foreground"><T id="home_available_vehicles" /></p>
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
                    <p className="text-sm text-muted-foreground"><T id="home_member_tier" /></p>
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
                    <p className="text-sm text-muted-foreground"><T id="home_community" /></p>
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
                  <span style={{ fontFamily: 'Playfair Display, serif' }}><T id="home_browse_book" /></span>
                  <ArrowRight className="h-5 w-5 text-primary group-hover:translate-x-1 transition-transform" />
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground mb-4">
                  <T id="home_browse_book_desc" />
                </p>
                <Link href="/member">
                  <Button className="bg-gradient-gold text-infinity-black hover:gold-glow">
                    <T id="nav_member_portal" />
                  </Button>
                </Link>
              </CardContent>
            </Card>

            {/* Owner Dashboard */}
            {(user?.userType === 'owner' || user?.userType === 'both') && (
              <Card className="glass-card hover-lift group">
                <CardHeader>
                  <CardTitle className="flex items-center justify-between">
                    <span style={{ fontFamily: 'Playfair Display, serif' }}><T id="home_owner_dashboard" /></span>
                    <ArrowRight className="h-5 w-5 text-primary group-hover:translate-x-1 transition-transform" />
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground mb-4">
                    <T id="home_owner_dashboard_desc" />
                  </p>
                  <Link href="/owner">
                    <Button variant="outline" className="border-primary text-primary hover:bg-primary hover:text-primary-foreground">
                      <T id="nav_owner_dashboard" />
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
                    <span style={{ fontFamily: 'Playfair Display, serif' }}><T id="home_become_owner" /></span>
                    <ArrowRight className="h-5 w-5 text-primary group-hover:translate-x-1 transition-transform" />
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground mb-4">
                    <T id="home_become_owner_desc" />
                  </p>
                  <Link href="/owner">
                    <Button variant="outline" className="border-primary text-primary hover:bg-primary hover:text-primary-foreground">
                      <T id="home_list_vehicle" />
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
                  <T id="home_featured_vehicles" /> <span className="metallic-text"><T id="home_featured_vehicles_accent" /></span>
                </h2>
                <Link href="/member">
                  <Button variant="outline" className="border-primary text-primary hover:bg-primary hover:text-primary-foreground">
                    <T id="home_view_all" />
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
                        {(() => {
                          const catMap: Record<string, "vehicle_category_luxury" | "vehicle_category_sports" | "vehicle_category_exotic" | "vehicle_category_premium"> = {
                            luxury: "vehicle_category_luxury",
                            sports: "vehicle_category_sports",
                            exotic: "vehicle_category_exotic",
                            premium: "vehicle_category_premium",
                          };
                          const catKey = catMap[vehicle.category];
                          return catKey ? <T id={catKey} /> : vehicle.category;
                        })()}
                      </Badge>
                    </div>
                    <CardContent className="p-6">
                      <h3 className="text-xl font-bold mb-2" style={{ fontFamily: 'Playfair Display, serif' }}>
                        {vehicle.make} {vehicle.model}
                      </h3>
                      <p className="text-muted-foreground mb-4">{vehicle.location}</p>
                      <div className="flex items-center justify-between">
                        <span className="text-sm text-muted-foreground">
                          ¥{Number(vehicle.dailyRate).toFixed(0)}<T id="home_per_day" />
                        </span>
                        <Link href="/member">
                          <Button size="sm" className="bg-infinity-charcoal hover:bg-primary hover:text-primary-foreground">
                            <T id="home_view_details" />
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
