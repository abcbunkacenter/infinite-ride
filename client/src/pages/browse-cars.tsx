import { Navigation } from "@/components/navigation";
import { VehicleCard } from "@/components/vehicle-card";
import { VehicleDetailsModal } from "@/components/vehicle-details-modal";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Car, Crown, Zap, Star, Lock, Key } from "lucide-react";
import { useState } from "react";
import { Link } from "wouter";
import { useAuth } from "@/hooks/useAuth";
import type { Vehicle } from "@shared/schema";

// Import vehicle images
import ferrariImage from "@assets/Leonardo_Phoenix_10_A_candid_natural_light_photograph_of_a_202_1.jpg";
import lamborghiniImage from "@assets/Leonardo_Phoenix_10_A_candid_photography_shot_of_a_2023_Lambor_0.jpg";
import bentleyImage from "@assets/Leonardo_Phoenix_10_A_candid_photography_capture_of_a_2023_Ben_0.jpg";
import porscheImage from "@assets/Leonardo_Phoenix_10_A_candid_photography_of_a_2023_Porsche_911_1.jpg";
import mclarenImage from "@assets/Leonardo_Phoenix_10_A_candid_photography_image_of_a_2023_McLar_1.jpg";
import astonMartinImage from "@assets/Leonardo_Phoenix_10_A_candid_photography_style_image_featuring_0 (1).jpg";
import hondaNsxImage from "@assets/Honda NSX.jpg";
import lexusRcfImage from "@assets/Lexus RC F Track Edition 2024.jpg";
import nissanGtrImage from "@assets/Nissan GT-R NISMO R35 Final Edition.jpg";
import toyotaSupraImage from "@assets/Toyota GR Supra A90.jpg";

export default function BrowseCars() {
  const [showInvitationModal, setShowInvitationModal] = useState(false);

  // Complete luxury vehicle collection - Original European + New Japanese cars
  const vehicles = [
    // Original European vehicles
    {
      id: 1,
      make: "Ferrari",
      model: "F8 Tributo",
      year: 2023,
      category: "exotic" as const,
      color: "ロッソコルサ",
      location: "菊田駅香取神宮前",
      images: [ferrariImage],
      features: ["V8ツインターボ", "カーボンファイバー", "Fトラック", "アダプティブサスペンション"],
      isAvailable: true
    },
    {
      id: 2,
      make: "Lamborghini",
      model: "Huracán EVO",
      year: 2023,
      category: "exotic" as const,
      color: "アランチョボレアス",
      location: "菊田駅香取神宮前",
      images: [lamborghiniImage],
      features: ["V10自然吸気", "4WD", "LDVI", "パフォーマンストラクション"],
      isAvailable: true
    },
    {
      id: 3,
      make: "Bentley",
      model: "Continental GT",
      year: 2023,
      category: "luxury" as const,
      color: "ミッドナイトエメラルド",
      location: "菊田駅香取神宮前",
      images: [bentleyImage],
      features: ["W12ツインターボ", "マッサージシート", "ナイムレザー", "パノラマルーフ"],
      isAvailable: true
    },
    {
      id: 4,
      make: "Porsche",
      model: "911 Turbo S",
      year: 2023,
      category: "sports" as const,
      color: "GTシルバーメタリック",
      location: "菊田駅香取神宮前",
      images: [porscheImage],
      features: ["ツインターボフラット6", "PDK", "スポーツクロノ", "PASM"],
      isAvailable: true
    },
    // New Japanese vehicles
    {
      id: 5,
      make: "Honda",
      model: "NSX",
      year: 2023,
      category: "exotic" as const,
      color: "インディ イエロー パール",
      location: "菊田駅香取神宮前",
      images: [hondaNsxImage],
      features: ["ハイブリッドシステム", "スポーツハイブリッドSH-AWD", "カーボンファイバー", "QUIET/SPORT/SPORT+/TRACKモード"],
      isAvailable: true
    },
    {
      id: 6,
      make: "Lexus",
      model: "RC F Track Edition",
      year: 2024,
      category: "sports" as const,
      color: "マットネプチューンブルー",
      location: "菊田駅香取神宮前",
      images: [lexusRcfImage],
      features: ["5.0L V8自然吸気", "TVD", "カーボンファイバーパーツ", "BBS鍛造ホイール"],
      isAvailable: true
    },
    {
      id: 7,
      make: "Nissan",
      model: "GT-R NISMO R35 Final Edition",
      year: 2023,
      category: "sports" as const,
      color: "スティルスグレー",
      location: "菊田駅香取神宮前",
      images: [nissanGtrImage],
      features: ["VR38DETTツインターボ", "ATTESA E-TS Pro", "ビルシュタインダンパー", "レカロシート"],
      isAvailable: true
    },
    {
      id: 8,
      make: "Toyota",
      model: "GR Supra A90",
      year: 2023,
      category: "sports" as const,
      color: "ライトニング イエロー",
      location: "菊田駅香取神宮前",
      images: [toyotaSupraImage],
      features: ["3.0L直6ツインターボ", "アダプティブサスペンション", "ブレンボブレーキ", "ミシュランパイロットスーパースポーツ"],
      isAvailable: true
    }
  ];

  const { isAuthenticated } = useAuth();
  const [selectedCategory, setSelectedCategory] = useState<string>("all");
  const [selectedVehicle, setSelectedVehicle] = useState<Vehicle | null>(null);
  const [isDetailsModalOpen, setIsDetailsModalOpen] = useState(false);

  const handleViewDetails = (vehicle: Vehicle) => {
    setSelectedVehicle(vehicle);
    setIsDetailsModalOpen(true);
  };

  const handleBookVehicle = (vehicle: Vehicle) => {
    if (!isAuthenticated) {
      // Redirect to invitation page for non-members
      window.location.href = '/invitation';
      return;
    }
    console.log("Book vehicle:", vehicle);
  };

  const handleCloseModal = () => {
    setIsDetailsModalOpen(false);
    setSelectedVehicle(null);
  };

  const categoryIcons = {
    luxury: <Crown className="h-4 w-4" />,
    sports: <Zap className="h-4 w-4" />,
    exotic: <Star className="h-4 w-4" />,
    premium: <Car className="h-4 w-4" />
  };

  const getCategoryLabel = (category: string) => {
    const labels = {
      luxury: "ラグジュアリー",
      sports: "スポーツ",
      exotic: "エキゾチック", 
      premium: "プレミアム"
    };
    return labels[category as keyof typeof labels] || category;
  };

  return (
    <div className="min-h-screen bg-infinity-black">
      <Navigation />
      {/* Exclusive Membership Banner for Non-Members */}
      {!isAuthenticated && (
        <div className="relative bg-gradient-to-r from-primary/20 to-purple-600/20 border-b border-primary/30">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-4">
                <Lock className="w-8 h-8 text-primary" />
                <div>
                  <h3 className="text-xl font-bold text-white">排他的メンバーシップクラブ</h3>
                  <p className="text-gray-300">これらの車両を運転するには招待コードが必要です</p>
                </div>
              </div>
              <Link href="/invitation">
                <Button className="bg-gradient-gold text-infinity-black hover:gold-glow flex items-center space-x-2">
                  <Key className="w-4 h-4" />
                  <span>招待コードで参加</span>
                </Button>
              </Link>
            </div>
          </div>
        </div>
      )}

      {/* Hero Section */}
      <div className="relative overflow-hidden bg-gradient-to-r from-infinity-black to-infinity-black/80 py-16">
        <div className="absolute inset-0 bg-gradient-to-r from-primary/5 to-transparent"></div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-6xl font-bold mb-6 metallic-text" style={{ fontFamily: 'Playfair Display, serif' }}>
            プレミアム車両フリート
          </h1>
          <p className="text-xl md:text-2xl text-muted-foreground mb-8 max-w-3xl mx-auto">
            世界最高級の車両コレクション。フェラーリ、ランボルギーニ、ベントレーなど、
            憧れのスーパーカーを体験できます。
          </p>
          
          {/* Invitation CTA */}
          <Card className="max-w-2xl mx-auto bg-gradient-to-r from-primary/10 to-infinity-black/50 border-primary/30">
            <CardHeader>
              <CardTitle className="text-primary text-xl">
                🎯 招待制メンバーシップ
              </CardTitle>
              <CardDescription className="text-muted-foreground">
                これらの車両をレンタルするには、既存メンバーからの招待が必要です。
                下記から招待コードをお持ちの方はご登録ください。
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Button 
                onClick={() => setShowInvitationModal(true)}
                className="bg-gradient-gold text-infinity-black hover:gold-glow w-full md:w-auto"
              >
                招待コードで参加
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">

        {/* Vehicle Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          <Card className="bg-infinity-black/50 border-primary/30">
            <CardContent className="p-4 text-center">
              <div className="text-2xl font-bold text-primary">{vehicles.length}</div>
              <div className="text-sm text-muted-foreground">総車両数</div>
            </CardContent>
          </Card>
          <Card className="bg-infinity-black/50 border-primary/30">
            <CardContent className="p-4 text-center">
              <div className="text-2xl font-bold text-primary">
                {new Set(vehicles.map((v: Vehicle) => v.make)).size}
              </div>
              <div className="text-sm text-muted-foreground">ブランド数</div>
            </CardContent>
          </Card>
          <Card className="bg-infinity-black/50 border-primary/30">
            <CardContent className="p-4 text-center">
              <div className="text-2xl font-bold text-primary">
                ¥{Math.min(...vehicles.map((v: Vehicle) => parseInt(v.dailyRate))).toLocaleString()}〜
              </div>
              <div className="text-sm text-muted-foreground">1日レンタル料</div>
            </CardContent>
          </Card>
          <Card className="bg-infinity-black/50 border-primary/30">
            <CardContent className="p-4 text-center">
              <div className="text-2xl font-bold text-primary">24/7</div>
              <div className="text-sm text-muted-foreground">コンシェルジュ</div>
            </CardContent>
          </Card>
        </div>

        {/* Category Badges */}
        <div className="flex flex-wrap gap-2 mb-8">
          {Object.entries(categoryIcons).map(([category, icon]) => {
            const count = vehicles.filter((v: any) => v.category === category).length;
            if (count === 0) return null;
            return (
              <Badge 
                key={category}
                variant="outline"
                className="flex items-center gap-1"
              >
                {icon}
                {getCategoryLabel(category)} ({count})
              </Badge>
            );
          })}
        </div>

        {/* Vehicle Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {vehicles.map((vehicle: any) => (
            <VehicleCard
              key={vehicle.id}
              vehicle={vehicle}
              onViewDetails={handleViewDetails}
              onBook={handleBookVehicle}
            />
          ))}
        </div>

        {/* Call to Action */}
        <div className="text-center py-16">
          <Card className="max-w-3xl mx-auto bg-gradient-to-r from-primary/10 to-infinity-black/50 border-primary/30">
            <CardHeader>
              <CardTitle className="text-2xl metallic-text" style={{ fontFamily: 'Playfair Display, serif' }}>
                これらの極上車両を運転してみませんか？
              </CardTitle>
              <CardDescription className="text-lg text-muted-foreground">
                既存メンバーからの招待でInfinity Ridesクラブに参加し、
                世界最高級のカーシェアリング体験をお楽しみください。
              </CardDescription>
            </CardHeader>
            <CardContent className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button 
                onClick={() => setShowInvitationModal(true)}
                className="bg-gradient-gold text-infinity-black hover:gold-glow"
              >
                招待コードで参加
              </Button>
              <Button 
                variant="outline"
                onClick={() => window.location.href = '#'}
                className="border-primary text-primary hover:bg-primary hover:text-primary-foreground"
              >
                詳細情報
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Invitation Modal Placeholder */}
      {showInvitationModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <Card className="max-w-md w-full bg-infinity-black border-primary/30">
            <CardHeader>
              <CardTitle className="text-primary">招待制メンバーシップ</CardTitle>
              <CardDescription>
                既存メンバーからの招待コードが必要です
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <Input placeholder="招待コードを入力" className="bg-infinity-black/50 border-primary/30" />
              <div className="flex gap-2">
                <Button className="flex-1 bg-gradient-gold text-infinity-black">
                  参加申請
                </Button>
                <Button 
                  variant="outline" 
                  onClick={() => setShowInvitationModal(false)}
                  className="border-primary/30"
                >
                  キャンセル
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      )}

      {/* Vehicle Details Modal */}
      <VehicleDetailsModal
        vehicle={selectedVehicle}
        isOpen={isDetailsModalOpen}
        onClose={handleCloseModal}
        onBook={handleBookVehicle}
      />
    </div>
  );
}