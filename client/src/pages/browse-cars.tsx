import { useQuery } from "@tanstack/react-query";
import { VehicleCard } from "@/components/vehicle-card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Car, Crown, Zap, Star, Filter, Search } from "lucide-react";
import { useState } from "react";
import type { Vehicle } from "@shared/schema";

export default function BrowseCars() {
  const [searchTerm, setSearchTerm] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("all");
  const [showInvitationModal, setShowInvitationModal] = useState(false);

  const { data: vehicles = [], isLoading } = useQuery({
    queryKey: ["/api/vehicles/available"],
  });

  const filteredVehicles = vehicles.filter((vehicle: Vehicle) => {
    const matchesSearch = vehicle.make.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         vehicle.model.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = categoryFilter === "all" || vehicle.category === categoryFilter;
    return matchesSearch && matchesCategory;
  });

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

  if (isLoading) {
    return (
      <div className="min-h-screen bg-infinity-black pt-20 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto mb-4"></div>
          <p className="text-muted-foreground">車両情報を読み込み中...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-infinity-black pt-20">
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

      {/* Filters */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex flex-col md:flex-row gap-4 mb-8">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
            <Input
              placeholder="車種・メーカーで検索..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10 bg-infinity-black/50 border-primary/30"
            />
          </div>
          <div className="flex items-center gap-2">
            <Filter className="h-4 w-4 text-muted-foreground" />
            <Select value={categoryFilter} onValueChange={setCategoryFilter}>
              <SelectTrigger className="w-40 bg-infinity-black/50 border-primary/30">
                <SelectValue placeholder="カテゴリー" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">すべて</SelectItem>
                <SelectItem value="luxury">ラグジュアリー</SelectItem>
                <SelectItem value="sports">スポーツ</SelectItem>
                <SelectItem value="exotic">エキゾチック</SelectItem>
                <SelectItem value="premium">プレミアム</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>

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
            const count = vehicles.filter((v: Vehicle) => v.category === category).length;
            if (count === 0) return null;
            return (
              <Badge 
                key={category}
                variant={categoryFilter === category ? "default" : "outline"}
                className="flex items-center gap-1 cursor-pointer"
                onClick={() => setCategoryFilter(categoryFilter === category ? "all" : category)}
              >
                {icon}
                {getCategoryLabel(category)} ({count})
              </Badge>
            );
          })}
        </div>

        {/* Vehicle Grid */}
        {filteredVehicles.length === 0 ? (
          <div className="text-center py-16">
            <Car className="h-16 w-16 text-muted-foreground mx-auto mb-4" />
            <h3 className="text-xl font-semibold mb-2">該当する車両が見つかりません</h3>
            <p className="text-muted-foreground mb-4">検索条件を変更してお試しください</p>
            <Button 
              onClick={() => {
                setSearchTerm("");
                setCategoryFilter("all");
              }}
              variant="outline"
            >
              フィルターをリセット
            </Button>
          </div>
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredVehicles.map((vehicle: Vehicle) => (
              <VehicleCard
                key={vehicle.id}
                vehicle={vehicle}
                onViewDetails={() => {
                  // Show invitation modal instead of booking
                  setShowInvitationModal(true);
                }}
                onBook={() => {
                  // Show invitation modal instead of booking
                  setShowInvitationModal(true);
                }}
              />
            ))}
          </div>
        )}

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
    </div>
  );
}