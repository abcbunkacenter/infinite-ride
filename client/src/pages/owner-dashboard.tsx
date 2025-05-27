import { useState } from "react";
import { useAuth } from "@/hooks/useAuth";
import { Navigation } from "@/components/navigation";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { VehicleCard } from "@/components/vehicle-card";
import { useQuery, useMutation } from "@tanstack/react-query";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { insertVehicleSchema } from "@shared/schema";
import { apiRequest, queryClient } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";
import { Car, DollarSign, TrendingUp, Calendar, Plus } from "lucide-react";
import type { Vehicle, Booking } from "@shared/schema";
import { z } from "zod";

const vehicleFormSchema = insertVehicleSchema.extend({
  features: z.string().transform((val) => val.split(',').map(s => s.trim()).filter(Boolean)),
  images: z.string().transform((val) => val.split(',').map(s => s.trim()).filter(Boolean)),
});

export default function OwnerDashboard() {
  const { user } = useAuth();
  const { toast } = useToast();
  const [isAddVehicleOpen, setIsAddVehicleOpen] = useState(false);

  const { data: vehicles = [] } = useQuery<Vehicle[]>({
    queryKey: ["/api/vehicles/mine"],
  });

  const { data: bookings = [] } = useQuery<Booking[]>({
    queryKey: ["/api/bookings/owner"],
  });

  const { data: userPoints } = useQuery({
    queryKey: ["/api/points"],
  });

  const form = useForm<z.infer<typeof vehicleFormSchema>>({
    resolver: zodResolver(vehicleFormSchema),
    defaultValues: {
      vin: "",
      make: "",
      model: "",
      year: new Date().getFullYear(),
      color: "",
      category: "luxury",
      description: "",
      features: "",
      images: "",
      dailyRate: "0",
      location: "",
      isAvailable: true,
      isActive: true,
    },
  });

  const addVehicleMutation = useMutation({
    mutationFn: (data: any) => apiRequest("POST", "/api/vehicles", data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/vehicles/mine"] });
      toast({
        title: "Success",
        description: "Vehicle added successfully!",
      });
      setIsAddVehicleOpen(false);
      form.reset();
    },
    onError: (error) => {
      toast({
        title: "Error",
        description: "Failed to add vehicle. Please try again.",
        variant: "destructive",
      });
    },
  });

  const onSubmit = (data: z.infer<typeof vehicleFormSchema>) => {
    const transformedData = {
      ...data,
      dailyRate: parseFloat(data.dailyRate),
      features: typeof data.features === 'string' 
        ? data.features.split(',').map(s => s.trim()).filter(Boolean)
        : data.features,
      images: typeof data.images === 'string'
        ? data.images.split(',').map(s => s.trim()).filter(Boolean)
        : data.images,
    };
    addVehicleMutation.mutate(transformedData);
  };

  // Check if user can be an owner
  if (user && user.userType === 'member') {
    return (
      <div className="min-h-screen bg-infinity-black text-white">
        <Navigation />
        <div className="pt-20 pb-12">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h1 className="text-4xl font-bold mb-6" style={{ fontFamily: 'Playfair Display, serif' }}>
              Become a <span className="metallic-text">Vehicle Owner</span>
            </h1>
            <p className="text-xl text-muted-foreground mb-8">
              Share your luxury vehicle with our exclusive community and start earning rewards.
            </p>
            <Button 
              onClick={() => {
                // Update user type to both
                apiRequest("PATCH", "/api/user/type", { userType: "both" })
                  .then(() => {
                    queryClient.invalidateQueries({ queryKey: ["/api/auth/user"] });
                    toast({
                      title: "Welcome to the Owner Program!",
                      description: "You can now list your vehicles.",
                    });
                  });
              }}
              className="bg-gradient-gold text-infinity-black hover:gold-glow px-8 py-3"
            >
              Join as Owner
            </Button>
          </div>
        </div>
      </div>
    );
  }

  const totalEarnings = bookings
    .filter(booking => booking.status === 'completed')
    .reduce((sum, booking) => sum + Number(booking.totalAmount), 0);

  const activeBookings = bookings.filter(booking => 
    booking.status === 'confirmed' || booking.status === 'active'
  ).length;

  return (
    <div className="min-h-screen bg-infinity-black text-white">
      <Navigation />
      
      <div className="pt-20 pb-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Header */}
          <div className="flex items-center justify-between mb-8">
            <div>
              <h1 className="text-4xl font-bold mb-2" style={{ fontFamily: 'Playfair Display, serif' }}>
                Owner <span className="metallic-text">Dashboard</span>
              </h1>
              <p className="text-muted-foreground">Manage your fleet and track performance</p>
            </div>
            
            <Dialog open={isAddVehicleOpen} onOpenChange={setIsAddVehicleOpen}>
              <DialogTrigger asChild>
                <Button className="bg-gradient-gold text-infinity-black hover:gold-glow">
                  <Plus className="mr-2 h-4 w-4" />
                  Add Vehicle
                </Button>
              </DialogTrigger>
              <DialogContent className="max-w-2xl bg-infinity-black border border-primary/20 max-h-[90vh] overflow-y-auto">
                <DialogHeader>
                  <DialogTitle className="text-2xl metallic-text" style={{ fontFamily: 'Playfair Display, serif' }}>
                    Add New Vehicle
                  </DialogTitle>
                </DialogHeader>
                
                <Form {...form}>
                  <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
                    <FormField
                      control={form.control}
                      name="vin"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>VIN番号</FormLabel>
                          <FormControl>
                            <Input 
                              {...field} 
                              placeholder="17桁のVIN番号を入力"
                              maxLength={17}
                              className="bg-infinity-charcoal border-primary/30 font-mono" 
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    
                    <div className="grid grid-cols-2 gap-4">
                      <FormField
                        control={form.control}
                        name="make"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>メーカー</FormLabel>
                            <FormControl>
                              <Input {...field} className="bg-infinity-charcoal border-primary/30" />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                      
                      <FormField
                        control={form.control}
                        name="model"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>モデル</FormLabel>
                            <FormControl>
                              <Input {...field} className="bg-infinity-charcoal border-primary/30" />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                    </div>
                    
                    <div className="grid grid-cols-3 gap-4">
                      <FormField
                        control={form.control}
                        name="year"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Year</FormLabel>
                            <FormControl>
                              <Input 
                                type="number" 
                                {...field} 
                                onChange={(e) => field.onChange(parseInt(e.target.value))}
                                className="bg-infinity-charcoal border-primary/30" 
                              />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                      
                      <FormField
                        control={form.control}
                        name="color"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Color</FormLabel>
                            <FormControl>
                              <Input {...field} className="bg-infinity-charcoal border-primary/30" />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                      
                      <FormField
                        control={form.control}
                        name="category"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Category</FormLabel>
                            <Select onValueChange={field.onChange} defaultValue={field.value}>
                              <FormControl>
                                <SelectTrigger className="bg-infinity-charcoal border-primary/30">
                                  <SelectValue />
                                </SelectTrigger>
                              </FormControl>
                              <SelectContent>
                                <SelectItem value="luxury">Luxury</SelectItem>
                                <SelectItem value="sports">Sports</SelectItem>
                                <SelectItem value="exotic">Exotic</SelectItem>
                                <SelectItem value="premium">Premium</SelectItem>
                              </SelectContent>
                            </Select>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                    </div>
                    
                    <div className="grid grid-cols-2 gap-4">
                      <FormField
                        control={form.control}
                        name="dailyRate"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Daily Rate ($)</FormLabel>
                            <FormControl>
                              <Input 
                                type="number" 
                                step="0.01"
                                {...field} 
                                className="bg-infinity-charcoal border-primary/30" 
                              />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                      
                      <FormField
                        control={form.control}
                        name="location"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Location</FormLabel>
                            <FormControl>
                              <Input {...field} className="bg-infinity-charcoal border-primary/30" />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                    </div>
                    
                    <FormField
                      control={form.control}
                      name="description"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Description</FormLabel>
                          <FormControl>
                            <Textarea 
                              {...field} 
                              className="bg-infinity-charcoal border-primary/30"
                              rows={3}
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    
                    <FormField
                      control={form.control}
                      name="features"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Features (comma-separated)</FormLabel>
                          <FormControl>
                            <Input 
                              {...field} 
                              placeholder="GPS, Bluetooth, Leather Seats, etc."
                              className="bg-infinity-charcoal border-primary/30" 
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    
                    <FormField
                      control={form.control}
                      name="images"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Image URLs (comma-separated)</FormLabel>
                          <FormControl>
                            <Textarea 
                              {...field} 
                              placeholder="https://example.com/image1.jpg, https://example.com/image2.jpg"
                              className="bg-infinity-charcoal border-primary/30"
                              rows={2}
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    
                    <div className="flex gap-4 pt-4">
                      <Button 
                        type="button" 
                        variant="outline" 
                        onClick={() => setIsAddVehicleOpen(false)}
                        className="flex-1"
                      >
                        Cancel
                      </Button>
                      <Button 
                        type="submit" 
                        disabled={addVehicleMutation.isPending}
                        className="flex-1 bg-gradient-gold text-infinity-black hover:gold-glow"
                      >
                        {addVehicleMutation.isPending ? "Adding..." : "Add Vehicle"}
                      </Button>
                    </div>
                  </form>
                </Form>
              </DialogContent>
            </Dialog>
          </div>

          {/* Stats Cards */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
            <Card className="glass-card">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground">Total Vehicles</p>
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
                    <p className="text-sm text-muted-foreground">Total Earnings</p>
                    <p className="text-2xl font-bold">${totalEarnings.toLocaleString()}</p>
                  </div>
                  <DollarSign className="h-8 w-8 text-primary" />
                </div>
              </CardContent>
            </Card>

            <Card className="glass-card">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground">Active Bookings</p>
                    <p className="text-2xl font-bold">{activeBookings}</p>
                  </div>
                  <Calendar className="h-8 w-8 text-primary" />
                </div>
              </CardContent>
            </Card>

            <Card className="glass-card">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground">Infinity Points</p>
                    <p className="text-2xl font-bold text-primary">
                      {userPoints?.points?.toLocaleString() || '0'}
                    </p>
                  </div>
                  <TrendingUp className="h-8 w-8 text-primary" />
                </div>
              </CardContent>
            </Card>
          </div>

          {/* My Vehicles */}
          <div className="mb-8">
            <h2 className="text-2xl font-bold mb-6" style={{ fontFamily: 'Playfair Display, serif' }}>
              My <span className="metallic-text">Vehicles</span>
            </h2>
            
            {vehicles.length === 0 ? (
              <Card className="glass-card">
                <CardContent className="p-12 text-center">
                  <Car className="h-16 w-16 text-muted-foreground mx-auto mb-4" />
                  <h3 className="text-xl font-semibold mb-2">No vehicles listed yet</h3>
                  <p className="text-muted-foreground mb-6">
                    Start earning by adding your first luxury vehicle to the platform.
                  </p>
                  <Button 
                    onClick={() => setIsAddVehicleOpen(true)}
                    className="bg-gradient-gold text-infinity-black hover:gold-glow"
                  >
                    Add Your First Vehicle
                  </Button>
                </CardContent>
              </Card>
            ) : (
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {vehicles.map((vehicle) => (
                  <VehicleCard
                    key={vehicle.id}
                    vehicle={vehicle}
                    showOwnerControls={true}
                    onEdit={(vehicle) => {
                      // TODO: Implement edit functionality
                      toast({
                        title: "Coming Soon",
                        description: "Vehicle editing will be available soon.",
                      });
                    }}
                    onViewDetails={(vehicle) => {
                      // TODO: Implement view details
                      toast({
                        title: "Vehicle Details",
                        description: `Viewing details for ${vehicle.make} ${vehicle.model}`,
                      });
                    }}
                  />
                ))}
              </div>
            )}
          </div>

          {/* Recent Bookings */}
          <div>
            <h2 className="text-2xl font-bold mb-6" style={{ fontFamily: 'Playfair Display, serif' }}>
              Recent <span className="metallic-text">Bookings</span>
            </h2>
            
            {bookings.length === 0 ? (
              <Card className="glass-card">
                <CardContent className="p-8 text-center">
                  <Calendar className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                  <h3 className="text-lg font-semibold mb-2">No bookings yet</h3>
                  <p className="text-muted-foreground">
                    Bookings will appear here once members start reserving your vehicles.
                  </p>
                </CardContent>
              </Card>
            ) : (
              <Card className="glass-card">
                <CardContent className="p-6">
                  <div className="space-y-4">
                    {bookings.slice(0, 5).map((booking) => (
                      <div key={booking.id} className="flex items-center justify-between p-4 bg-infinity-charcoal rounded-lg">
                        <div>
                          <h4 className="font-semibold">
                            {(booking as any).vehicleMake} {(booking as any).vehicleModel}
                          </h4>
                          <p className="text-sm text-muted-foreground">
                            {new Date(booking.startDate).toLocaleDateString()} - {new Date(booking.endDate).toLocaleDateString()}
                          </p>
                        </div>
                        <div className="text-right">
                          <p className="font-semibold">${Number(booking.totalAmount).toFixed(0)}</p>
                          <p className={`text-sm capitalize ${
                            booking.status === 'completed' ? 'text-green-400' :
                            booking.status === 'confirmed' ? 'text-blue-400' :
                            booking.status === 'active' ? 'text-yellow-400' :
                            'text-muted-foreground'
                          }`}>
                            {booking.status}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
