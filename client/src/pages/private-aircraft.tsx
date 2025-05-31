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

export default function PrivateAircraft() {
  const aircraftFleet = [
    {
      id: 1,
      name: "ガルフストリーム G650ER",
      category: "ultra-long-range",
      capacity: "最大19名",
      range: "13,890km",
      cruiseSpeed: "904km/h",
      features: ["完全フラットベッド", "高速Wi-Fi", "グルメキッチン", "会議室設備"],
      routes: ["東京⇄大阪", "東京⇄福岡", "東京⇄札幌"],
      image: "/api/placeholder/800/400"
    },
    {
      id: 2,
      name: "ボンバルディア グローバル 7500",
      category: "ultra-long-range", 
      capacity: "最大17名",
      range: "14,260km",
      cruiseSpeed: "982km/h",
      features: ["4つの独立リビングエリア", "マスタースイート", "シャワー完備", "エンターテイメントシステム"],
      routes: ["東京⇄沖縄", "大阪⇄宮崎", "名古屋⇄熊本"],
      image: "/api/placeholder/800/400"
    },
    {
      id: 3,
      name: "セスナ サイテーション ラティテュード",
      category: "mid-size",
      capacity: "最大9名",
      range: "5,278km", 
      cruiseSpeed: "867km/h",
      features: ["静粛性キャビン", "LEDムードライティング", "プレミアムレザーシート", "リフレッシュメントセンター"],
      routes: ["東京⇄軽井沢", "大阪⇄白浜", "福岡⇄屋久島"],
      image: "/api/placeholder/800/400"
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
            Phase 2: プライベートエアクラフト
          </Badge>
          
          <h1 className="text-5xl md:text-7xl font-bold mb-6" style={{ fontFamily: 'Playfair Display, serif' }}>
            <span className="block text-white">空の</span>
            <span className="block metallic-text">無限体験</span>
          </h1>
          
          <p className="text-xl md:text-2xl text-muted-foreground mb-8 max-w-4xl mx-auto leading-relaxed">
            日本全国を結ぶプライベートジェットサービス。雲梅の森リゾートから、あなたの望む目的地まで、
            究極のプライベート空間で特別な旅をお楽しみください。
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button 
              size="lg"
              className="bg-gradient-gold text-infinity-black hover:gold-glow px-8 py-4 text-lg flex items-center space-x-2"
            >
              <Calendar className="w-5 h-5" />
              <span>フライト予約</span>
            </Button>
            <Button 
              size="lg"
              variant="outline"
              className="border-primary text-primary hover:bg-primary hover:text-primary-foreground px-8 py-4 text-lg flex items-center space-x-2"
            >
              <Mountain className="w-5 h-5" />
              <span>雲梅の森リゾート</span>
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
                <span className="metallic-text">無限の旅路</span>
              </h2>
              
              <div className="space-y-6 text-lg text-muted-foreground leading-relaxed">
                <p>
                  2025年、Infinity Rideは単なる高級車シェアリングサービスを超越し、
                  日本における究極の移動体験プラットフォームへと進化しました。
                </p>
                <p>
                  Phase 2では、信州の秘境「雲梅の森リゾート」を中心とした
                  プライベートジェット・シャトルサービスを開始。
                  日本全国のどこからでも、あなたのプライベート空間で
                  この特別なリゾートへと導きます。
                </p>
                <p>
                  朝は東京の高級車で空港へ、昼は雲梅の森の清らかな空気を満喫し、
                  夕刻には再びプライベートジェットで次の目的地へ。
                  これが、Infinity Rideが提案する「無限の移動体験」です。
                </p>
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
                      <h3 className="text-2xl font-bold metallic-text">雲梅の森リゾート</h3>
                      <p className="text-muted-foreground">信州の隠れた楽園</p>
                    </div>
                  </div>
                  
                  <div className="space-y-4">
                    <div className="flex items-center space-x-3">
                      <MapPin className="w-5 h-5 text-primary" />
                      <span>長野県北安曇郡 標高1,200m</span>
                    </div>
                    <div className="flex items-center space-x-3">
                      <Star className="w-5 h-5 text-primary" />
                      <span>5つ星プライベートスイート</span>
                    </div>
                    <div className="flex items-center space-x-3">
                      <Users className="w-5 h-5 text-primary" />
                      <span>最大12名様まで貸切可能</span>
                    </div>
                    <div className="flex items-center space-x-3">
                      <Sparkles className="w-5 h-5 text-primary" />
                      <span>専属コンシェルジュサービス</span>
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
              <span className="metallic-text">プライベートフリート</span>
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              最新鋭のプライベートジェットで、日本の空を自由に移動
            </p>
          </div>
          
          <div className="grid lg:grid-cols-3 gap-8">
            {aircraftFleet.map((aircraft) => (
              <Card key={aircraft.id} className="glass-card hover-lift">
                <div className="aspect-video bg-gradient-to-r from-primary/20 to-purple-600/20 rounded-t-lg flex items-center justify-center">
                  <Plane className="w-16 h-16 text-primary" />
                </div>
                
                <CardHeader>
                  <CardTitle className="text-xl metallic-text">{aircraft.name}</CardTitle>
                  <Badge variant="outline" className="w-fit">
                    {aircraft.category === "ultra-long-range" ? "超長距離機" : "中型機"}
                  </Badge>
                </CardHeader>
                
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-2 gap-4 text-sm">
                    <div>
                      <div className="flex items-center space-x-2 mb-1">
                        <Users className="w-4 h-4 text-primary" />
                        <span className="text-muted-foreground">乗客数</span>
                      </div>
                      <span className="font-semibold">{aircraft.capacity}</span>
                    </div>
                    <div>
                      <div className="flex items-center space-x-2 mb-1">
                        <MapPin className="w-4 h-4 text-primary" />
                        <span className="text-muted-foreground">航続距離</span>
                      </div>
                      <span className="font-semibold">{aircraft.range}</span>
                    </div>
                  </div>
                  
                  <div>
                    <h4 className="font-semibold mb-2 text-primary">主要設備</h4>
                    <div className="flex flex-wrap gap-1">
                      {aircraft.features.map((feature, index) => (
                        <Badge key={index} variant="secondary" className="text-xs">
                          {feature}
                        </Badge>
                      ))}
                    </div>
                  </div>
                  
                  <div>
                    <h4 className="font-semibold mb-2 text-primary">人気ルート</h4>
                    <div className="space-y-1 text-sm">
                      {aircraft.routes.map((route, index) => (
                        <div key={index} className="flex items-center space-x-2">
                          <ArrowRight className="w-3 h-3 text-muted-foreground" />
                          <span>{route}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                  
                  <Button className="w-full bg-gradient-gold text-infinity-black hover:gold-glow">
                    予約問い合わせ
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
              <span className="metallic-text">無限のサービス</span>
            </h2>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            <Card className="glass-card text-center">
              <CardContent className="p-8">
                <div className="w-16 h-16 bg-gradient-gold rounded-full flex items-center justify-center mx-auto mb-6">
                  <MapPin className="w-8 h-8 text-infinity-black" />
                </div>
                <h3 className="text-xl font-bold mb-4 metallic-text">ドア・トゥ・ドア</h3>
                <p className="text-muted-foreground">
                  ご自宅から雲梅の森リゾートまで、シームレスな移動体験を提供。
                  高級車でのお迎えからプライベートジェット、リゾート到着まで全てお任せください。
                </p>
              </CardContent>
            </Card>
            
            <Card className="glass-card text-center">
              <CardContent className="p-8">
                <div className="w-16 h-16 bg-gradient-gold rounded-full flex items-center justify-center mx-auto mb-6">
                  <Clock className="w-8 h-8 text-infinity-black" />
                </div>
                <h3 className="text-xl font-bold mb-4 metallic-text">24時間対応</h3>
                <p className="text-muted-foreground">
                  いつでもお客様のご都合に合わせたフライトスケジュール。
                  深夜でも早朝でも、プライベートターミナルから快適にご出発いただけます。
                </p>
              </CardContent>
            </Card>
            
            <Card className="glass-card text-center">
              <CardContent className="p-8">
                <div className="w-16 h-16 bg-gradient-gold rounded-full flex items-center justify-center mx-auto mb-6">
                  <Shield className="w-8 h-8 text-infinity-black" />
                </div>
                <h3 className="text-xl font-bold mb-4 metallic-text">最高級セキュリティ</h3>
                <p className="text-muted-foreground">
                  国際基準を超える安全管理システム。経験豊富なパイロットと
                  最新の機体メンテナンスで、安心してご利用いただけます。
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
            <span className="metallic-text">空の無限体験へ</span>
          </h2>
          <p className="text-xl text-muted-foreground mb-8">
            Infinity Rideメンバー限定。プライベートジェットで新たな移動の次元を体験してください。
          </p>
          <Button 
            size="lg"
            className="bg-gradient-gold text-infinity-black hover:gold-glow px-12 py-6 text-xl"
          >
            メンバーシップで予約開始
          </Button>
        </div>
      </section>
    </div>
  );
}