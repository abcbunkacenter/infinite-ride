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

// Import aircraft images
import hondaJetImage from "@assets/Honda HondaJet Elite.jpg";
import cessnaJetImage from "@assets/Cessna Citation CJ3+.jpg";
import embraerImage from "@assets/Embraer Phenom 300.jpg";
import cessnaMustangImage from "@assets/Cessna Citation Mustang.jpg";

export default function PrivateAircraft() {
  const aircraftFleet = [
    {
      id: 1,
      name: "ホンダジェット エリート",
      category: "light-jet",
      capacity: "最大7名",
      range: "2,625km",
      cruiseSpeed: "778km/h",
      features: ["最新エンジン技術", "燃費効率抜群", "静粛性キャビン", "日本製の誇り"],
      routes: ["東京⇄札幌", "大阪⇄福岡", "名古屋⇄鹿児島"],
      image: hondaJetImage
    },
    {
      id: 2,
      name: "セスナ サイテーション CJ3+",
      category: "light-jet", 
      capacity: "最大9名",
      range: "3,580km",
      cruiseSpeed: "815km/h",
      features: ["広々としたキャビン", "高速Wi-Fi", "プレミアムレザーシート", "先進アビオニクス"],
      routes: ["東京⇄沖縄", "札幌⇄鹿児島", "仙台⇄那覇"],
      image: cessnaJetImage
    },
    {
      id: 3,
      name: "エンブラエル フェノム 300",
      category: "light-jet",
      capacity: "最大10名",
      range: "3,650km", 
      cruiseSpeed: "839km/h",
      features: ["最大キャビン容積", "ムードライティング", "エンターテイメントシステム", "最新安全装備"],
      routes: ["東京⇄石垣島", "大阪⇄稚内", "福岡⇄根室"],
      image: embraerImage
    },
    {
      id: 4,
      name: "セスナ サイテーション マスタング",
      category: "very-light-jet",
      capacity: "最大6名",
      range: "2,130km",
      cruiseSpeed: "630km/h",
      features: ["コンパクト設計", "運航コスト効率", "短滑走路対応", "シンプル操作"],
      routes: ["東京⇄広島", "大阪⇄青森", "名古屋⇄高知"],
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
            Phase 2: 空のリムジン
          </Badge>
          
          <h1 className="text-5xl md:text-7xl font-bold mb-6" style={{ fontFamily: 'Playfair Display, serif' }}>
            <span className="block text-white">空の</span>
            <span className="block metallic-text">無限体験</span>
          </h1>
          
          <p className="text-xl md:text-2xl text-muted-foreground mb-8 max-w-4xl mx-auto leading-relaxed">
            日本全国を結ぶ空のリムジンサービス。インフェネットライドから、あなたの望む目的地まで、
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
              <span>叙兄雨男の庵</span>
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
                  2025年、インフェネットライドは単なる高級車シェアリングサービスを超越し、
                  日本における究極の移動体験プラットフォームへと進化しました。
                </p>
                <p>
                  Phase 2では、奄美大島の秘境「叙兄雨男の庵」を中心とした
                  空のリムジン・シャトルサービスを開始。
                  日本全国のどこからでも、あなたのプライベート空間で
                  この特別なリゾートへと導きます。
                </p>
                <p>
                  朝は東京の高級車で空港へ、昼は叙兄雨男の庵の清らかな空気を満喫し、
                  夕刻には再び空のリムジンで次の目的地へ。
                  これが、インフェネットライドが提案する「無限の移動体験」です。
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
                      <h3 className="text-2xl font-bold metallic-text">叙兄雨男の庵</h3>
                      <p className="text-muted-foreground">信州の隠れた楽園</p>
                    </div>
                  </div>
                  
                  <div className="space-y-4">
                    <div className="flex items-center space-x-3">
                      <MapPin className="w-5 h-5 text-primary" />
                      <span>奄美大島</span>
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
          
          <div className="grid lg:grid-cols-2 xl:grid-cols-4 gap-8">
            {aircraftFleet.map((aircraft) => (
              <Card key={aircraft.id} className="glass-card hover-lift">
                <div className="aspect-video rounded-t-lg overflow-hidden">
                  <img 
                    src={aircraft.image} 
                    alt={aircraft.name}
                    className="w-full h-full object-cover"
                  />
                </div>
                
                <CardHeader>
                  <CardTitle className="text-xl metallic-text">{aircraft.name}</CardTitle>
                  <Badge variant="outline" className="w-fit">
                    {aircraft.category === "light-jet" ? "ライトジェット" : 
                     aircraft.category === "very-light-jet" ? "超軽量ジェット" : "ジェット機"}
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
            インフェネットライドメンバー限定。空のリムジンで新たな移動の次元を体験してください。
          </p>
          <Button 
            size="lg"
            className="bg-gradient-gold text-infinity-black hover:gold-glow px-12 py-6 text-xl"
            onClick={() => window.location.href = '/invitation'}
          >
            招待コードでメンバーになる
          </Button>
        </div>
      </section>
    </div>
  );
}