import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Car, MapPin, Gauge, Star, Clock, Trophy, Heart, Lock } from "lucide-react";
import { useAuth } from "@/hooks/useAuth";
import type { Vehicle } from "@shared/schema";
import { T, useT, L, localize } from "./T";
import { useLanguage } from "@/lib/language-context";

interface VehicleDetailsModalProps {
  vehicle: Vehicle | null;
  isOpen: boolean;
  onClose: () => void;
  onBook?: (vehicle: Vehicle) => void;
}

export function VehicleDetailsModal({ vehicle, isOpen, onClose, onBook }: VehicleDetailsModalProps) {
  if (!vehicle) return null;

  const { isAuthenticated } = useAuth();
  const { language } = useLanguage();
  const t = useT();

  const getVehicleDetails = (vehicleId: number) => {
    const details = {
      1: {
        historyEN: "The Ferrari 488 GTB, unveiled in 2015, is Ferrari's iconic mid-engine sports car. Developed as the successor to the 458 Italia, it is the ultimate Italian supercar — assembled by hand by the craftsmen of Maranello.",
        historyJA: "フェラーリ 488 GTBは、2015年に発表されたフェラーリの代表的なミッドシップスポーツカーです。458 イタリアの後継車として開発され、マラネロの職人たちが手作業で組み立てる究極のイタリアンスーパーカーです。",
        specifications: [
          { key: "engine", EN: "3.9L V8 Twin Turbo", JA: "3.9L V8 ツインターボ" },
          { key: "power", EN: "670 hp / 760 Nm", JA: "670馬力 / 760Nm" },
          { key: "acceleration", EN: "0–100 km/h: 3.0 sec", JA: "0-100km/h: 3.0秒" },
          { key: "topSpeed", EN: "330 km/h", JA: "330km/h" },
          { key: "transmission", EN: "7-speed DCT", JA: "7速デュアルクラッチ" },
          { key: "weight", EN: "1,370 kg", JA: "1,370kg" },
        ],
        storiesEN: [
          "The development of the 488 GTB incorporated Ferrari's F1 technology without reservation. The engine won the International Engine of the Year award for three consecutive years.",
          "This model perfectly embodies the philosophy of Ferrari's founder Enzo Ferrari: 'If it is not beautiful, it is not a Ferrari.'",
          "The 488 GTB appeared in the film 'Spider-Man: Homecoming,' captivating supercar enthusiasts around the world."
        ],
        storiesJA: [
          "488 GTBの開発には、フェラーリのF1技術が惜しみなく投入されました。エンジンは3年連続でインターナショナル・エンジン・オブ・ザ・イヤーを受賞した名機です。",
          "このモデルは、フェラーリ創設者エンツォ・フェラーリの「美しくなければフェラーリではない」という哲学を完璧に体現しています。",
          "488 GTBは映画「スパイダーマン：ホームカミング」にも登場し、世界中のスーパーカーファンを魅了しました。"
        ],
        triviaEN: "The name '488' derives from 488cc displacement per cylinder — a nod to Ferrari's traditional naming convention.",
        triviaJA: "「488」という名前は、1気筒あたりの排気量488ccに由来しています。これはフェラーリの伝統的な命名法です。"
      },
      2: {
        historyEN: "The Lamborghini Huracán, unveiled in 2014, is Lamborghini's entry-level model — yet one that boasts overwhelming performance. Each car is lovingly crafted at the factory in Sant'Agata Bolognese.",
        historyJA: "ランボルギーニ ウラカンは、2014年に発表されたランボルギーニの入門モデルでありながら、圧倒的な性能を誇るスーパーカーです。サンタアガタ・ボロニェーゼの工場で一台一台丁寧に製造されています。",
        specifications: [
          { key: "engine", EN: "5.2L V10 NA", JA: "5.2L V10 自然吸気" },
          { key: "power", EN: "640 hp / 600 Nm", JA: "640馬力 / 600Nm" },
          { key: "acceleration", EN: "0–100 km/h: 2.9 sec", JA: "0-100km/h: 2.9秒" },
          { key: "topSpeed", EN: "325 km/h", JA: "325km/h" },
          { key: "transmission", EN: "7-speed DCT", JA: "7速デュアルクラッチ" },
          { key: "weight", EN: "1,422 kg", JA: "1,422kg" },
        ],
        storiesEN: [
          "The name Huracán comes from a legendary fighting bull that competed in Spain in 1879, renowned for its bravery.",
          "The V10 engine — co-developed by Lamborghini and Audi — revs to 10,000 rpm, a masterpiece of engineering.",
          "The Huracán has also been adopted as a police vehicle, currently in service with Italian and Dubai police forces."
        ],
        storiesJA: [
          "ウラカンの名前は、1879年にスペインで活躍した伝説的な闘牛「Huracán」に由来します。この牛は勇敢さで知られていました。",
          "V10エンジンは、ランボルギーニとアウディの共同開発によるもので、10,000回転まで回る芸術品のようなエンジンです。",
          "ウラカンは警察車両としても採用されており、イタリア警察やドバイ警察で実際に使用されています。"
        ],
        triviaEN: "The Huracán's headlights — nicknamed 'Angry Eyes' — introduced an aggressive design language that became Lamborghini's new identity.",
        triviaJA: "ウラカンのヘッドライトは、アングリーアイズと呼ばれる攻撃的なデザインで、ランボルギーニの新しいデザイン言語となりました。"
      },
      3: {
        historyEN: "Since the debut of the first generation in 2003, the Bentley Continental GT has reigned supreme at the pinnacle of luxury grand touring cars. It is manufactured by hand by skilled craftsmen at the Crewe factory in England.",
        historyJA: "ベントレー コンチネンタル GTは、2003年に初代が登場して以来、ラグジュアリーグランドツーリングカーの頂点に君臨し続けています。英国クルーの工場で、熟練の職人により手作業で製造される最高級の自動車です。",
        specifications: [
          { key: "engine", EN: "6.0L W12 Twin Turbo", JA: "6.0L W12 ツインターボ" },
          { key: "power", EN: "635 hp / 900 Nm", JA: "635馬力 / 900Nm" },
          { key: "acceleration", EN: "0–100 km/h: 3.7 sec", JA: "0-100km/h: 3.7秒" },
          { key: "topSpeed", EN: "333 km/h", JA: "333km/h" },
          { key: "transmission", EN: "8-speed DCT", JA: "8速デュアルクラッチ" },
          { key: "weight", EN: "2,244 kg", JA: "2,244kg" },
        ],
        storiesEN: [
          "Bentley's craftsmen spend 130 hours finishing the interior of a single Continental GT. The leather seats use the hides of 17 cattle.",
          "The W12 engine — structured like two V6 engines joined together — is described as 'smooth as silk.'",
          "The Continental GT appeared in James Bond and Mission: Impossible films as the epitome of elegant, menacing sophistication."
        ],
        storiesJA: [
          "ベントレーの職人たちは、一台のコンチネンタル GTの内装を仕上げるのに130時間を費やします。レザーシートは17頭の牛の皮を使用しています。",
          "W12エンジンは、まるで2つのV6エンジンを結合したような構造で、その滑らかさは「シルクのよう」と評されます。",
          "コンチネンタル GTは、ジェームズ・ボンド映画やミッション・インポッシブルシリーズにも登場し、エレガントなヴィランカーとして活躍しました。"
        ],
        triviaEN: "Bentley's diamond quilting pattern is said to have been inspired by a Chanel handbag.",
        triviaJA: "ベントレーのダイヤモンド・キルティング・パターンは、シャネルのバッグからインスピレーションを得たと言われています。"
      },
      4: {
        historyEN: "Since the first-generation 930 Turbo debuted in 1975, the Porsche 911 Turbo S has continually evolved as the synonym for sports cars. Manufactured in Stuttgart, Germany, it is a masterpiece of engineering.",
        historyJA: "ポルシェ 911 ターボ Sは、1975年に初代930型ターボが登場して以来、スポーツカーの代名詞として進化を続けてきました。ドイツ・シュトゥットガルトで製造される、エンジニアリングの傑作です。",
        specifications: [
          { key: "engine", EN: "3.8L Flat-6 Twin Turbo", JA: "3.8L フラット6 ツインターボ" },
          { key: "power", EN: "650 hp / 800 Nm", JA: "650馬力 / 800Nm" },
          { key: "acceleration", EN: "0–100 km/h: 2.7 sec", JA: "0-100km/h: 2.7秒" },
          { key: "topSpeed", EN: "330 km/h", JA: "330km/h" },
          { key: "transmission", EN: "8-speed PDK", JA: "8速PDK" },
          { key: "weight", EN: "1,640 kg", JA: "1,640kg" },
        ],
        storiesEN: [
          "The 911's rear-engine layout was initially criticized as a 'flawed design,' but it has since become the very soul of the 911.",
          "The Turbo S's flat-6 engine incorporates technology honed at the 24 Hours of Le Mans — beautiful not only in performance but in sound.",
          "The 911 is the only sports car to have maintained its fundamental design for over 50 years — a miracle in automotive history."
        ],
        storiesJA: [
          "911のリアエンジン・レイアウトは、当初は「間違った設計」と批判されましたが、今では911の魂そのものとなっています。",
          "ターボ Sのフラット6エンジンは、ル・マン24時間レースで培われた技術が注ぎ込まれた、音響的にも美しいエンジンです。",
          "911は50年以上にわたって基本デザインを変えていない唯一のスポーツカーで、その継続性は自動車史上の奇跡とされています。"
        ],
        triviaEN: "Due to a coincidence with the emergency number 911, it was nearly renamed '914' in the United States — but ultimately kept its iconic designation.",
        triviaJA: "911の緊急電話番号との偶然の一致により、アメリカでは一時期914と呼ばれそうになりましたが、結果的に911のままとなりました。"
      },
      5: {
        historyEN: "The McLaren 720S, unveiled in 2017 as part of McLaren's Super Series, is an innovative supercar with direct feedback from F1 technology. It is manufactured at McLaren's state-of-the-art factory in Woking, England.",
        historyJA: "マクラーレン 720Sは、2017年に発表されたマクラーレンのスーパーシリーズの一員で、F1技術を直接フィードバックした革新的なスーパーカーです。イギリス・ウォーキングの最新工場で製造されています。",
        specifications: [
          { key: "engine", EN: "4.0L V8 Twin Turbo", JA: "4.0L V8 ツインターボ" },
          { key: "power", EN: "720 hp / 770 Nm", JA: "720馬力 / 770Nm" },
          { key: "acceleration", EN: "0–100 km/h: 2.8 sec", JA: "0-100km/h: 2.8秒" },
          { key: "topSpeed", EN: "341 km/h", JA: "341km/h" },
          { key: "transmission", EN: "7-speed DCT", JA: "7速デュアルクラッチ" },
          { key: "weight", EN: "1,283 kg", JA: "1,283kg" },
        ],
        storiesEN: [
          "The 720S's carbon fiber monocoque is manufactured using the same technology as the McLaren F1 team, achieving ultimate weight reduction.",
          "The active aerodynamics system automatically optimizes airflow characteristics based on speed — as if the car itself were alive.",
          "Former F1 drivers participated in the 720S development team, pursuing an authentic track-driving feel."
        ],
        storiesJA: [
          "720Sのカーボンファイバー・モノコックは、マクラーレンF1チームと同じ技術を使用して製造されており、究極の軽量化を実現しています。",
          "アクティブ・エアロダイナミクスシステムは、速度に応じて自動的に車体の空力特性を最適化し、まるで生きているかのような動きを見せます。",
          "720Sの開発チームには元F1ドライバーも参加しており、サーキットでのリアルな走行フィールを追求しました。"
        ],
        triviaEN: "The 720S's doors — McLaren's unique dihedral design — open 90 degrees and are called 'butterfly wings.'",
        triviaJA: "720Sのドアは、マクラーレン独自のディヘドラル・ドアで、90度に開くその姿は「蝶の羽」と呼ばれています。"
      },
      6: {
        historyEN: "The Aston Martin DB11, unveiled in 2016, is a grand tourer representing Aston Martin's new generation. It is manufactured at the Gaydon factory in England, blending traditional craftsmanship with the latest technology.",
        historyJA: "アストンマーティン DB11は、2016年に発表されたアストンマーティンの新世代を代表するグランドツアラーです。イギリス・ゲイドンの工場で、伝統的な手工芸技術と最新テクノロジーを融合して製造されています。",
        specifications: [
          { key: "engine", EN: "5.2L V12 Twin Turbo", JA: "5.2L V12 ツインターボ" },
          { key: "power", EN: "630 hp / 700 Nm", JA: "630馬力 / 700Nm" },
          { key: "acceleration", EN: "0–100 km/h: 3.9 sec", JA: "0-100km/h: 3.9秒" },
          { key: "topSpeed", EN: "322 km/h", JA: "322km/h" },
          { key: "transmission", EN: "8-speed Automatic", JA: "8速オートマチック" },
          { key: "weight", EN: "1,770 kg", JA: "1,770kg" },
        ],
        storiesEN: [
          "The DB11 is a milestone model that opened a new chapter for Aston Martin — known as the car of James Bond. It also appears in the 007 film series.",
          "The V12 engine, developed in-house by Aston Martin, produces an exhaust note described as 'the voice of angels.'",
          "The DB11's interior uses the finest British leather and wood panels — the soul of a craftsman poured into each individual vehicle."
        ],
        storiesJA: [
          "DB11は、ジェームズ・ボンドの愛車として知られるアストンマーティンの新章を開いた記念すべきモデルです。映画007シリーズでも活躍しています。",
          "V12エンジンは、アストンマーティン自社開発で、その美しい排気音は「天使の歌声」と称されています。",
          "DB11の内装は、英国の最高級レザーとウッドパネルを使用し、一台一台に職人の魂が込められています。"
        ],
        triviaEN: "The 'DB' series name derives from the initials of David Brown, former owner of Aston Martin.",
        triviaJA: "DBシリーズの名前は、アストンマーティンの元オーナーであるデビッド・ブラウン（David Brown）の頭文字に由来しています。"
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
              {(() => {
                const catMap: Record<string, "vehicle_category_luxury" | "vehicle_category_sports" | "vehicle_category_exotic" | "vehicle_category_premium"> = {
                  luxury: "vehicle_category_luxury",
                  sports: "vehicle_category_sports",
                  exotic: "vehicle_category_exotic",
                  premium: "vehicle_category_premium",
                };
                const catKey = catMap[vehicle.category];
                return catKey ? <T id={catKey} /> : vehicle.category;
              })()}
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
                <T id="vehicle_details_history_title" />
              </h3>
              <p className="text-gray-300 leading-relaxed">
                <L en={details.historyEN} ja={details.historyJA} />
              </p>
            </div>

            <Separator className="bg-primary/30" />

            {/* Technical Specifications */}
            <div className="space-y-3">
              <h3 className="text-xl font-semibold text-primary flex items-center">
                <Gauge className="w-5 h-5 mr-2" />
                <T id="vehicle_details_specs_title" />
              </h3>
              <div className="grid grid-cols-2 gap-4">
                {details.specifications.map((spec) => {
                  const specKeyMap: Record<string, "spec_engine" | "spec_power" | "spec_acceleration" | "spec_topSpeed" | "spec_transmission" | "spec_weight"> = {
                    engine: "spec_engine",
                    power: "spec_power",
                    acceleration: "spec_acceleration",
                    topSpeed: "spec_topSpeed",
                    transmission: "spec_transmission",
                    weight: "spec_weight",
                  };
                  const labelKey = specKeyMap[spec.key];
                  return (
                    <div key={spec.key} className="bg-primary/10 rounded-lg p-3">
                      <div className="text-sm text-muted-foreground">
                        {labelKey ? <T id={labelKey} /> : <span className="capitalize">{spec.key}</span>}
                      </div>
                      <div className="text-white font-semibold text-sm"><L en={spec.EN} ja={spec.JA} /></div>
                    </div>
                  );
                })}
              </div>
            </div>

            <Separator className="bg-primary/30" />

            {/* Fascinating Stories */}
            <div className="space-y-3">
              <h3 className="text-xl font-semibold text-primary flex items-center">
                <Star className="w-5 h-5 mr-2" />
                <T id="vehicle_details_stories_title" />
              </h3>
              <div className="space-y-3">
                {details.storiesEN.map((storyEN, index) => (
                  <div key={index} className="bg-primary/5 rounded-lg p-4 border-l-4 border-primary">
                    <p className="text-gray-300 leading-relaxed">
                      <L en={storyEN} ja={details.storiesJA[index]} />
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <Separator className="bg-primary/30" />

            {/* Fun Trivia */}
            <div className="space-y-3">
              <h3 className="text-xl font-semibold text-primary flex items-center">
                <Trophy className="w-5 h-5 mr-2" />
                <T id="vehicle_details_trivia_title" />
              </h3>
              <div className="bg-gradient-to-r from-primary/20 to-purple-500/20 rounded-lg p-4">
                <p className="text-gray-300 leading-relaxed font-medium">
                  <L en={details.triviaEN} ja={details.triviaJA} />
                </p>
              </div>
            </div>

            {/* Features */}
            {vehicle.features && vehicle.features.length > 0 && (
              <>
                <Separator className="bg-primary/30" />
                <div className="space-y-3">
                  <h3 className="text-xl font-semibold text-primary flex items-center">
                    <Heart className="w-5 h-5 mr-2" />
                    <T id="vehicle_details_features_title" />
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
            <T id="vehicle_details_close" />
          </Button>
          {!isAuthenticated ? (
            <Button 
              onClick={() => window.location.href = '/invitation'}
              className="flex-1 bg-gradient-to-r from-primary/80 to-purple-600/80 text-white hover:from-primary hover:to-purple-600 flex items-center justify-center space-x-2"
            >
              <Lock className="w-4 h-4" />
              <span><T id="vehicle_details_start_riding" /></span>
            </Button>
          ) : (
            vehicle.isAvailable && onBook && (
              <Button 
                onClick={() => onBook(vehicle)}
                className="flex-1 bg-gradient-gold text-infinity-black hover:gold-glow"
              >
                <T id="vehicle_details_reserve" />
              </Button>
            )
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
}
