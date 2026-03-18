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
import type { Vehicle, Booking, InsertBooking } from "@shared/schema";
import { z } from "zod";
import { format } from "date-fns";
import { T, useT } from "@/components/T";

const bookingFormSchema = insertBookingSchema.extend({
  startDate: z.date(),
  endDate: z.date(),
});

export default function MemberPortal() {
  const { user } = useAuth();
  const { toast } = useToast();
  const t = useT();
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
    mutationFn: (data: InsertBooking) => apiRequest("POST", "/api/bookings", data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/bookings/mine"] });
      toast({
        title: t("member_booking_toast_title"),
        description: t("member_booking_toast_desc"),
      });
      setIsBookingModalOpen(false);
      form.reset();
    },
    onError: (error) => {
      toast({
        title: t("member_booking_error_title"),
        description: t("member_booking_error_desc"),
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
              <T id="member_portal_title" /> <span className="metallic-text"><T id="member_portal_title_accent" /></span>
            </h1>
            <p className="text-muted-foreground"><T id="member_portal_subtitle" /></p>
          </div>

          {/* Member Stats */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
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
                    <p className="text-sm text-muted-foreground"><T id="member_active_bookings" /></p>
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
                    <p className="text-sm text-muted-foreground"><T id="member_completed_trips" /></p>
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
                    <p className="text-sm text-muted-foreground"><T id="home_member_tier" /></p>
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
                    placeholder={t("member_search_placeholder")}
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="pl-10 bg-infinity-charcoal border-primary/30"
                  />
                </div>
                
                <Select value={categoryFilter} onValueChange={setCategoryFilter}>
                  <SelectTrigger className="bg-infinity-charcoal border-primary/30">
                    <SelectValue placeholder={t("member_filter_all")} />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all"><T id="member_filter_all" /></SelectItem>
                    <SelectItem value="luxury"><T id="member_filter_luxury" /></SelectItem>
                    <SelectItem value="sports"><T id="member_filter_sports" /></SelectItem>
                    <SelectItem value="exotic"><T id="member_filter_exotic" /></SelectItem>
                    <SelectItem value="premium"><T id="member_filter_premium" /></SelectItem>
                  </SelectContent>
                </Select>
                
                <div className="relative">
                  <MapPin className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                  <Input
                    placeholder={t("member_location_placeholder")}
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
                  <T id="member_clear_filters" />
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* Vehicle Grid */}
          <div className="mb-8">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-bold" style={{ fontFamily: 'Playfair Display, serif' }}>
                <T id="member_available_title" /> <span className="metallic-text"><T id="member_available_title_accent" /></span>
              </h2>
            </div>
            
            {filteredVehicles.length === 0 ? (
              <Card className="glass-card">
                <CardContent className="p-12 text-center">
                  <Car className="h-16 w-16 text-muted-foreground mx-auto mb-4" />
                  <h3 className="text-xl font-semibold mb-2"><T id="member_no_vehicles" /></h3>
                  <Button 
                    onClick={() => {
                      setSearchTerm("");
                      setCategoryFilter("all");
                      setLocationFilter("");
                    }}
                    variant="outline"
                    className="border-primary text-primary hover:bg-primary hover:text-primary-foreground"
                  >
                    <T id="member_clear_filters" />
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
              <T id="member_my_bookings_title" /> <span className="metallic-text"><T id="member_my_bookings_accent" /></span>
            </h2>
            
            {myBookings.length === 0 ? (
              <Card className="glass-card">
                <CardContent className="p-8 text-center">
                  <CalendarIcon className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                  <h3 className="text-lg font-semibold mb-2"><T id="member_no_bookings" /></h3>
                </CardContent>
              </Card>
            ) : (
              <Card className="glass-card">
                <CardContent className="p-6">
                  <div className="space-y-4">
                    {myBookings.slice(0, 5).map((booking) => (
                      <div key={booking.id} className="flex items-center justify-between p-4 bg-infinity-charcoal rounded-lg">
                        <div>
                          <h4 className="font-semibold"><T id="member_booking_id_prefix" />{booking.id}</h4>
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
                            {booking.status === 'pending' ? t("member_status_pending") :
                           booking.status === 'confirmed' ? t("member_status_confirmed") :
                           booking.status === 'active' ? t("member_status_active") :
                           booking.status === 'completed' ? t("member_status_completed") :
                           t("member_status_cancelled")}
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
                      {(() => {
                        const catMap: Record<string, "vehicle_category_luxury" | "vehicle_category_sports" | "vehicle_category_exotic" | "vehicle_category_premium"> = {
                          luxury: "vehicle_category_luxury",
                          sports: "vehicle_category_sports",
                          exotic: "vehicle_category_exotic",
                          premium: "vehicle_category_premium",
                        };
                        const catKey = catMap[selectedVehicle.category];
                        return catKey ? <T id={catKey} /> : selectedVehicle.category;
                      })()}
                    </Badge>
                    <div className="text-right">
                      <p className="text-2xl font-bold">${Number(selectedVehicle.dailyRate).toFixed(0)}</p>
                      <p className="text-sm text-muted-foreground"><T id="member_per_day" /></p>
                    </div>
                  </div>
                  
                  <div className="space-y-2">
                    <div className="flex justify-between">
                      <span className="text-muted-foreground"><T id="member_year" /></span>
                      <span>{selectedVehicle.year}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground"><T id="member_color" /></span>
                      <span className="capitalize">{selectedVehicle.color}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground"><T id="member_location_label" /></span>
                      <span>{selectedVehicle.location}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground"><T id="member_rating" /></span>
                      <div className="flex items-center">
                        <Star className="h-4 w-4 text-primary fill-current mr-1" />
                        <span>{Number(selectedVehicle.rating || 0).toFixed(1)}</span>
                      </div>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground"><T id="member_total_trips" /></span>
                      <span>{selectedVehicle.totalTrips}</span>
                    </div>
                  </div>
                </div>
              </div>
              
              {selectedVehicle.description && (
                <div>
                  <h3 className="font-semibold mb-2"><T id="member_description" /></h3>
                  <p className="text-muted-foreground">{selectedVehicle.description}</p>
                </div>
              )}
              
              {selectedVehicle.features && selectedVehicle.features.length > 0 && (
                <div>
                  <h3 className="font-semibold mb-2"><T id="member_features" /></h3>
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
                  {selectedVehicle.isAvailable ? <T id="member_book_now" /> : <T id="member_unavailable" />}
                </Button>
                <Button 
                  variant="outline"
                  onClick={() => setIsDetailsModalOpen(false)}
                  className="border-primary/30"
                >
                  <T id="member_close" />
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
              <T id="member_booking_modal_book" /> {selectedVehicle?.make} {selectedVehicle?.model}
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
                      <FormLabel><T id="member_booking_start_date" /></FormLabel>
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
                      <FormLabel><T id="member_booking_end_date" /></FormLabel>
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
                    <FormLabel><T id="member_booking_notes" /></FormLabel>
                    <FormControl>
                      <Textarea 
                        {...field} 
                        placeholder={t("member_booking_notes")}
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
                  <h3 className="font-semibold mb-2"><T id="member_booking_summary" /></h3>
                  <div className="space-y-1 text-sm">
                    <div className="flex justify-between">
                      <span><T id="member_daily_rate" /></span>
                      <span>${Number(selectedVehicle.dailyRate).toFixed(0)}</span>
                    </div>
                    <div className="flex justify-between">
                      <span><T id="member_duration_days" /></span>
                      <span>
                        {form.watch('startDate') && form.watch('endDate') 
                          ? Math.ceil((form.watch('endDate').getTime() - form.watch('startDate').getTime()) / (1000 * 60 * 60 * 24))
                          : 1} <T id="member_days_unit" />
                      </span>
                    </div>
                    <div className="flex justify-between font-semibold text-primary border-t border-primary/30 pt-2">
                      <span><T id="member_total_amount" /></span>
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
                  <T id="member_booking_cancel" />
                </Button>
                <Button 
                  type="submit" 
                  disabled={bookingMutation.isPending}
                  className="flex-1 bg-gradient-gold text-infinity-black hover:gold-glow"
                >
                  {bookingMutation.isPending ? <T id="member_booking_submitting" /> : <T id="member_booking_submit" />}
                </Button>
              </div>
            </form>
          </Form>
        </DialogContent>
      </Dialog>
    </div>
  );
}
