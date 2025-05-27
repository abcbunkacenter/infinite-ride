import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Car, Calendar, MapPin, Gauge, Star, Clock, Trophy, Heart, Lock, Key } from "lucide-react";
import { useAuth } from "@/hooks/useAuth";
import type { Vehicle } from "@shared/schema";

interface VehicleDetailsModalProps {
  vehicle: Vehicle | null;
  isOpen: boolean;
  onClose: () => void;
  onBook?: (vehicle: Vehicle) => void;
}

export function VehicleDetailsModal({ vehicle, isOpen, onClose, onBook }: VehicleDetailsModalProps) {
  if (!vehicle) return null;

  const { isAuthenticated } = useAuth();

  const getVehicleDetails = (vehicleId: number) => {
    const details = {
      1: { // Ferrari 488 GTB
        history: "フェラーリ 488 GTBは、2015年に発表されたフェラーリの代表的なミッドシップスポーツカーです。458 イタリアの後継車として開発され、マラネロの職人たちが手作業で組み立てる究極のイタリアンスーパーカーです。",
        specifications: {
          engine: "3.9L V8 ツインターボ",
          power: "670馬力 / 760Nm",
          acceleration: "0-100km/h: 3.0秒",
          topSpeed: "330km/h",
          transmission: "7速デュアルクラッチ",
          weight: "1,370kg"
        },
        stories: [
          "488 GTBの開発には、フェラーリのF1技術が惜しみなく投入されました。エンジンは3年連続でインターナショナル・エンジン・オブ・ザ・イヤーを受賞した名機です。",
          "このモデルは、フェラーリ創設者エンツォ・フェラーリの「美しくなければフェラーリではない」という哲学を完璧に体現しています。",
          "488 GTBは映画「スパイダーマン：ホームカミング」にも登場し、世界中のスーパーカーファンを魅了しました。"
        ],
        trivia: "「488」という名前は、1気筒あたりの排気量488ccに由来しています。これはフェラーリの伝統的な命名法です。"
      },
      2: { // Lamborghini Huracán
        history: "ランボルギーニ ウラカンは、2014年に発表されたランボルギーニの入門モデルでありながら、圧倒的な性能を誇るスーパーカーです。サンタアガタ・ボロニェーゼの工場で一台一台丁寧に製造されています。",
        specifications: {
          engine: "5.2L V10 自然吸気",
          power: "640馬力 / 600Nm",
          acceleration: "0-100km/h: 2.9秒",
          topSpeed: "325km/h",
          transmission: "7速デュアルクラッチ",
          weight: "1,422kg"
        },
        stories: [
          "ウラカンの名前は、1879年にスペインで活躍した伝説的な闘牛「Huracán」に由来します。この牛は勇敢さで知られていました。",
          "V10エンジンは、ランボルギーニとアウディの共同開発によるもので、10,000回転まで回る芸術品のようなエンジンです。",
          "ウラカンは警察車両としても採用されており、イタリア警察やドバイ警察で実際に使用されています。"
        ],
        trivia: "ウラカンのヘッドライトは、アングリーアイズと呼ばれる攻撃的なデザインで、ランボルギーニの新しいデザイン言語となりました。"
      },
      3: { // Bentley Continental GT
        history: "ベントレー コンチネンタル GTは、2003年に初代が登場して以来、ラグジュアリーグランドツーリングカーの頂点に君臨し続けています。英国クルーの工場で、熟練の職人により手作業で製造される最高級の自動車です。",
        specifications: {
          engine: "6.0L W12 ツインターボ",
          power: "635馬力 / 900Nm",
          acceleration: "0-100km/h: 3.7秒",
          topSpeed: "333km/h",
          transmission: "8速デュアルクラッチ",
          weight: "2,244kg"
        },
        stories: [
          "ベントレーの職人たちは、一台のコンチネンタル GTの内装を仕上げるのに130時間を費やします。レザーシートは17頭の牛の皮を使用しています。",
          "W12エンジンは、まるで2つのV6エンジンを結合したような構造で、その滑らかさは「シルクのよう」と評されます。",
          "コンチネンタル GTは、ジェームズ・ボンド映画やミッション・インポッシブルシリーズにも登場し、エレガントなヴィランカーとして活躍しました。"
        ],
        trivia: "ベントレーのダイヤモンド・キルティング・パターンは、シャネルのバッグからインスピレーションを得たと言われています。"
      },
      4: { // Porsche 911 Turbo S
        history: "ポルシェ 911 ターボ Sは、1975年に初代930型ターボが登場して以来、スポーツカーの代名詞として進化を続けてきました。ドイツ・シュトゥットガルトで製造される、エンジニアリングの傑作です。",
        specifications: {
          engine: "3.8L フラット6 ツインターボ",
          power: "650馬力 / 800Nm",
          acceleration: "0-100km/h: 2.7秒",
          topSpeed: "330km/h",
          transmission: "8速PDK",
          weight: "1,640kg"
        },
        stories: [
          "911のリアエンジン・レイアウトは、当初は「間違った設計」と批判されましたが、今では911の魂そのものとなっています。",
          "ターボ Sのフラット6エンジンは、ル・マン24時間レースで培われた技術が注ぎ込まれた、音響的にも美しいエンジンです。",
          "911は50年以上にわたって基本デザインを変えていない唯一のスポーツカーで、その継続性は自動車史上の奇跡とされています。"
        ],
        trivia: "911の緊急電話番号との偶然の一致により、アメリカでは一時期914と呼ばれそうになりましたが、結果的に911のままとなりました。"
      },
      5: { // McLaren 720S
        history: "マクラーレン 720Sは、2017年に発表されたマクラーレンのスーパーシリーズの一員で、F1技術を直接フィードバックした革新的なスーパーカーです。イギリス・ウォーキングの最新工場で製造されています。",
        specifications: {
          engine: "4.0L V8 ツインターボ",
          power: "720馬力 / 770Nm",
          acceleration: "0-100km/h: 2.8秒",
          topSpeed: "341km/h",
          transmission: "7速デュアルクラッチ",
          weight: "1,283kg"
        },
        stories: [
          "720Sのカーボンファイバー・モノコックは、マクラーレンF1チームと同じ技術を使用して製造されており、究極の軽量化を実現しています。",
          "アクティブ・エアロダイナミクスシステムは、速度に応じて自動的に車体の空力特性を最適化し、まるで生きているかのような動きを見せます。",
          "720Sの開発チームには元F1ドライバーも参加しており、サーキットでのリアルな走行フィールを追求しました。"
        ],
        trivia: "720Sのドアは、マクラーレン独自のディヘドラル・ドアで、90度に開くその姿は「蝶の羽」と呼ばれています。"
      },
      6: { // Aston Martin DB11
        history: "アストンマーティン DB11は、2016年に発表されたアストンマーティンの新世代を代表するグランドツアラーです。イギリス・ゲイドンの工場で、伝統的な手工芸技術と最新テクノロジーを融合して製造されています。",
        specifications: {
          engine: "5.2L V12 ツインターボ",
          power: "630馬力 / 700Nm",
          acceleration: "0-100km/h: 3.9秒",
          topSpeed: "322km/h",
          transmission: "8速オートマチック",
          weight: "1,770kg"
        },
        stories: [
          "DB11は、ジェームズ・ボンドの愛車として知られるアストンマーティンの新章を開いた記念すべきモデルです。映画007シリーズでも活躍しています。",
          "V12エンジンは、アストンマーティン自社開発で、その美しい排気音は「天使の歌声」と称されています。",
          "DB11の内装は、英国の最高級レザーとウッドパネルを使用し、一台一台に職人の魂が込められています。"
        ],
        trivia: "DBシリーズの名前は、アストンマーティンの元オーナーであるデビッド・ブラウン（David Brown）の頭文字に由来しています。"
      }
    };
    return details[vehicleId as keyof typeof details] || details[1];
  };

  const details = getVehicleDetails(vehicle.id);
  const categoryColors = {
    luxury: "bg-primary/20 text-primary",
    sports: "bg-red-500/20 text-red-400",
    exotic: "bg-purple-500/20 text-purple-400",
    premium: "bg-blue-500/20 text-blue-400",
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-4xl max-h-[90vh] bg-infinity-black border-primary/30">
        <DialogHeader className="space-y-4">
          <div className="flex items-center justify-between">
            <DialogTitle className="text-2xl font-bold text-white" style={{ fontFamily: 'Playfair Display, serif' }}>
              {vehicle.make} {vehicle.model}
            </DialogTitle>
            <Badge className={categoryColors[vehicle.category] || categoryColors.luxury}>
              {vehicle.category.charAt(0).toUpperCase() + vehicle.category.slice(1)}
            </Badge>
          </div>
          
          <div className="relative">
            <img 
              src={vehicle.images?.[0] || ""}
              alt={`${vehicle.make} ${vehicle.model}`}
              className="w-full h-64 object-cover rounded-lg"
            />
            <div className="absolute top-4 left-4 bg-black/80 backdrop-blur-sm rounded-lg px-3 py-2">
              <span className="text-white font-semibold">{vehicle.year}</span>
            </div>
          </div>
        </DialogHeader>

        <ScrollArea className="max-h-[60vh]">
          <div className="space-y-6 pr-4">
            {/* Basic Info */}
            <div className="grid grid-cols-2 gap-4">
              <div className="flex items-center space-x-2 text-muted-foreground">
                <MapPin className="w-4 h-4 text-primary" />
                <span className="text-white">{vehicle.location}</span>
              </div>
              <div className="flex items-center space-x-2 text-muted-foreground">
                <Car className="w-4 h-4 text-primary" />
                <span className="text-white">{vehicle.color}</span>
              </div>
            </div>

            <Separator className="bg-primary/30" />

            {/* Vehicle History */}
            <div className="space-y-3">
              <h3 className="text-xl font-semibold text-primary flex items-center">
                <Clock className="w-5 h-5 mr-2" />
                車両の歴史
              </h3>
              <p className="text-gray-300 leading-relaxed">{details.history}</p>
            </div>

            <Separator className="bg-primary/30" />

            {/* Technical Specifications */}
            <div className="space-y-3">
              <h3 className="text-xl font-semibold text-primary flex items-center">
                <Gauge className="w-5 h-5 mr-2" />
                技術仕様
              </h3>
              <div className="grid grid-cols-2 gap-4">
                {Object.entries(details.specifications).map(([key, value]) => (
                  <div key={key} className="bg-primary/10 rounded-lg p-3">
                    <div className="text-sm text-muted-foreground capitalize">{key}</div>
                    <div className="text-white font-semibold">{value}</div>
                  </div>
                ))}
              </div>
            </div>

            <Separator className="bg-primary/30" />

            {/* Fascinating Stories */}
            <div className="space-y-3">
              <h3 className="text-xl font-semibold text-primary flex items-center">
                <Star className="w-5 h-5 mr-2" />
                興味深いエピソード
              </h3>
              <div className="space-y-3">
                {details.stories.map((story, index) => (
                  <div key={index} className="bg-primary/5 rounded-lg p-4 border-l-4 border-primary">
                    <p className="text-gray-300 leading-relaxed">{story}</p>
                  </div>
                ))}
              </div>
            </div>

            <Separator className="bg-primary/30" />

            {/* Fun Trivia */}
            <div className="space-y-3">
              <h3 className="text-xl font-semibold text-primary flex items-center">
                <Trophy className="w-5 h-5 mr-2" />
                豆知識
              </h3>
              <div className="bg-gradient-to-r from-primary/20 to-purple-500/20 rounded-lg p-4">
                <p className="text-gray-300 leading-relaxed font-medium">{details.trivia}</p>
              </div>
            </div>

            {/* Features */}
            {vehicle.features && vehicle.features.length > 0 && (
              <>
                <Separator className="bg-primary/30" />
                <div className="space-y-3">
                  <h3 className="text-xl font-semibold text-primary flex items-center">
                    <Heart className="w-5 h-5 mr-2" />
                    主な装備
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {vehicle.features.map((feature, index) => (
                      <Badge key={index} variant="secondary" className="bg-primary/20 text-primary border-primary/30">
                        {feature}
                      </Badge>
                    ))}
                  </div>
                </div>
              </>
            )}
          </div>
        </ScrollArea>

        <div className="flex gap-3 pt-4 border-t border-primary/30">
          <Button 
            variant="outline" 
            onClick={onClose}
            className="flex-1 border-primary/30 text-primary hover:bg-primary hover:text-primary-foreground"
          >
            閉じる
          </Button>
          {!isAuthenticated ? (
            <Button 
              onClick={() => window.location.href = '/invitation'}
              className="flex-1 bg-gradient-to-r from-primary/80 to-purple-600/80 text-white hover:from-primary hover:to-purple-600 flex items-center justify-center space-x-2"
            >
              <Lock className="w-4 h-4" />
              <span>招待コードで運転を始める</span>
            </Button>
          ) : (
            vehicle.isAvailable && onBook && (
              <Button 
                onClick={() => onBook(vehicle)}
                className="flex-1 bg-gradient-gold text-infinity-black hover:gold-glow"
              >
                この車両を予約する
              </Button>
            )
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
}