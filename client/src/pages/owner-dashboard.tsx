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
import type { Vehicle, Booking, InsertVehicle } from "@shared/schema";
import { z } from "zod";
import { T, useT } from "@/components/T";

type BookingWithVehicle = Booking & { vehicleMake?: string; vehicleModel?: string };

const vehicleFormSchema = insertVehicleSchema.extend({
  features: z.string().transform((val) => val.split(',').map(s => s.trim()).filter(Boolean)),
  images: z.string().transform((val) => val.split(',').map(s => s.trim()).filter(Boolean)),
});

export default function OwnerDashboard() {
  const { user } = useAuth();
  const { toast } = useToast();
  const t = useT();
  const [isAddVehicleOpen, setIsAddVehicleOpen] = useState(false);

  const { data: vehicles = [] } = useQuery<Vehicle[]>({
    queryKey: ["/api/vehicles/mine"],
  });

  const { data: bookings = [] } = useQuery<BookingWithVehicle[]>({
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
    mutationFn: (data: InsertVehicle) => apiRequest("POST", "/api/vehicles", data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/vehicles/mine"] });
      toast({
        title: t("owner_success_title"),
        description: t("owner_success_desc"),
      });
      setIsAddVehicleOpen(false);
      form.reset();
    },
    onError: (error) => {
      toast({
        title: t("owner_error_title"),
        description: t("owner_error_desc"),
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
              <T id="owner_become_title" /> <span className="metallic-text"><T id="owner_become_title_accent" /></span>
            </h1>
            <p className="text-xl text-muted-foreground mb-8">
              <T id="owner_become_desc" />
            </p>
            <Button 
              onClick={() => {
                apiRequest("PATCH", "/api/user/type", { userType: "both" })
                  .then(() => {
                    queryClient.invalidateQueries({ queryKey: ["/api/auth/user"] });
                    toast({
                      title: t("owner_welcome_program_title"),
                      description: t("owner_welcome_program_desc"),
                    });
                  });
              }}
              className="bg-gradient-gold text-infinity-black hover:gold-glow px-8 py-3"
            >
              <T id="owner_join_btn" />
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
                <T id="owner_dashboard_title" /> <span className="metallic-text"><T id="owner_dashboard_title_accent" /></span>
              </h1>
              <p className="text-muted-foreground"><T id="owner_dashboard_subtitle" /></p>
            </div>
            
            <Dialog open={isAddVehicleOpen} onOpenChange={setIsAddVehicleOpen}>
              <DialogTrigger asChild>
                <Button className="bg-gradient-gold text-infinity-black hover:gold-glow">
                  <Plus className="mr-2 h-4 w-4" />
                  <T id="owner_add_vehicle" />
                </Button>
              </DialogTrigger>
              <DialogContent className="max-w-2xl bg-infinity-black border border-primary/20 max-h-[90vh] overflow-y-auto">
                <DialogHeader>
                  <DialogTitle className="text-2xl metallic-text" style={{ fontFamily: 'Playfair Display, serif' }}>
                    <T id="owner_add_new_vehicle_title" />
                  </DialogTitle>
                </DialogHeader>
                
                <Form {...form}>
                  <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
                    <FormField
                      control={form.control}
                      name="vin"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel><T id="owner_form_vin" /></FormLabel>
                          <FormControl>
                            <Input 
                              {...field} 
                              placeholder={t("owner_form_vin_placeholder")}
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
                            <FormLabel><T id="owner_form_make" /></FormLabel>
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
                            <FormLabel><T id="owner_form_model" /></FormLabel>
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
                            <FormLabel><T id="member_year" /></FormLabel>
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
                            <FormLabel><T id="member_color" /></FormLabel>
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
                            <FormLabel><T id="owner_form_category" /></FormLabel>
                            <Select onValueChange={field.onChange} defaultValue={field.value}>
                              <FormControl>
                                <SelectTrigger className="bg-infinity-charcoal border-primary/30">
                                  <SelectValue />
                                </SelectTrigger>
                              </FormControl>
                              <SelectContent>
                                <SelectItem value="luxury"><T id="member_filter_luxury" /></SelectItem>
                                <SelectItem value="sports"><T id="member_filter_sports" /></SelectItem>
                                <SelectItem value="exotic"><T id="member_filter_exotic" /></SelectItem>
                                <SelectItem value="premium"><T id="member_filter_premium" /></SelectItem>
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
                            <FormLabel><T id="owner_form_daily_rate" /></FormLabel>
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
                            <FormLabel><T id="member_location_label" /></FormLabel>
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
                          <FormLabel><T id="member_description" /></FormLabel>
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
                          <FormLabel><T id="owner_form_features" /></FormLabel>
                          <FormControl>
                            <Input 
                              {...field} 
                              placeholder={t("owner_features_placeholder")}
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
                          <FormLabel><T id="owner_form_images" /></FormLabel>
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
                        <T id="member_booking_cancel" />
                      </Button>
                      <Button 
                        type="submit" 
                        disabled={addVehicleMutation.isPending}
                        className="flex-1 bg-gradient-gold text-infinity-black hover:gold-glow"
                      >
                        {addVehicleMutation.isPending ? <T id="owner_adding_vehicle" /> : <T id="owner_add_vehicle" />}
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
                    <p className="text-sm text-muted-foreground"><T id="owner_total_vehicles" /></p>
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
                    <p className="text-sm text-muted-foreground"><T id="owner_total_earnings" /></p>
                    <p className="text-2xl font-bold">¥{totalEarnings.toLocaleString()}</p>
                  </div>
                  <DollarSign className="h-8 w-8 text-primary" />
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
                  <Calendar className="h-8 w-8 text-primary" />
                </div>
              </CardContent>
            </Card>

            <Card className="glass-card">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground"><T id="home_points" /></p>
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
              <T id="owner_my_vehicles_title" /> <span className="metallic-text"><T id="owner_my_vehicles_accent" /></span>
            </h2>
            
            {vehicles.length === 0 ? (
              <Card className="glass-card">
                <CardContent className="p-12 text-center">
                  <Car className="h-16 w-16 text-muted-foreground mx-auto mb-4" />
                  <h3 className="text-xl font-semibold mb-2"><T id="owner_no_vehicles" /></h3>
                  <Button 
                    onClick={() => setIsAddVehicleOpen(true)}
                    className="bg-gradient-gold text-infinity-black hover:gold-glow"
                  >
                    <T id="owner_add_vehicle" />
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
                      toast({
                        title: t("owner_coming_soon_title"),
                        description: t("owner_coming_soon_desc"),
                      });
                    }}
                    onViewDetails={(vehicle) => {
                      toast({
                        title: t("owner_vehicle_details_title"),
                        description: `${vehicle.make} ${vehicle.model}`,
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
              <T id="owner_recent_bookings_title" /> <span className="metallic-text"><T id="owner_recent_bookings_accent" /></span>
            </h2>
            
            {bookings.length === 0 ? (
              <Card className="glass-card">
                <CardContent className="p-8 text-center">
                  <Calendar className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                  <h3 className="text-lg font-semibold mb-2"><T id="owner_no_bookings" /></h3>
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
                            {booking.vehicleMake} {booking.vehicleModel}
                          </h4>
                          <p className="text-sm text-muted-foreground">
                            {new Date(booking.startDate).toLocaleDateString()} - {new Date(booking.endDate).toLocaleDateString()}
                          </p>
                        </div>
                        <div className="text-right">
                          <p className="font-semibold">${Number(booking.totalAmount).toFixed(0)}</p>
                          <p className={`text-sm ${
                            booking.status === 'completed' ? 'text-green-400' :
                            booking.status === 'confirmed' ? 'text-blue-400' :
                            booking.status === 'active' ? 'text-yellow-400' :
                            'text-muted-foreground'
                          }`}>
                            {booking.status === 'pending' ? t("owner_booking_status_pending") :
                             booking.status === 'confirmed' ? t("owner_booking_status_confirmed") :
                             booking.status === 'active' ? t("owner_booking_status_active") :
                             booking.status === 'completed' ? t("owner_booking_status_completed") :
                             t("owner_booking_status_cancelled")}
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
