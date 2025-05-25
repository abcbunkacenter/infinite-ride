import { useState } from "react";
import { useAuth } from "@/hooks/useAuth";
import { Navigation } from "@/components/navigation";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Calendar } from "@/components/ui/calendar";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { VehicleCard } from "@/components/vehicle-card";
import { Badge } from "@/components/ui/badge";
import { useQuery, useMutation } from "@tanstack/react-query";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { insertBookingSchema } from "@shared/schema";
import { apiRequest, queryClient } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";
import { Car, Search, Filter, Calendar as CalendarIcon, MapPin, Star, Award } from "lucide-react";
import type { Vehicle, Booking } from "@shared/schema";
import { z } from "zod";
import { format } from "date-fns";

const bookingFormSchema = insertBookingSchema.extend({
  startDate: z.date(),
  endDate: z.date(),
});

export default function MemberPortal() {
  const { user } = useAuth();
  const { toast } = useToast();
  const [selectedVehicle, setSelectedVehicle] = useState<Vehicle | null>(null);
  const [isBookingModalOpen, setIsBookingModalOpen] = useState(false);
  const [isDetailsModalOpen, setIsDetailsModalOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const [categoryFilter, setCategoryFilter] = useState<string>("all");
  const [locationFilter, setLocationFilter] = useState("");

  const { data: vehicles = [] } = useQuery<Vehicle[]>({
    queryKey: ["/api/vehicles"],
  });

  const { data: myBookings = [] } = useQuery<Booking[]>({
    queryKey: ["/api/bookings/mine"],
  });

  const { data: userPoints } = useQuery({
    queryKey: ["/api/points"],
  });

  const form = useForm<z.infer<typeof bookingFormSchema>>({
    resolver: zodResolver(bookingFormSchema),
    defaultValues: {
      vehicleId: 0,
      startDate: new Date(),
      endDate: new Date(),
      totalAmount: "0",
      status: "pending",
      notes: "",
    },
  });

  const bookingMutation = useMutation({
    mutationFn: (data: any) => apiRequest("POST", "/api/bookings", data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/bookings/mine"] });
      toast({
        title: "Booking Submitted",
        description: "Your booking request has been submitted for approval.",
      });
      setIsBookingModalOpen(false);
      form.reset();
    },
    onError: (error) => {
      toast({
        title: "Booking Failed",
        description: "Failed to submit booking. Please try again.",
        variant: "destructive",
      });
    },
  });

  const filteredVehicles = vehicles.filter((vehicle) => {
    const matchesSearch = vehicle.make.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         vehicle.model.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         vehicle.location.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = categoryFilter === "all" || vehicle.category === categoryFilter;
    const matchesLocation = !locationFilter || vehicle.location.toLowerCase().includes(locationFilter.toLowerCase());
    
    return matchesSearch && matchesCategory && matchesLocation;
  });

  const handleBookVehicle = (vehicle: Vehicle) => {
    setSelectedVehicle(vehicle);
    form.setValue("vehicleId", vehicle.id);
    setIsBookingModalOpen(true);
  };

  const handleViewDetails = (vehicle: Vehicle) => {
    setSelectedVehicle(vehicle);
    setIsDetailsModalOpen(true);
  };

  const onSubmitBooking = (data: z.infer<typeof bookingFormSchema>) => {
    if (!selectedVehicle) return;
    
    const days = Math.ceil((data.endDate.getTime() - data.startDate.getTime()) / (1000 * 60 * 60 * 24));
    const totalAmount = days * Number(selectedVehicle.dailyRate);
    
    const bookingData = {
      vehicleId: selectedVehicle.id,
      startDate: data.startDate.toISOString(),
      endDate: data.endDate.toISOString(),
      totalAmount: totalAmount.toString(),
      notes: data.notes,
    };
    
    bookingMutation.mutate(bookingData);
  };

  const activeBookings = myBookings.filter(booking => 
    booking.status === 'confirmed' || booking.status === 'active'
  ).length;

  const completedTrips = myBookings.filter(booking => 
    booking.status === 'completed'
  ).length;

  return (
    <div className="min-h-screen bg-infinity-black text-white">
      <Navigation />
      
      <div className="pt-20 pb-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Header */}
          <div className="mb-8">
            <h1 className="text-4xl font-bold mb-2" style={{ fontFamily: 'Playfair Display, serif' }}>
              Member <span className="metallic-text">Portal</span>
            </h1>
            <p className="text-muted-foreground">Discover and book extraordinary vehicles</p>
          </div>

          {/* Member Stats */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
            <Card className="glass-card">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground">Infinity Points</p>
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
                    <p className="text-sm text-muted-foreground">Active Bookings</p>
                    <p className="text-2xl font-bold">{activeBookings}</p>
                  </div>
                  <CalendarIcon className="h-8 w-8 text-primary" />
                </div>
              </CardContent>
            </Card>

            <Card className="glass-card">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground">Completed Trips</p>
                    <p className="text-2xl font-bold">{completedTrips}</p>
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
                  <Star className="h-8 w-8 text-primary" />
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Search and Filters */}
          <Card className="glass-card mb-8">
            <CardContent className="p-6">
              <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                  <Input
                    placeholder="Search vehicles..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="pl-10 bg-infinity-charcoal border-primary/30"
                  />
                </div>
                
                <Select value={categoryFilter} onValueChange={setCategoryFilter}>
                  <SelectTrigger className="bg-infinity-charcoal border-primary/30">
                    <SelectValue placeholder="Category" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Categories</SelectItem>
                    <SelectItem value="luxury">Luxury</SelectItem>
                    <SelectItem value="sports">Sports</SelectItem>
                    <SelectItem value="exotic">Exotic</SelectItem>
                    <SelectItem value="premium">Premium</SelectItem>
                  </SelectContent>
                </Select>
                
                <div className="relative">
                  <MapPin className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                  <Input
                    placeholder="Location..."
                    value={locationFilter}
                    onChange={(e) => setLocationFilter(e.target.value)}
                    className="pl-10 bg-infinity-charcoal border-primary/30"
                  />
                </div>
                
                <Button 
                  onClick={() => {
                    setSearchTerm("");
                    setCategoryFilter("all");
                    setLocationFilter("");
                  }}
                  variant="outline"
                  className="border-primary/30 text-primary hover:bg-primary hover:text-primary-foreground"
                >
                  <Filter className="h-4 w-4 mr-2" />
                  Clear Filters
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* Vehicle Grid */}
          <div className="mb-8">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-bold" style={{ fontFamily: 'Playfair Display, serif' }}>
                Available <span className="metallic-text">Vehicles</span>
              </h2>
              <p className="text-muted-foreground">
                {filteredVehicles.length} vehicle{filteredVehicles.length !== 1 ? 's' : ''} available
              </p>
            </div>
            
            {filteredVehicles.length === 0 ? (
              <Card className="glass-card">
                <CardContent className="p-12 text-center">
                  <Car className="h-16 w-16 text-muted-foreground mx-auto mb-4" />
                  <h3 className="text-xl font-semibold mb-2">No vehicles found</h3>
                  <p className="text-muted-foreground mb-6">
                    Try adjusting your search criteria or filters.
                  </p>
                  <Button 
                    onClick={() => {
                      setSearchTerm("");
                      setCategoryFilter("all");
                      setLocationFilter("");
                    }}
                    variant="outline"
                    className="border-primary text-primary hover:bg-primary hover:text-primary-foreground"
                  >
                    Clear All Filters
                  </Button>
                </CardContent>
              </Card>
            ) : (
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredVehicles.map((vehicle) => (
                  <VehicleCard
                    key={vehicle.id}
                    vehicle={vehicle}
                    onViewDetails={handleViewDetails}
                    onBook={handleBookVehicle}
                  />
                ))}
              </div>
            )}
          </div>

          {/* My Bookings */}
          <div>
            <h2 className="text-2xl font-bold mb-6" style={{ fontFamily: 'Playfair Display, serif' }}>
              My <span className="metallic-text">Bookings</span>
            </h2>
            
            {myBookings.length === 0 ? (
              <Card className="glass-card">
                <CardContent className="p-8 text-center">
                  <CalendarIcon className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                  <h3 className="text-lg font-semibold mb-2">No bookings yet</h3>
                  <p className="text-muted-foreground">
                    Start exploring our fleet and book your first extraordinary experience.
                  </p>
                </CardContent>
              </Card>
            ) : (
              <Card className="glass-card">
                <CardContent className="p-6">
                  <div className="space-y-4">
                    {myBookings.slice(0, 5).map((booking) => (
                      <div key={booking.id} className="flex items-center justify-between p-4 bg-infinity-charcoal rounded-lg">
                        <div>
                          <h4 className="font-semibold">Booking #{booking.id}</h4>
                          <p className="text-sm text-muted-foreground">
                            {new Date(booking.startDate).toLocaleDateString()} - {new Date(booking.endDate).toLocaleDateString()}
                          </p>
                        </div>
                        <div className="text-right">
                          <p className="font-semibold">${Number(booking.totalAmount).toFixed(0)}</p>
                          <Badge 
                            className={`${
                              booking.status === 'completed' ? 'bg-green-500/20 text-green-400' :
                              booking.status === 'confirmed' ? 'bg-blue-500/20 text-blue-400' :
                              booking.status === 'active' ? 'bg-yellow-500/20 text-yellow-400' :
                              booking.status === 'pending' ? 'bg-orange-500/20 text-orange-400' :
                              'bg-red-500/20 text-red-400'
                            }`}
                          >
                            {booking.status}
                          </Badge>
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

      {/* Vehicle Details Modal */}
      <Dialog open={isDetailsModalOpen} onOpenChange={setIsDetailsModalOpen}>
        <DialogContent className="max-w-4xl bg-infinity-black border border-primary/20 max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="text-2xl metallic-text" style={{ fontFamily: 'Playfair Display, serif' }}>
              {selectedVehicle?.make} {selectedVehicle?.model}
            </DialogTitle>
          </DialogHeader>
          
          {selectedVehicle && (
            <div className="space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <img 
                    src={selectedVehicle.images?.[0] || "https://images.unsplash.com/photo-1544636331-e26879cd4d9b?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=400"}
                    alt={`${selectedVehicle.make} ${selectedVehicle.model}`}
                    className="w-full h-64 object-cover rounded-lg"
                  />
                </div>
                
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <Badge className="bg-primary/20 text-primary">
                      {selectedVehicle.category.charAt(0).toUpperCase() + selectedVehicle.category.slice(1)}
                    </Badge>
                    <div className="text-right">
                      <p className="text-2xl font-bold">${Number(selectedVehicle.dailyRate).toFixed(0)}</p>
                      <p className="text-sm text-muted-foreground">per day</p>
                    </div>
                  </div>
                  
                  <div className="space-y-2">
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Year:</span>
                      <span>{selectedVehicle.year}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Color:</span>
                      <span className="capitalize">{selectedVehicle.color}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Location:</span>
                      <span>{selectedVehicle.location}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Rating:</span>
                      <div className="flex items-center">
                        <Star className="h-4 w-4 text-primary fill-current mr-1" />
                        <span>{Number(selectedVehicle.rating || 0).toFixed(1)}</span>
                      </div>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Total Trips:</span>
                      <span>{selectedVehicle.totalTrips}</span>
                    </div>
                  </div>
                </div>
              </div>
              
              {selectedVehicle.description && (
                <div>
                  <h3 className="font-semibold mb-2">Description</h3>
                  <p className="text-muted-foreground">{selectedVehicle.description}</p>
                </div>
              )}
              
              {selectedVehicle.features && selectedVehicle.features.length > 0 && (
                <div>
                  <h3 className="font-semibold mb-2">Features</h3>
                  <div className="flex flex-wrap gap-2">
                    {selectedVehicle.features.map((feature, index) => (
                      <Badge key={index} variant="secondary">
                        {feature}
                      </Badge>
                    ))}
                  </div>
                </div>
              )}
              
              <div className="flex gap-4">
                <Button 
                  onClick={() => {
                    setIsDetailsModalOpen(false);
                    handleBookVehicle(selectedVehicle);
                  }}
                  className="flex-1 bg-gradient-gold text-infinity-black hover:gold-glow"
                  disabled={!selectedVehicle.isAvailable}
                >
                  {selectedVehicle.isAvailable ? 'Book Now' : 'Unavailable'}
                </Button>
                <Button 
                  variant="outline"
                  onClick={() => setIsDetailsModalOpen(false)}
                  className="border-primary/30"
                >
                  Close
                </Button>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>

      {/* Booking Modal */}
      <Dialog open={isBookingModalOpen} onOpenChange={setIsBookingModalOpen}>
        <DialogContent className="max-w-2xl bg-infinity-black border border-primary/20">
          <DialogHeader>
            <DialogTitle className="text-2xl metallic-text" style={{ fontFamily: 'Playfair Display, serif' }}>
              Book {selectedVehicle?.make} {selectedVehicle?.model}
            </DialogTitle>
          </DialogHeader>
          
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmitBooking)} className="space-y-6">
              <div className="grid grid-cols-2 gap-4">
                <FormField
                  control={form.control}
                  name="startDate"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Start Date</FormLabel>
                      <FormControl>
                        <Input
                          type="date"
                          value={field.value ? format(field.value, 'yyyy-MM-dd') : ''}
                          onChange={(e) => field.onChange(new Date(e.target.value))}
                          className="bg-infinity-charcoal border-primary/30"
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                
                <FormField
                  control={form.control}
                  name="endDate"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>End Date</FormLabel>
                      <FormControl>
                        <Input
                          type="date"
                          value={field.value ? format(field.value, 'yyyy-MM-dd') : ''}
                          onChange={(e) => field.onChange(new Date(e.target.value))}
                          className="bg-infinity-charcoal border-primary/30"
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>
              
              <FormField
                control={form.control}
                name="notes"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Special Requests (Optional)</FormLabel>
                    <FormControl>
                      <Textarea 
                        {...field} 
                        placeholder="Any special requests or notes for the owner..."
                        className="bg-infinity-charcoal border-primary/30"
                        rows={3}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              
              {selectedVehicle && (
                <div className="p-4 bg-infinity-charcoal rounded-lg">
                  <h3 className="font-semibold mb-2">Booking Summary</h3>
                  <div className="space-y-1 text-sm">
                    <div className="flex justify-between">
                      <span>Daily Rate:</span>
                      <span>${Number(selectedVehicle.dailyRate).toFixed(0)}</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Duration:</span>
                      <span>
                        {form.watch('startDate') && form.watch('endDate') 
                          ? Math.ceil((form.watch('endDate').getTime() - form.watch('startDate').getTime()) / (1000 * 60 * 60 * 24))
                          : 1} day(s)
                      </span>
                    </div>
                    <div className="flex justify-between font-semibold text-primary border-t border-primary/30 pt-2">
                      <span>Total:</span>
                      <span>
                        ${form.watch('startDate') && form.watch('endDate') 
                          ? (Math.ceil((form.watch('endDate').getTime() - form.watch('startDate').getTime()) / (1000 * 60 * 60 * 24)) * Number(selectedVehicle.dailyRate)).toFixed(0)
                          : Number(selectedVehicle.dailyRate).toFixed(0)}
                      </span>
                    </div>
                  </div>
                </div>
              )}
              
              <div className="flex gap-4">
                <Button 
                  type="button" 
                  variant="outline" 
                  onClick={() => setIsBookingModalOpen(false)}
                  className="flex-1"
                >
                  Cancel
                </Button>
                <Button 
                  type="submit" 
                  disabled={bookingMutation.isPending}
                  className="flex-1 bg-gradient-gold text-infinity-black hover:gold-glow"
                >
                  {bookingMutation.isPending ? "Submitting..." : "Submit Booking"}
                </Button>
              </div>
            </form>
          </Form>
        </DialogContent>
      </Dialog>
    </div>
  );
}
