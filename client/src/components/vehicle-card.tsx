import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Star, MapPin, Calendar } from "lucide-react";
import type { Vehicle } from "@shared/schema";

interface VehicleCardProps {
  vehicle: Vehicle;
  onViewDetails?: (vehicle: Vehicle) => void;
  onBook?: (vehicle: Vehicle) => void;
  showOwnerControls?: boolean;
  onEdit?: (vehicle: Vehicle) => void;
}

export function VehicleCard({ 
  vehicle, 
  onViewDetails, 
  onBook, 
  showOwnerControls = false,
  onEdit 
}: VehicleCardProps) {
  const categoryColors = {
    luxury: "bg-primary/20 text-primary",
    sports: "bg-red-500/20 text-red-400",
    exotic: "bg-purple-500/20 text-purple-400",
    premium: "bg-blue-500/20 text-blue-400",
  };

  const primaryImage = vehicle.images?.[0] || "https://images.unsplash.com/photo-1544636331-e26879cd4d9b?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=400";

  return (
    <Card className="glass-card rounded-2xl overflow-hidden hover-lift group">
      <div className="relative">
        <img 
          src={primaryImage}
          alt={`${vehicle.make} ${vehicle.model}`}
          className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
        />
        <div className="absolute top-4 right-4">
          <Badge className={categoryColors[vehicle.category] || categoryColors.luxury}>
            {vehicle.category.charAt(0).toUpperCase() + vehicle.category.slice(1)}
          </Badge>
        </div>
      </div>
      
      <CardContent className="p-6">
        <div className="flex items-center justify-between mb-4">
          <h3 className="font-bold text-xl" style={{ fontFamily: 'Playfair Display, serif' }}>
            {vehicle.make} {vehicle.model}
          </h3>
          <span className="text-sm text-muted-foreground">
            {vehicle.year}
          </span>
        </div>
        
        <div className="space-y-3 text-sm text-muted-foreground mb-4">
          <div className="flex items-center">
            <MapPin className="w-4 h-4 mr-2 text-primary" />
            <span className="text-white">{vehicle.location}</span>
          </div>
          
          <div className="text-muted-foreground">
            <span className="font-medium text-primary">カラー:</span> {vehicle.color}
          </div>
        </div>
        
        {vehicle.features && vehicle.features.length > 0 && (
          <div className="mb-4">
            <div className="text-xs text-primary mb-2 font-medium">主な装備</div>
            <div className="flex flex-wrap gap-1">
              {vehicle.features.slice(0, 4).map((feature, index) => (
                <Badge key={index} variant="secondary" className="text-xs bg-primary/20 text-primary border-primary/30">
                  {feature}
                </Badge>
              ))}
              {vehicle.features.length > 4 && (
                <Badge variant="secondary" className="text-xs bg-primary/20 text-primary border-primary/30">
                  +{vehicle.features.length - 4}
                </Badge>
              )}
            </div>
          </div>
        )}
        
        <div className="flex gap-2">
          {showOwnerControls ? (
            <>
              <Button 
                onClick={() => onEdit?.(vehicle)}
                variant="outline"
                className="flex-1 border-primary/30 text-primary hover:bg-primary hover:text-primary-foreground"
              >
                Edit
              </Button>
              <Button 
                onClick={() => onViewDetails?.(vehicle)}
                className="flex-1 bg-infinity-charcoal hover:bg-primary hover:text-primary-foreground"
              >
                View Details
              </Button>
            </>
          ) : (
            <>
              <Button 
                onClick={() => onViewDetails?.(vehicle)}
                variant="outline"
                className="flex-1 border-primary/30 text-primary hover:bg-primary hover:text-primary-foreground"
              >
                View Details
              </Button>
              {vehicle.isAvailable && (
                <Button 
                  onClick={() => onBook?.(vehicle)}
                  className="flex-1 bg-gradient-gold text-infinity-black hover:gold-glow"
                >
                  Book Now
                </Button>
              )}
            </>
          )}
        </div>
        
        {!vehicle.isAvailable && (
          <div className="mt-2 text-center">
            <Badge variant="destructive" className="w-full justify-center">
              Currently Unavailable
            </Badge>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
