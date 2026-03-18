import { useState } from "react";
import { Navigation } from "@/components/navigation";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { LoginModal } from "@/components/login-modal";
import { InvitationModal } from "@/components/invitation-modal";
import { ChevronDown, Crown, Star, Car, Key, Instagram, Twitter, Linkedin, Mail, Phone, MapPin, Clock, Plane, Mountain, Users, ArrowRight } from "lucide-react";
import { Link } from "wouter";
import { InfinityLogo } from "@/lib/infinity-logo";
import { T, useT, L } from "@/components/T";
import bentleyImage from "@assets/Leonardo_Phoenix_10_A_candid_photography_capture_of_a_2023_Ben_0.jpg";
import mclarenImage from "@assets/Leonardo_Phoenix_10_A_candid_photography_image_of_a_2023_McLar_1.jpg";
import porscheImage from "@assets/Leonardo_Phoenix_10_A_candid_photography_of_a_2023_Porsche_911_1.jpg";
import lamborghiniImage from "@assets/Leonardo_Phoenix_10_A_candid_photography_shot_of_a_2023_Lambor_0.jpg";
import ferrariImage from "@assets/Leonardo_Phoenix_10_A_candid_natural_light_photograph_of_a_202_1.jpg";
import hondaNsxImage from "@assets/Honda NSX.jpg";
import lexusRcfImage from "@assets/Lexus RC F Track Edition 2024.jpg";
import nissanGtrImage from "@assets/Nissan GT-R NISMO R35 Final Edition.jpg";
import toyotaSupraImage from "@assets/Toyota GR Supra A90.jpg";

export default function Landing() {
  const [showLoginModal, setShowLoginModal] = useState(false);
  const [showInvitationModal, setShowInvitationModal] = useState(false);
  const t = useT();

  const vehicles = [
    { nameEN: "Ferrari F8 Tributo", nameJA: "フェラーリ F8 トリブート", year: "2023", categoryEN: "Exotic", categoryJA: "エキゾチック", rating: 4.9, image: ferrariImage },
    { nameEN: "Lamborghini Huracán EVO", nameJA: "ランボルギーニ ウラカン EVO", year: "2023", categoryEN: "Exotic", categoryJA: "エキゾチック", rating: 5.0, image: lamborghiniImage },
    { nameEN: "Bentley Continental GT", nameJA: "ベントレー コンチネンタル GT", year: "2023", categoryEN: "Luxury", categoryJA: "ラグジュアリー", rating: 4.8, image: bentleyImage },
    { nameEN: "Porsche 911 Turbo S", nameJA: "ポルシェ 911 ターボS", year: "2023", categoryEN: "Sports", categoryJA: "スポーツ", rating: 4.9, image: porscheImage },
    { nameEN: "Honda NSX", nameJA: "ホンダ NSX", year: "2023", categoryEN: "Hybrid Supercar", categoryJA: "ハイブリッドスーパーカー", rating: 4.9, image: hondaNsxImage },
    { nameEN: "Lexus RC F Track Edition", nameJA: "レクサス RC F トラックエディション", year: "2024", categoryEN: "Premium Sports", categoryJA: "プレミアムスポーツ", rating: 5.0, image: lexusRcfImage },
    { nameEN: "Nissan GT-R NISMO R35 Final Edition", nameJA: "日産 GT-R NISMO R35 ファイナルエディション", year: "2023", categoryEN: "Legendary Sports", categoryJA: "伝説のスポーツカー", rating: 4.8, image: nissanGtrImage },
    { nameEN: "Toyota GR Supra A90", nameJA: "トヨタ GR スープラ A90", year: "2023", categoryEN: "Modern Sports", categoryJA: "モダンスポーツ", rating: 4.9, image: toyotaSupraImage },
  ];

  return (
    <div className="min-h-screen bg-infinity-black text-white">
      <Navigation />
      
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-infinity-black via-infinity-black/80 to-transparent z-10"></div>
        <div 
          className="absolute inset-0 flex items-center justify-center" 
          style={{ background: 'linear-gradient(135deg, #1a1a1a 0%, #2d2d2d 100%)' }}
        >
          <img 
            src="/infinity-rides-logo.jpg" 
            alt="Infinity Rides" 
            className="max-w-2xl w-full h-auto opacity-25 object-contain filter brightness-110"
          />
        </div>
        
        <div className="relative z-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="fade-in">
            <h1 className="text-5xl md:text-7xl font-bold mb-6" style={{ fontFamily: 'Playfair Display, serif' }}>
              <span className="block text-white"><T id="landing_hero_title_1" /></span>
              <span className="block metallic-text"><T id="landing_hero_title_2" /></span>
            </h1>
            <p className="text-xl md:text-2xl text-muted-foreground mb-8 max-w-3xl mx-auto leading-relaxed">
              <T id="landing_hero_subtitle" />
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <Button 
                onClick={() => setShowInvitationModal(true)}
                className="bg-gradient-gold text-infinity-black px-8 py-4 rounded-lg font-bold text-lg hover:gold-glow transform hover:scale-105"
              >
                <Key className="mr-2 h-5 w-5" />
                <T id="landing_hero_cta_invitation" />
              </Button>
              <Button 
                onClick={() => setShowLoginModal(true)}
                variant="outline"
                className="glass-card text-white px-8 py-4 rounded-lg font-semibold text-lg border-primary/30 hover:bg-white/10"
              >
                <Car className="mr-2 h-5 w-5" />
                <T id="landing_hero_cta_register" />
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
              <span className="metallic-text"><T id="landing_hiw_title" /></span>
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              <T id="landing_hiw_subtitle" />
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
                    <T id="landing_hiw_owner_title" />
                  </h3>
                  <p className="text-muted-foreground"><T id="landing_hiw_owner_subtitle" /></p>
                </div>
                
                <div className="space-y-4">
                  {[
                    { title: "landing_hiw_owner_step1_title" as const, desc: "landing_hiw_owner_step1_desc" as const },
                    { title: "landing_hiw_owner_step2_title" as const, desc: "landing_hiw_owner_step2_desc" as const },
                    { title: "landing_hiw_owner_step3_title" as const, desc: "landing_hiw_owner_step3_desc" as const },
                  ].map((step, i) => (
                    <div key={i} className="flex items-start space-x-4">
                      <div className="w-8 h-8 bg-primary/20 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                        <span className="text-primary font-bold text-sm">{i + 1}</span>
                      </div>
                      <div>
                        <h4 className="font-semibold mb-1"><T id={step.title} /></h4>
                        <p className="text-sm text-muted-foreground"><T id={step.desc} /></p>
                      </div>
                    </div>
                  ))}
                </div>
                
                <Button 
                  onClick={() => setShowLoginModal(true)}
                  className="w-full bg-gradient-gold text-infinity-black py-3 rounded-lg font-semibold mt-6 hover:shadow-lg"
                >
                  <T id="landing_hiw_owner_btn" />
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
                    <T id="landing_hiw_member_title" />
                  </h3>
                  <p className="text-muted-foreground"><T id="landing_hiw_member_subtitle" /></p>
                </div>
                
                <div className="space-y-4">
                  {[
                    { title: "landing_hiw_member_step1_title" as const, desc: "landing_hiw_member_step1_desc" as const },
                    { title: "landing_hiw_member_step2_title" as const, desc: "landing_hiw_member_step2_desc" as const },
                    { title: "landing_hiw_member_step3_title" as const, desc: "landing_hiw_member_step3_desc" as const },
                  ].map((step, i) => (
                    <div key={i} className="flex items-start space-x-4">
                      <div className="w-8 h-8 bg-primary/20 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                        <span className="text-primary font-bold text-sm">{i + 1}</span>
                      </div>
                      <div>
                        <h4 className="font-semibold mb-1"><T id={step.title} /></h4>
                        <p className="text-sm text-muted-foreground"><T id={step.desc} /></p>
                      </div>
                    </div>
                  ))}
                </div>
                
                <Button 
                  onClick={() => setShowLoginModal(true)}
                  variant="outline"
                  className="w-full border-primary text-primary py-3 rounded-lg font-semibold mt-6 hover:bg-primary hover:text-primary-foreground"
                >
                  <T id="landing_hiw_member_btn" />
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
              <T id="landing_fleet_title" /><span className="metallic-text"><T id="landing_fleet_title_accent" /></span>
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              <T id="landing_fleet_subtitle" />
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {vehicles.map((vehicle, index) => (
              <Card key={index} className="glass-card rounded-2xl overflow-hidden hover-lift">
                <img 
                  src={vehicle.image} 
                  alt={vehicle.nameEN}
                  className="w-full h-48 object-cover"
                />
                <CardContent className="p-6">
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="text-lg font-bold" style={{ fontFamily: 'Playfair Display, serif' }}>
                      <L en={vehicle.nameEN} ja={vehicle.nameJA} />
                    </h3>
                    <Badge className="bg-primary/20 text-primary text-xs">
                      <L en={vehicle.categoryEN} ja={vehicle.categoryJA} />
                    </Badge>
                  </div>
                  <div className="space-y-2 text-sm text-muted-foreground mb-4">
                    <div className="flex items-center justify-between">
                      <span><T id="landing_fleet_year" /></span>
                      <span className="text-white">{vehicle.year}</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span><T id="landing_fleet_location" /></span>
                      <span className="text-white"><L en="Kikuta Sta. Katori Jingu-mae" ja="菊田駅香取神宮前" /></span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span><T id="landing_fleet_rating" /></span>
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
                    <T id="landing_fleet_view_details" />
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
              <T id="landing_fleet_explore_all" />
            </Button>
          </div>
        </div>
      </section>

      {/* Phase 2: Private Aircraft Story Section */}
      <section className="py-20 bg-gradient-to-r from-infinity-black to-infinity-black/90">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div className="fade-in">
              <Badge className="mb-6 bg-gradient-gold text-infinity-black px-6 py-2 text-lg">
                <T id="landing_aircraft_badge" />
              </Badge>
              
              <h2 className="text-4xl md:text-5xl font-bold mb-6" style={{ fontFamily: 'Playfair Display, serif' }}>
                <span className="block text-white"><T id="landing_aircraft_title_1" /></span>
                <span className="block metallic-text"><T id="landing_aircraft_title_2" /></span>
              </h2>
              
              <div className="space-y-6 text-lg text-muted-foreground leading-relaxed">
                <p><T id="landing_aircraft_p1" /></p>
                <p><T id="landing_aircraft_p2" /></p>
                <p><T id="landing_aircraft_p3" /></p>
              </div>
              
              <div className="flex flex-col sm:flex-row gap-4 mt-8">
                <Link href="/private-aircraft">
                  <Button 
                    size="lg"
                    className="bg-gradient-gold text-infinity-black hover:gold-glow px-8 py-4 text-lg flex items-center space-x-2"
                  >
                    <span><T id="landing_aircraft_cta_jet" /></span>
                    <ArrowRight className="w-5 h-5" />
                  </Button>
                </Link>
                <Link href="/browse-cars">
                  <Button 
                    size="lg"
                    variant="outline"
                    className="border-primary text-primary hover:bg-primary hover:text-primary-foreground px-8 py-4 text-lg"
                  >
                    <T id="landing_aircraft_cta_fleet" />
                  </Button>
                </Link>
              </div>
            </div>
            
            <div className="relative fade-in">
              <Card className="glass-card p-8">
                <div className="text-center mb-8">
                  <div className="w-20 h-20 bg-gradient-gold rounded-full flex items-center justify-center mx-auto mb-4">
                    <Plane className="h-10 w-10 text-infinity-black" />
                  </div>
                  <h3 className="text-2xl font-bold metallic-text" style={{ fontFamily: 'Playfair Display, serif' }}>
                    <T id="landing_aircraft_resort_title" />
                  </h3>
                  <p className="text-muted-foreground"><T id="landing_aircraft_resort_sub" /></p>
                </div>
                
                <div className="space-y-4">
                  <div className="flex items-center space-x-3">
                    <MapPin className="w-5 h-5 text-primary flex-shrink-0" />
                    <span><T id="aircraft_location_amami" /></span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <Mountain className="w-5 h-5 text-primary flex-shrink-0" />
                    <span><T id="landing_aircraft_5star" /></span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <Users className="w-5 h-5 text-primary flex-shrink-0" />
                    <span><T id="landing_aircraft_capacity" /></span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <Clock className="w-5 h-5 text-primary flex-shrink-0" />
                    <span><T id="landing_aircraft_concierge" /></span>
                  </div>
                </div>
                
                <div className="mt-6 p-4 bg-gradient-to-r from-primary/10 to-purple-600/10 rounded-lg">
                  <h4 className="font-semibold text-primary mb-2"><T id="landing_aircraft_feature_integrated" /></h4>
                  <p className="text-sm text-muted-foreground">
                    <T id="landing_aircraft_feature_integrated_desc" />
                  </p>
                </div>
              </Card>
            </div>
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
              <span className="metallic-text"><T id="landing_stats_title" /></span>
            </h2>
            <p className="text-xl text-muted-foreground mb-12 max-w-2xl mx-auto">
              <T id="landing_stats_subtitle" />
            </p>
            
            <Button 
              onClick={() => setShowInvitationModal(true)}
              className="bg-gradient-gold text-infinity-black px-8 py-4 rounded-lg font-bold text-lg hover:gold-glow transform hover:scale-105"
            >
              <T id="landing_stats_cta" />
            </Button>
            
            <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-8">
              <div>
                <div className="text-3xl font-bold text-primary mb-2">2,847</div>
                <div className="text-sm text-muted-foreground"><T id="landing_stats_members" /></div>
              </div>
              <div>
                <div className="text-3xl font-bold text-primary mb-2">486</div>
                <div className="text-sm text-muted-foreground"><T id="landing_stats_vehicles" /></div>
              </div>
              <div>
                <div className="text-3xl font-bold text-primary mb-2">23</div>
                <div className="text-sm text-muted-foreground"><T id="landing_stats_cities" /></div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-24 bg-gradient-to-b from-background to-infinity-charcoal/20">
        <div className="container mx-auto px-6 max-w-7xl">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-6" style={{ fontFamily: 'Playfair Display, serif' }}>
              <span className="metallic-text"><T id="landing_contact_title" /></span>
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              <T id="landing_contact_subtitle" />
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-16">
            <div className="space-y-8">
              <form className="space-y-6">
                <div>
                  <label className="block text-sm font-medium mb-2"><T id="landing_contact_name" /></label>
                  <Input className="bg-infinity-charcoal/20 border-primary/30 focus:border-primary" />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2"><T id="landing_contact_email" /></label>
                  <Input type="email" placeholder="example@email.com" className="bg-infinity-charcoal/20 border-primary/30 focus:border-primary" />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2"><T id="landing_contact_message" /></label>
                  <Textarea rows={6} className="bg-infinity-charcoal/20 border-primary/30 focus:border-primary resize-none" />
                </div>
                <Button type="submit" className="w-full bg-gradient-to-r from-primary to-primary/80 hover:from-primary/90 hover:to-primary text-primary-foreground font-semibold py-4">
                  <T id="landing_contact_send" />
                </Button>
              </form>
            </div>

            <div className="space-y-8">
              <div className="space-y-6">
                <div className="flex items-start space-x-4">
                  <div className="bg-primary/20 p-3 rounded-lg">
                    <Mail className="h-6 w-6 text-primary" />
                  </div>
                  <div>
                    <h4 className="font-semibold mb-1"><T id="landing_contact_email" /></h4>
                    <p className="text-muted-foreground">info@infinityrides.jp</p>
                    <p className="text-sm text-muted-foreground">support@infinityrides.jp</p>
                  </div>
                </div>
                <div className="flex items-start space-x-4">
                  <div className="bg-primary/20 p-3 rounded-lg">
                    <Phone className="h-6 w-6 text-primary" />
                  </div>
                  <div>
                    <p className="text-muted-foreground">03-6789-0123</p>
                    <p className="text-sm text-muted-foreground">0120-456-789</p>
                  </div>
                </div>
                <div className="flex items-start space-x-4">
                  <div className="bg-primary/20 p-3 rounded-lg">
                    <MapPin className="h-6 w-6 text-primary" />
                  </div>
                  <div>
                    <p className="text-muted-foreground"><T id="landing_contact_address" /></p>
                  </div>
                </div>
                <div className="flex items-start space-x-4">
                  <div className="bg-primary/20 p-3 rounded-lg">
                    <Clock className="h-6 w-6 text-primary" />
                  </div>
                  <div>
                    <p className="text-muted-foreground"><T id="landing_contact_hours" /></p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-infinity-black border-t border-primary/20 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-3 gap-8">
            <div className="md:col-span-2">
              <div className="flex items-center space-x-3 mb-6">
                <InfinityLogo />
                <span className="font-bold text-xl metallic-text" style={{ fontFamily: 'Playfair Display, serif' }}>
                  <T id="nav_brand" />
                </span>
              </div>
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
          </div>
          
          <div className="border-t border-primary/20 mt-12 pt-8">
            <p className="text-muted-foreground text-sm">
              <T id="landing_footer_copy" />
            </p>
          </div>
        </div>
      </footer>

      {/* Modals */}
      <LoginModal isOpen={showLoginModal} onClose={() => setShowLoginModal(false)} />
      <InvitationModal isOpen={showInvitationModal} onClose={() => setShowInvitationModal(false)} />
    </div>
  );
}
