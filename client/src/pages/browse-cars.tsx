import { Navigation } from "@/components/navigation";
import { VehicleCard } from "@/components/vehicle-card";
import { VehicleDetailsModal } from "@/components/vehicle-details-modal";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Car, Crown, Zap, Star, Lock, Key } from "lucide-react";
import { useState } from "react";
import { Link } from "wouter";
import { useAuth } from "@/hooks/useAuth";
import type { Vehicle } from "@shared/schema";
import { T, useT } from "@/components/T";

import ferrariImage from "@assets/Leonardo_Phoenix_10_A_candid_natural_light_photograph_of_a_202_1.jpg";
import lamborghiniImage from "@assets/Leonardo_Phoenix_10_A_candid_photography_shot_of_a_2023_Lambor_0.jpg";
import bentleyImage from "@assets/Leonardo_Phoenix_10_A_candid_photography_capture_of_a_2023_Ben_0.jpg";
import porscheImage from "@assets/Leonardo_Phoenix_10_A_candid_photography_of_a_2023_Porsche_911_1.jpg";
import hondaNsxImage from "@assets/Honda NSX.jpg";
import lexusRcfImage from "@assets/Lexus RC F Track Edition 2024.jpg";
import nissanGtrImage from "@assets/Nissan GT-R NISMO R35 Final Edition.jpg";
import toyotaSupraImage from "@assets/Toyota GR Supra A90.jpg";

const vehicleDefaults = { ownerId: "", rating: "0", totalTrips: 0, createdAt: null, updatedAt: null, color: "", location: "", features: [], description: "" } as const;

const vehicleData = [
  {
    vehicle: { ...vehicleDefaults, id: 1, make: "Ferrari", model: "F8 Tributo", year: 2023, category: "exotic" as const, images: [ferrariImage], isAvailable: true, dailyRate: "0", vin: "", isActive: true },
    colorEN: "Rosso Corsa", colorJA: "ロッソコルサ",
    featuresEN: ["V8 Twin-Turbo", "Carbon Fiber", "F1 Track", "Adaptive Suspension"],
    featuresJA: ["V8ツインターボ", "カーボンファイバー", "Fトラック", "アダプティブサスペンション"],
  },
  {
    vehicle: { ...vehicleDefaults, id: 2, make: "Lamborghini", model: "Huracán EVO", year: 2023, category: "exotic" as const, images: [lamborghiniImage], isAvailable: true, dailyRate: "0", vin: "", isActive: true },
    colorEN: "Arancio Borealis", colorJA: "アランチョボレアス",
    featuresEN: ["V10 Naturally Aspirated", "AWD", "LDVI", "Performance Traction"],
    featuresJA: ["V10自然吸気", "4WD", "LDVI", "パフォーマンストラクション"],
  },
  {
    vehicle: { ...vehicleDefaults, id: 3, make: "Bentley", model: "Continental GT", year: 2023, category: "luxury" as const, images: [bentleyImage], isAvailable: true, dailyRate: "0", vin: "", isActive: true },
    colorEN: "Midnight Emerald", colorJA: "ミッドナイトエメラルド",
    featuresEN: ["W12 Twin-Turbo", "Massage Seats", "Naim Leather", "Panoramic Roof"],
    featuresJA: ["W12ツインターボ", "マッサージシート", "ナイムレザー", "パノラマルーフ"],
  },
  {
    vehicle: { ...vehicleDefaults, id: 4, make: "Porsche", model: "911 Turbo S", year: 2023, category: "sports" as const, images: [porscheImage], isAvailable: true, dailyRate: "0", vin: "", isActive: true },
    colorEN: "GT Silver Metallic", colorJA: "GTシルバーメタリック",
    featuresEN: ["Twin-Turbo Flat-6", "PDK", "Sport Chrono", "PASM"],
    featuresJA: ["ツインターボフラット6", "PDK", "スポーツクロノ", "PASM"],
  },
  {
    vehicle: { ...vehicleDefaults, id: 5, make: "Honda", model: "NSX", year: 2023, category: "exotic" as const, images: [hondaNsxImage], isAvailable: true, dailyRate: "0", vin: "", isActive: true },
    colorEN: "Indy Yellow Pearl", colorJA: "インディ イエロー パール",
    featuresEN: ["Hybrid System", "SH-AWD", "Carbon Fiber", "TRACK Mode"],
    featuresJA: ["ハイブリッドシステム", "SH-AWD", "カーボンファイバー", "TRACKモード"],
  },
  {
    vehicle: { ...vehicleDefaults, id: 6, make: "Lexus", model: "RC F Track Edition", year: 2024, category: "sports" as const, images: [lexusRcfImage], isAvailable: true, dailyRate: "0", vin: "", isActive: true },
    colorEN: "Matte Neptune Blue", colorJA: "マットネプチューンブルー",
    featuresEN: ["5.0L V8 NA", "TVD", "Carbon Fiber", "BBS Forged Wheels"],
    featuresJA: ["5.0L V8自然吸気", "TVD", "カーボンファイバー", "BBS鍛造ホイール"],
  },
  {
    vehicle: { ...vehicleDefaults, id: 7, make: "Nissan", model: "GT-R NISMO R35 Final Edition", year: 2023, category: "sports" as const, images: [nissanGtrImage], isAvailable: true, dailyRate: "0", vin: "", isActive: true },
    colorEN: "Stealth Gray", colorJA: "スティルスグレー",
    featuresEN: ["VR38DETT Twin-Turbo", "ATTESA E-TS Pro", "Bilstein", "Recaro Seats"],
    featuresJA: ["VR38DETTツインターボ", "ATTESA E-TS Pro", "ビルシュタイン", "レカロシート"],
  },
  {
    vehicle: { ...vehicleDefaults, id: 8, make: "Toyota", model: "GR Supra A90", year: 2023, category: "sports" as const, images: [toyotaSupraImage], isAvailable: true, dailyRate: "0", vin: "", isActive: true },
    colorEN: "Lightning Yellow", colorJA: "ライトニング イエロー",
    featuresEN: ["3.0L I6 Twin-Turbo", "Adaptive Suspension", "Brembo", "Michelin Pilot"],
    featuresJA: ["3.0L直6ツインターボ", "アダプティブサスペンション", "ブレンボ", "ミシュランパイロット"],
  },
];

export default function BrowseCars() {
  const [showInvitationModal, setShowInvitationModal] = useState(false);
  const t = useT();

  const { isAuthenticated } = useAuth();
  const [selectedCategory, setSelectedCategory] = useState<string>("all");
  const [selectedVehicle, setSelectedVehicle] = useState<Vehicle | null>(null);
  const [isDetailsModalOpen, setIsDetailsModalOpen] = useState(false);

  const categoryIcons = {
    luxury: <Crown className="h-4 w-4" />,
    sports: <Zap className="h-4 w-4" />,
    exotic: <Star className="h-4 w-4" />,
    premium: <Car className="h-4 w-4" />
  };

  const categoryLabelKeys: Record<string, "browse_filter_luxury" | "browse_filter_sports" | "browse_filter_exotic" | "browse_filter_premium"> = {
    luxury: "browse_filter_luxury",
    sports: "browse_filter_sports",
    exotic: "browse_filter_exotic",
    premium: "browse_filter_premium",
  };

  const getCategoryLabel = (category: string): string => {
    const key = categoryLabelKeys[category];
    if (key) return t(key);
    return category;
  };

  const filteredData = selectedCategory === "all"
    ? vehicleData
    : vehicleData.filter((d) => d.vehicle.category === selectedCategory);

  const handleViewDetails = (vehicle: Vehicle) => {
    setSelectedVehicle(vehicle);
    setIsDetailsModalOpen(true);
  };

  const handleBookVehicle = (vehicle: Vehicle) => {
    if (!isAuthenticated) {
      window.location.href = '/invitation';
      return;
    }
  };

  const handleCloseModal = () => {
    setIsDetailsModalOpen(false);
    setSelectedVehicle(null);
  };

  return (
    <div className="min-h-screen bg-infinity-black">
      <Navigation />

      {!isAuthenticated && (
        <div className="relative bg-gradient-to-r from-primary/20 to-purple-600/20 border-b border-primary/30">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-4">
                <Lock className="w-8 h-8 text-primary" />
                <div>
                  <h3 className="text-xl font-bold text-white"><T id="browse_exclusive_banner_title" /></h3>
                </div>
              </div>
              <Link href="/invitation">
                <Button className="bg-gradient-gold text-infinity-black hover:gold-glow flex items-center space-x-2">
                  <Key className="w-4 h-4" />
                  <span><T id="browse_exclusive_banner_btn" /></span>
                </Button>
              </Link>
            </div>
          </div>
        </div>
      )}

      <div className="relative overflow-hidden bg-gradient-to-r from-infinity-black to-infinity-black/80 py-16">
        <div className="absolute inset-0 bg-gradient-to-r from-primary/5 to-transparent"></div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-6xl font-bold mb-6" style={{ fontFamily: 'Playfair Display, serif' }}>
            <T id="browse_hero_title" /> <span className="metallic-text"><T id="browse_hero_title_accent" /></span>
          </h1>
          <p className="text-xl md:text-2xl text-muted-foreground mb-8 max-w-3xl mx-auto">
            <T id="browse_hero_subtitle" />
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex flex-wrap gap-2 mb-8">
          {["all", "luxury", "sports", "exotic", "premium"].map((cat) => (
            <Button
              key={cat}
              variant={selectedCategory === cat ? "default" : "outline"}
              size="sm"
              onClick={() => setSelectedCategory(cat)}
              className={selectedCategory === cat
                ? "bg-gradient-gold text-infinity-black"
                : "border-primary/30 text-primary hover:bg-primary hover:text-primary-foreground"}
            >
              {cat === "all" ? <T id="browse_filter_all" /> : getCategoryLabel(cat)}
            </Button>
          ))}
        </div>

        {filteredData.length === 0 ? (
          <p className="text-center text-muted-foreground py-12"><T id="browse_no_vehicles" /></p>
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredData.map(({ vehicle, colorEN, colorJA, featuresEN, featuresJA }) => (
              <VehicleCard
                key={vehicle.id}
                vehicle={vehicle}
                colorEN={colorEN}
                colorJA={colorJA}
                featuresEN={featuresEN}
                featuresJA={featuresJA}
                locationEN="Kikuta Sta. Katori Jingu-mae"
                locationJA="菊田駅香取神宮前"
                onViewDetails={handleViewDetails}
                onBook={handleBookVehicle}
              />
            ))}
          </div>
        )}

        <div className="text-center py-16">
          <Card className="max-w-3xl mx-auto bg-gradient-to-r from-primary/10 to-infinity-black/50 border-primary/30">
            <CardHeader>
              <CardTitle className="text-2xl metallic-text" style={{ fontFamily: 'Playfair Display, serif' }}>
                <T id="browse_join_section_title" />
              </CardTitle>
              <CardDescription className="text-lg text-muted-foreground">
                <T id="browse_join_section_desc" />
              </CardDescription>
            </CardHeader>
            <CardContent className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/invitation">
                <Button className="bg-gradient-gold text-infinity-black hover:gold-glow">
                  <T id="browse_join_btn" />
                </Button>
              </Link>
              {!isAuthenticated && (
                <Button 
                  variant="outline"
                  onClick={() => window.location.href = '/api/login'}
                  className="border-primary text-primary hover:bg-primary hover:text-primary-foreground"
                >
                  <T id="browse_login_btn" />
                </Button>
              )}
            </CardContent>
          </Card>
        </div>
      </div>

      <VehicleDetailsModal
        vehicle={selectedVehicle}
        isOpen={isDetailsModalOpen}
        onClose={handleCloseModal}
        onBook={handleBookVehicle}
      />
    </div>
  );
}
