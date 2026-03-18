import { Navigation } from "@/components/navigation";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { InfinityLogo } from "@/lib/infinity-logo";
import { 
  Plane, 
  MapPin, 
  Clock, 
  Users, 
  Star, 
  Shield, 
  Crown, 
  Mountain,
  Calendar,
  ArrowRight,
  Sparkles
} from "lucide-react";
import { T, L } from "@/components/T";

// Import aircraft images
import hondaJetImage from "@assets/Honda HondaJet Elite.jpg";
import cessnaJetImage from "@assets/Cessna Citation CJ3+.jpg";
import embraerImage from "@assets/Embraer Phenom 300.jpg";
import cessnaMustangImage from "@assets/Cessna Citation Mustang.jpg";

export default function PrivateAircraft() {
  const aircraftFleet = [
    {
      id: 1,
      nameEN: "HondaJet Elite",
      nameJA: "ホンダジェット エリート",
      category: "light-jet" as const,
      capacityEN: "Up to 7 pax",
      capacityJA: "最大7名",
      range: "2,625km",
      cruiseSpeed: "778km/h",
      featuresEN: ["Advanced Engine Tech", "Fuel Efficient", "Quiet Cabin", "Japanese Craftsmanship"],
      featuresJA: ["最新エンジン技術", "燃費効率抜群", "静粛性キャビン", "日本製の誇り"],
      routesEN: ["Tokyo ⇄ Sapporo", "Osaka ⇄ Fukuoka", "Nagoya ⇄ Kagoshima"],
      routesJA: ["東京⇄札幌", "大阪⇄福岡", "名古屋⇄鹿児島"],
      image: hondaJetImage
    },
    {
      id: 2,
      nameEN: "Cessna Citation CJ3+",
      nameJA: "セスナ サイテーション CJ3+",
      category: "light-jet" as const,
      capacityEN: "Up to 9 pax",
      capacityJA: "最大9名",
      range: "3,580km",
      cruiseSpeed: "815km/h",
      featuresEN: ["Spacious Cabin", "High-Speed Wi-Fi", "Premium Leather Seats", "Advanced Avionics"],
      featuresJA: ["広々としたキャビン", "高速Wi-Fi", "プレミアムレザーシート", "先進アビオニクス"],
      routesEN: ["Tokyo ⇄ Okinawa", "Sapporo ⇄ Kagoshima", "Sendai ⇄ Naha"],
      routesJA: ["東京⇄沖縄", "札幌⇄鹿児島", "仙台⇄那覇"],
      image: cessnaJetImage
    },
    {
      id: 3,
      nameEN: "Embraer Phenom 300",
      nameJA: "エンブラエル フェノム 300",
      category: "light-jet" as const,
      capacityEN: "Up to 10 pax",
      capacityJA: "最大10名",
      range: "3,650km",
      cruiseSpeed: "839km/h",
      featuresEN: ["Largest Cabin Volume", "Mood Lighting", "Entertainment System", "Latest Safety Equipment"],
      featuresJA: ["最大キャビン容積", "ムードライティング", "エンターテイメントシステム", "最新安全装備"],
      routesEN: ["Tokyo ⇄ Ishigaki", "Osaka ⇄ Wakkanai", "Fukuoka ⇄ Nemuro"],
      routesJA: ["東京⇄石垣島", "大阪⇄稚内", "福岡⇄根室"],
      image: embraerImage
    },
    {
      id: 4,
      nameEN: "Cessna Citation Mustang",
      nameJA: "セスナ サイテーション マスタング",
      category: "very-light-jet" as const,
      capacityEN: "Up to 6 pax",
      capacityJA: "最大6名",
      range: "2,130km",
      cruiseSpeed: "630km/h",
      featuresEN: ["Compact Design", "Cost-Efficient Operations", "Short Runway Capable", "Simple to Operate"],
      featuresJA: ["コンパクト設計", "運航コスト効率", "短滑走路対応", "シンプル操作"],
      routesEN: ["Tokyo ⇄ Hiroshima", "Osaka ⇄ Aomori", "Nagoya ⇄ Kochi"],
      routesJA: ["東京⇄広島", "大阪⇄青森", "名古屋⇄高知"],
      image: cessnaMustangImage
    }
  ];


  return (
    <div className="min-h-screen bg-infinity-black text-white">
      <Navigation />
      
      {/* Hero Section */}
      <section className="pt-24 pb-16 relative overflow-hidden">
        <div className="absolute inset-0 flex items-center justify-center opacity-5">
          <InfinityLogo className="w-96 h-96" />
        </div>
        
        <div className="relative z-10 max-w-7xl mx-auto px-6 text-center">
          <Badge className="mb-6 bg-gradient-gold text-infinity-black px-6 py-2 text-lg">
            <T id="aircraft_badge" />
          </Badge>
          
          <h1 className="text-5xl md:text-7xl font-bold mb-6" style={{ fontFamily: 'Playfair Display, serif' }}>
            <span className="block text-white"><T id="aircraft_hero_title_1" /></span>
            <span className="block metallic-text"><T id="aircraft_hero_title_2" /></span>
          </h1>
          
          <p className="text-xl md:text-2xl text-muted-foreground mb-8 max-w-4xl mx-auto leading-relaxed">
            <T id="aircraft_hero_subtitle" />
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button 
              size="lg"
              className="bg-gradient-gold text-infinity-black hover:gold-glow px-8 py-4 text-lg flex items-center space-x-2"
            >
              <Calendar className="w-5 h-5" />
              <span><T id="aircraft_book_flight" /></span>
            </Button>
            <Button 
              size="lg"
              variant="outline"
              className="border-primary text-primary hover:bg-primary hover:text-primary-foreground px-8 py-4 text-lg flex items-center space-x-2"
            >
              <Mountain className="w-5 h-5" />
              <span><T id="aircraft_sanctuary" /></span>
            </Button>
          </div>
        </div>
      </section>

      {/* Story Section */}
      <section className="py-20 bg-gradient-to-r from-infinity-black/80 to-infinity-black">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-4xl md:text-5xl font-bold mb-8" style={{ fontFamily: 'Playfair Display, serif' }}>
                <span className="metallic-text"><T id="aircraft_story_title" /></span>
              </h2>
              
              <div className="space-y-6 text-lg text-muted-foreground leading-relaxed">
                <p><T id="aircraft_story_p1" /></p>
                <p><T id="aircraft_story_p2" /></p>
                <p><T id="aircraft_story_p3" /></p>
              </div>
            </div>
            
            <div className="relative">
              <Card className="glass-card">
                <CardContent className="p-8">
                  <div className="flex items-center space-x-4 mb-6">
                    <div className="w-16 h-16 bg-gradient-gold rounded-full flex items-center justify-center">
                      <Mountain className="w-8 h-8 text-infinity-black" />
                    </div>
                    <div>
                      <h3 className="text-2xl font-bold metallic-text"><T id="aircraft_sanctuary" /></h3>
                      <p className="text-muted-foreground"><T id="aircraft_resort_sub" /></p>
                    </div>
                  </div>
                  
                  <div className="space-y-4">
                    <div className="flex items-center space-x-3">
                      <MapPin className="w-5 h-5 text-primary" />
                      <span><T id="aircraft_location_amami" /></span>
                    </div>
                    <div className="flex items-center space-x-3">
                      <Star className="w-5 h-5 text-primary" />
                      <span><T id="landing_aircraft_5star" /></span>
                    </div>
                    <div className="flex items-center space-x-3">
                      <Users className="w-5 h-5 text-primary" />
                      <span><T id="landing_aircraft_capacity" /></span>
                    </div>
                    <div className="flex items-center space-x-3">
                      <Sparkles className="w-5 h-5 text-primary" />
                      <span><T id="landing_aircraft_concierge" /></span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Aircraft Fleet */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-6" style={{ fontFamily: 'Playfair Display, serif' }}>
              <span className="metallic-text"><T id="aircraft_fleet_title" /></span>
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              <T id="aircraft_fleet_subtitle" />
            </p>
          </div>
          
          <div className="grid lg:grid-cols-2 xl:grid-cols-4 gap-8">
            {aircraftFleet.map((aircraft) => (
              <Card key={aircraft.id} className="glass-card hover-lift">
                <div className="aspect-video rounded-t-lg overflow-hidden">
                  <img 
                    src={aircraft.image} 
                    alt={aircraft.nameEN}
                    className="w-full h-full object-cover"
                  />
                </div>
                
                <CardHeader>
                  <CardTitle className="text-xl metallic-text"><L en={aircraft.nameEN} ja={aircraft.nameJA} /></CardTitle>
                  <Badge variant="outline" className="w-fit">
                    {aircraft.category === "light-jet" ? <T id="aircraft_category_light_jet" /> : 
                     <T id="aircraft_category_very_light_jet" />}
                  </Badge>
                </CardHeader>
                
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-2 gap-4 text-sm">
                    <div>
                      <div className="flex items-center space-x-2 mb-1">
                        <Users className="w-4 h-4 text-primary" />
                        <span className="text-muted-foreground"><T id="aircraft_capacity" /></span>
                      </div>
                      <span className="font-semibold"><L en={aircraft.capacityEN} ja={aircraft.capacityJA} /></span>
                    </div>
                    <div>
                      <div className="flex items-center space-x-2 mb-1">
                        <MapPin className="w-4 h-4 text-primary" />
                        <span className="text-muted-foreground"><T id="aircraft_range" /></span>
                      </div>
                      <span className="font-semibold">{aircraft.range}</span>
                    </div>
                  </div>
                  
                  <div>
                    <h4 className="font-semibold mb-2 text-primary"><T id="vehicle_card_features" /></h4>
                    <div className="flex flex-wrap gap-1">
                      {aircraft.featuresEN.map((featureEN, index) => (
                        <Badge key={index} variant="secondary" className="text-xs">
                          <L en={featureEN} ja={aircraft.featuresJA[index]} />
                        </Badge>
                      ))}
                    </div>
                  </div>
                  
                  <div>
                    <h4 className="font-semibold mb-2 text-primary"><T id="aircraft_routes" /></h4>
                    <div className="space-y-1 text-sm">
                      {aircraft.routesEN.map((routeEN, index) => (
                        <div key={index} className="flex items-center space-x-2">
                          <ArrowRight className="w-3 h-3 text-muted-foreground" />
                          <span><L en={routeEN} ja={aircraft.routesJA[index]} /></span>
                        </div>
                      ))}
                    </div>
                  </div>
                  
                  <Button className="w-full bg-gradient-gold text-infinity-black hover:gold-glow">
                    <T id="private_aircraft_inquiry" />
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Service Features */}
      <section className="py-20 bg-gradient-dark">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-6" style={{ fontFamily: 'Playfair Display, serif' }}>
              <span className="metallic-text"><T id="private_aircraft_service_title" /></span>
            </h2>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            <Card className="glass-card text-center">
              <CardContent className="p-8">
                <div className="w-16 h-16 bg-gradient-gold rounded-full flex items-center justify-center mx-auto mb-6">
                  <MapPin className="w-8 h-8 text-infinity-black" />
                </div>
                <h3 className="text-xl font-bold mb-4 metallic-text"><T id="private_aircraft_service1_title" /></h3>
                <p className="text-muted-foreground">
                  <T id="private_aircraft_service1_desc" />
                </p>
              </CardContent>
            </Card>
            
            <Card className="glass-card text-center">
              <CardContent className="p-8">
                <div className="w-16 h-16 bg-gradient-gold rounded-full flex items-center justify-center mx-auto mb-6">
                  <Clock className="w-8 h-8 text-infinity-black" />
                </div>
                <h3 className="text-xl font-bold mb-4 metallic-text"><T id="private_aircraft_service2_title" /></h3>
                <p className="text-muted-foreground">
                  <T id="private_aircraft_service2_desc" />
                </p>
              </CardContent>
            </Card>
            
            <Card className="glass-card text-center">
              <CardContent className="p-8">
                <div className="w-16 h-16 bg-gradient-gold rounded-full flex items-center justify-center mx-auto mb-6">
                  <Shield className="w-8 h-8 text-infinity-black" />
                </div>
                <h3 className="text-xl font-bold mb-4 metallic-text"><T id="private_aircraft_service3_title" /></h3>
                <p className="text-muted-foreground">
                  <T id="private_aircraft_service3_desc" />
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-primary/10 to-purple-600/10">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <Crown className="w-16 h-16 text-primary mx-auto mb-6" />
          <h2 className="text-4xl md:text-5xl font-bold mb-6" style={{ fontFamily: 'Playfair Display, serif' }}>
            <span className="metallic-text"><T id="private_aircraft_cta_title" /></span>
          </h2>
          <p className="text-xl text-muted-foreground mb-8">
            <T id="private_aircraft_cta_desc" />
          </p>
          <Button 
            size="lg"
            className="bg-gradient-gold text-infinity-black hover:gold-glow px-12 py-6 text-xl"
            onClick={() => window.location.href = '/invitation'}
          >
            <T id="private_aircraft_cta_btn" />
          </Button>
        </div>
      </section>
    </div>
  );
}