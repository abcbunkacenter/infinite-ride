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

  return (
    <div className="min-h-screen bg-infinity-black text-white">
      <Navigation />
      
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-infinity-black via-infinity-black/80 to-transparent z-10"></div>
        <div 
          className="absolute inset-0 flex items-center justify-center" 
          style={{
            background: 'linear-gradient(135deg, #1a1a1a 0%, #2d2d2d 100%)'
          }}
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
              <span className="block text-white">極上の</span>
              <span className="block metallic-text">自動車体験</span>
            </h1>
            <p className="text-xl md:text-2xl text-muted-foreground mb-8 max-w-3xl mx-auto leading-relaxed">
              最も排他的な高級車シェアリングコミュニティに参加しませんか。非凡な車両を運転し、自動車への情熱を共有しましょう。
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <Button 
                onClick={() => setShowInvitationModal(true)}
                className="bg-gradient-gold text-infinity-black px-8 py-4 rounded-lg font-bold text-lg hover:gold-glow transform hover:scale-105"
              >
                <Key className="mr-2 h-5 w-5" />
                招待コードを入力
              </Button>
              <Button 
                onClick={() => setShowLoginModal(true)}
                variant="outline"
                className="glass-card text-white px-8 py-4 rounded-lg font-semibold text-lg border-primary/30 hover:bg-white/10"
              >
                <Car className="mr-2 h-5 w-5" />
                車両を登録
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
              <span className="metallic-text">Infinity Rides</span>の仕組み
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              自動車への情熱で結ばれた2つの特別なコミュニティ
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
                    車両オーナー
                  </h3>
                  <p className="text-muted-foreground">高級車をシェアして特別な報酬を獲得しましょう</p>
                </div>
                
                <div className="space-y-4">
                  <div className="flex items-start space-x-4">
                    <div className="w-8 h-8 bg-primary/20 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                      <span className="text-primary font-bold text-sm">1</span>
                    </div>
                    <div>
                      <h4 className="font-semibold mb-1">車両を登録</h4>
                      <p className="text-sm text-muted-foreground">高級車やスポーツカーを私たちの特別なフリートに登録</p>
                    </div>
                  </div>
                  
                  <div className="flex items-start space-x-4">
                    <div className="w-8 h-8 bg-primary/20 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                      <span className="text-primary font-bold text-sm">2</span>
                    </div>
                    <div>
                      <h4 className="font-semibold mb-1">予約管理</h4>
                      <p className="text-sm text-muted-foreground">車両の利用可能な時期と場所をコントロール</p>
                    </div>
                  </div>
                  
                  <div className="flex items-start space-x-4">
                    <div className="w-8 h-8 bg-primary/20 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                      <span className="text-primary font-bold text-sm">3</span>
                    </div>
                    <div>
                      <h4 className="font-semibold mb-1">報酬を獲得</h4>
                      <p className="text-sm text-muted-foreground">ポイントと特別なメンバー特典を蓄積</p>
                    </div>
                  </div>
                </div>
                
                <Button 
                  onClick={() => setShowLoginModal(true)}
                  className="w-full bg-gradient-gold text-infinity-black py-3 rounded-lg font-semibold mt-6 hover:shadow-lg"
                >
                  オーナーダッシュボード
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
                    メンバー
                  </h3>
                  <p className="text-muted-foreground">特別な機会に非凡な車両を体験しましょう</p>
                </div>
                
                <div className="space-y-4">
                  <div className="flex items-start space-x-4">
                    <div className="w-8 h-8 bg-primary/20 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                      <span className="text-primary font-bold text-sm">1</span>
                    </div>
                    <div>
                      <h4 className="font-semibold mb-1">招待を受ける</h4>
                      <p className="text-sm text-muted-foreground">既存メンバーから特別な招待コードを受け取る</p>
                    </div>
                  </div>
                  
                  <div className="flex items-start space-x-4">
                    <div className="w-8 h-8 bg-primary/20 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                      <span className="text-primary font-bold text-sm">2</span>
                    </div>
                    <div>
                      <h4 className="font-semibold mb-1">フリートを閲覧</h4>
                      <p className="text-sm text-muted-foreground">厳選された高級車コレクションを探索</p>
                    </div>
                  </div>
                  
                  <div className="flex items-start space-x-4">
                    <div className="w-8 h-8 bg-primary/20 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                      <span className="text-primary font-bold text-sm">3</span>
                    </div>
                    <div>
                      <h4 className="font-semibold mb-1">体験を予約</h4>
                      <p className="text-sm text-muted-foreground">忘れられない旅のために夢の車両を予約</p>
                    </div>
                  </div>
                </div>
                
                <Button 
                  onClick={() => setShowLoginModal(true)}
                  variant="outline"
                  className="w-full border-primary text-primary py-3 rounded-lg font-semibold mt-6 hover:bg-primary hover:text-primary-foreground"
                >
                  メンバーポータル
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
              注目の<span className="metallic-text">フリート</span>
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              排他的なコミュニティから非凡な車両を発見しましょう
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {/* Complete luxury vehicle fleet - All 8 cars */}
            {[
              {
                name: "フェラーリ F8 トリブート",
                year: "2023",
                location: "菊田駅香取神宮前",
                category: "エキゾチック",
                rating: 4.9,
                image: ferrariImage
              },
              {
                name: "ランボルギーニ ウラカン EVO",
                year: "2023", 
                location: "菊田駅香取神宮前",
                category: "エキゾチック",
                rating: 5.0,
                image: lamborghiniImage
              },
              {
                name: "ベントレー コンチネンタル GT",
                year: "2023",
                location: "菊田駅香取神宮前", 
                category: "ラグジュアリー",
                rating: 4.8,
                image: bentleyImage
              },
              {
                name: "ポルシェ 911 ターボS",
                year: "2023",
                location: "菊田駅香取神宮前",
                category: "スポーツ", 
                rating: 4.9,
                image: porscheImage
              },
              {
                name: "ホンダ NSX",
                year: "2023",
                location: "菊田駅香取神宮前",
                category: "ハイブリッドスーパーカー",
                rating: 4.9,
                image: hondaNsxImage
              },
              {
                name: "レクサス RC F トラックエディション",
                year: "2024", 
                location: "菊田駅香取神宮前",
                category: "プレミアムスポーツ",
                rating: 5.0,
                image: lexusRcfImage
              },
              {
                name: "日産 GT-R NISMO R35 ファイナルエディション",
                year: "2023",
                location: "菊田駅香取神宮前", 
                category: "伝説のスポーツカー",
                rating: 4.8,
                image: nissanGtrImage
              },
              {
                name: "トヨタ GR スープラ A90",
                year: "2023",
                location: "菊田駅香取神宮前",
                category: "モダンスポーツ", 
                rating: 4.9,
                image: toyotaSupraImage
              }
            ].map((vehicle, index) => (
              <Card key={index} className="glass-card rounded-2xl overflow-hidden hover-lift">
                <img 
                  src={vehicle.image} 
                  alt={vehicle.name}
                  className="w-full h-48 object-cover"
                />
                <CardContent className="p-6">
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="text-xl font-bold" style={{ fontFamily: 'Playfair Display, serif' }}>
                      {vehicle.name}
                    </h3>
                    <Badge className="bg-primary/20 text-primary">
                      {vehicle.category}
                    </Badge>
                  </div>
                  <div className="space-y-2 text-sm text-muted-foreground mb-4">
                    <div className="flex items-center justify-between">
                      <span>Year</span>
                      <span className="text-white">{vehicle.year}</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span>Location</span>
                      <span className="text-white">{vehicle.location}</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span>Owner Rating</span>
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
                    View Details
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
              全フリートを探索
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
                Phase 2: 新たな次元へ
              </Badge>
              
              <h2 className="text-4xl md:text-5xl font-bold mb-6" style={{ fontFamily: 'Playfair Display, serif' }}>
                <span className="block text-white">空を駆ける</span>
                <span className="block metallic-text">無限の旅路</span>
              </h2>
              
              <div className="space-y-6 text-lg text-muted-foreground leading-relaxed">
                <p>
                  2025年、Infinity Rideは単なる高級車シェアリングを超越し、
                  日本における究極の移動体験プラットフォームへと進化しました。
                </p>
                <p>
                  信州の秘境「雲梅の森リゾート」を中心とした
                  プライベートジェット・シャトルサービスが始動。
                  あなたの居場所から、この特別な楽園へと導く完全なる旅の体験。
                </p>
                <p>
                  朝は東京の高級車で空港へ、昼は雲梅の森の清らかな空気を満喫し、
                  夕刻には再びプライベートジェットで次の目的地へ。
                  これが、真の「無限の移動体験」です。
                </p>
              </div>
              
              <div className="flex flex-col sm:flex-row gap-4 mt-8">
                <Link href="/private-aircraft">
                  <Button 
                    size="lg"
                    className="bg-gradient-gold text-infinity-black hover:gold-glow px-8 py-4 text-lg flex items-center space-x-2"
                  >
                    <span>プライベートジェット体験</span>
                    <ArrowRight className="w-5 h-5" />
                  </Button>
                </Link>
                <Link href="/browse-cars">
                  <Button 
                    size="lg"
                    variant="outline"
                    className="border-primary text-primary hover:bg-primary hover:text-primary-foreground px-8 py-4 text-lg"
                  >
                    高級車フリートを見る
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
                    雲梅の森リゾート
                  </h3>
                  <p className="text-muted-foreground">信州の隠れた楽園</p>
                </div>
                
                <div className="space-y-4">
                  <div className="flex items-center space-x-3">
                    <MapPin className="w-5 h-5 text-primary flex-shrink-0" />
                    <span>長野県北安曇郡 標高1,200m</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <Mountain className="w-5 h-5 text-primary flex-shrink-0" />
                    <span>5つ星プライベートスイート</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <Users className="w-5 h-5 text-primary flex-shrink-0" />
                    <span>最大12名様まで貸切可能</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <Clock className="w-5 h-5 text-primary flex-shrink-0" />
                    <span>24時間コンシェルジュ</span>
                  </div>
                </div>
                
                <div className="mt-6 p-4 bg-gradient-to-r from-primary/10 to-purple-600/10 rounded-lg">
                  <h4 className="font-semibold text-primary mb-2">完全統合サービス</h4>
                  <p className="text-sm text-muted-foreground">
                    高級車でのお迎え → プライベートジェット → リゾート到着まで、
                    シームレスな移動体験をお約束します。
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
              <span className="metallic-text">サークル</span>に参加
            </h2>
            <p className="text-xl text-muted-foreground mb-12 max-w-2xl mx-auto">
              招待のみの特別なメンバーシップ。コードを入力して世界最高の車両へのアクセスを解除してください。
            </p>
            
            <Button 
              onClick={() => setShowInvitationModal(true)}
              className="bg-gradient-gold text-infinity-black px-8 py-4 rounded-lg font-bold text-lg hover:gold-glow transform hover:scale-105"
            >
              招待コードを入力
            </Button>
            
            <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-8">
              <div>
                <div className="text-3xl font-bold text-primary mb-2">2,847</div>
                <div className="text-sm text-muted-foreground">特別メンバー</div>
              </div>
              <div>
                <div className="text-3xl font-bold text-primary mb-2">486</div>
                <div className="text-sm text-muted-foreground">高級車両</div>
              </div>
              <div>
                <div className="text-3xl font-bold text-primary mb-2">23</div>
                <div className="text-sm text-muted-foreground">世界の都市</div>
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
              <span className="metallic-text">お問い合わせ</span>
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              ご質問、ご相談、メンバーシップについてお気軽にお問い合わせください
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-16">
            {/* Contact Form */}
            <div className="space-y-8">
              <div>
                <h3 className="text-2xl font-bold mb-6" style={{ fontFamily: 'Playfair Display, serif' }}>
                  メッセージを送信
                </h3>
                <form className="space-y-6">
                  <div className="grid md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium mb-2">お名前 *</label>
                      <Input 
                        placeholder="山田太郎"
                        className="bg-infinity-charcoal/20 border-primary/30 focus:border-primary"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium mb-2">お名前（フリガナ）*</label>
                      <Input 
                        placeholder="ヤマダタロウ"
                        className="bg-infinity-charcoal/20 border-primary/30 focus:border-primary"
                      />
                    </div>
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium mb-2">メールアドレス *</label>
                    <Input 
                      type="email"
                      placeholder="example@email.com"
                      className="bg-infinity-charcoal/20 border-primary/30 focus:border-primary"
                    />
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium mb-2">電話番号</label>
                    <Input 
                      placeholder="090-1234-5678"
                      className="bg-infinity-charcoal/20 border-primary/30 focus:border-primary"
                    />
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium mb-2">お問い合わせ種別 *</label>
                    <select className="w-full p-3 rounded-lg bg-infinity-charcoal/20 border border-primary/30 focus:border-primary focus:outline-none">
                      <option value="">選択してください</option>
                      <option value="membership">メンバーシップについて</option>
                      <option value="vehicle-owner">車両オーナー登録について</option>
                      <option value="booking">予約・利用について</option>
                      <option value="technical">技術的なお問い合わせ</option>
                      <option value="partnership">パートナーシップについて</option>
                      <option value="other">その他</option>
                    </select>
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium mb-2">メッセージ *</label>
                    <Textarea 
                      placeholder="お問い合わせ内容をご記入ください..."
                      rows={6}
                      className="bg-infinity-charcoal/20 border-primary/30 focus:border-primary resize-none"
                    />
                  </div>
                  
                  <Button 
                    type="submit"
                    className="w-full bg-gradient-to-r from-primary to-primary/80 hover:from-primary/90 hover:to-primary text-primary-foreground font-semibold py-4"
                  >
                    送信する
                  </Button>
                </form>
              </div>
            </div>

            {/* Company Information */}
            <div className="space-y-8">
              <div>
                <h3 className="text-2xl font-bold mb-6" style={{ fontFamily: 'Playfair Display, serif' }}>
                  会社情報
                </h3>
                
                <div className="space-y-6">
                  <div className="flex items-start space-x-4">
                    <div className="bg-primary/20 p-3 rounded-lg">
                      <Mail className="h-6 w-6 text-primary" />
                    </div>
                    <div>
                      <h4 className="font-semibold mb-1">メールアドレス</h4>
                      <p className="text-muted-foreground">info@infinityrides.jp</p>
                      <p className="text-sm text-muted-foreground">サポート: support@infinityrides.jp</p>
                    </div>
                  </div>
                  
                  <div className="flex items-start space-x-4">
                    <div className="bg-primary/20 p-3 rounded-lg">
                      <Phone className="h-6 w-6 text-primary" />
                    </div>
                    <div>
                      <h4 className="font-semibold mb-1">お電話でのお問い合わせ</h4>
                      <p className="text-muted-foreground">03-6789-0123</p>
                      <p className="text-sm text-muted-foreground">フリーダイヤル: 0120-456-789</p>
                    </div>
                  </div>
                  
                  <div className="flex items-start space-x-4">
                    <div className="bg-primary/20 p-3 rounded-lg">
                      <MapPin className="h-6 w-6 text-primary" />
                    </div>
                    <div>
                      <h4 className="font-semibold mb-1">本社所在地</h4>
                      <p className="text-muted-foreground">
                        〒106-0032<br />
                        東京都港区六本木1-2-3<br />
                        インフィニティタワー 20階
                      </p>
                    </div>
                  </div>
                  
                  <div className="flex items-start space-x-4">
                    <div className="bg-primary/20 p-3 rounded-lg">
                      <Clock className="h-6 w-6 text-primary" />
                    </div>
                    <div>
                      <h4 className="font-semibold mb-1">営業時間</h4>
                      <p className="text-muted-foreground">平日: 9:00 - 18:00</p>
                      <p className="text-muted-foreground">土曜: 10:00 - 17:00</p>
                      <p className="text-sm text-muted-foreground">日曜・祝日: 休業</p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-gradient-to-br from-primary/10 to-primary/5 p-6 rounded-2xl border border-primary/20">
                <h4 className="font-semibold mb-3">緊急時のお問い合わせ</h4>
                <p className="text-sm text-muted-foreground mb-3">
                  車両利用中の緊急事態やトラブルの場合
                </p>
                <p className="text-lg font-semibold text-primary">24時間緊急ダイヤル</p>
                <p className="text-xl font-bold">0120-999-000</p>
              </div>

              <div className="bg-gradient-to-br from-infinity-charcoal/20 to-infinity-charcoal/10 p-6 rounded-2xl border border-primary/20">
                <h4 className="font-semibold mb-3">インフィニティライド株式会社</h4>
                <div className="space-y-2 text-sm text-muted-foreground">
                  <p>代表取締役: 田中 一郎</p>
                  <p>設立: 2020年4月1日</p>
                  <p>資本金: 5億円</p>
                  <p>従業員数: 150名</p>
                  <p>事業内容: プレミアム車両シェアリングサービス</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-infinity-black border-t border-primary/20 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-4 gap-8">
            <div className="md:col-span-2">
              <div className="flex items-center space-x-3 mb-6">
                <InfinityLogo />
                <span className="font-bold text-xl metallic-text" style={{ fontFamily: 'Playfair Display, serif' }}>
                  INFINITY RIDE
                </span>
              </div>
              <p className="text-muted-foreground mb-6 max-w-md">
                世界で最も排他的な高級車シェアリングコミュニティ。自動車の卓越性を体験し、非凡な車両を共有しましょう。
              </p>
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
            
            <div>
              <h4 className="font-semibold mb-4">オーナー向け</h4>
              <ul className="space-y-3 text-muted-foreground">
                <li><Button variant="link" className="p-0 h-auto text-muted-foreground hover:text-primary">車両登録</Button></li>
                <li><Button variant="link" className="p-0 h-auto text-muted-foreground hover:text-primary">オーナーダッシュボード</Button></li>
                <li><Button variant="link" className="p-0 h-auto text-muted-foreground hover:text-primary">収益計算機</Button></li>
                <li><Button variant="link" className="p-0 h-auto text-muted-foreground hover:text-primary">保険・保護</Button></li>
              </ul>
            </div>
            
            <div>
              <h4 className="font-semibold mb-4">メンバー向け</h4>
              <ul className="space-y-3 text-muted-foreground">
                <li><Button variant="link" className="p-0 h-auto text-muted-foreground hover:text-primary">フリート閲覧</Button></li>
                <li><Button variant="link" className="p-0 h-auto text-muted-foreground hover:text-primary">メンバー特典</Button></li>
                <li><Button variant="link" className="p-0 h-auto text-muted-foreground hover:text-primary">コンシェルジュサービス</Button></li>
                <li><Button variant="link" className="p-0 h-auto text-muted-foreground hover:text-primary">旅行計画</Button></li>
              </ul>
            </div>
            
            <div>
              <h4 className="font-semibold mb-4">お問い合わせ</h4>
              <ul className="space-y-3 text-muted-foreground">
                <li className="flex items-center space-x-2">
                  <span className="text-primary">📧</span>
                  <span>info@infinityrides.jp</span>
                </li>
                <li className="flex items-center space-x-2">
                  <span className="text-primary">📞</span>
                  <span>03-6789-0123</span>
                </li>
                <li className="flex items-center space-x-2">
                  <span className="text-primary">📍</span>
                  <span>東京都港区六本木1-2-3<br />インフィニティタワー 20F</span>
                </li>
                <li className="flex items-center space-x-2">
                  <span className="text-primary">🕒</span>
                  <span>営業時間: 平日 9:00-18:00</span>
                </li>
              </ul>
            </div>
          </div>
          
          <div className="border-t border-primary/20 mt-12 pt-8 flex flex-col md:flex-row items-center justify-between">
            <p className="text-muted-foreground text-sm">
              © 2024 インフィニティライド株式会社。全著作権所有。
            </p>
            <div className="flex flex-wrap gap-6 text-sm text-muted-foreground mt-4 md:mt-0">
              <Button variant="link" className="p-0 h-auto text-muted-foreground hover:text-primary">
                プライバシーポリシー
              </Button>
              <Button variant="link" className="p-0 h-auto text-muted-foreground hover:text-primary">
                利用規約
              </Button>
              <Button variant="link" className="p-0 h-auto text-muted-foreground hover:text-primary">
                特定商取引法に基づく表記
              </Button>
              <Button variant="link" className="p-0 h-auto text-muted-foreground hover:text-primary">
                お問い合わせ
              </Button>
            </div>
          </div>
        </div>
      </footer>

      {/* Modals */}
      <LoginModal isOpen={showLoginModal} onClose={() => setShowLoginModal(false)} />
      <InvitationModal isOpen={showInvitationModal} onClose={() => setShowInvitationModal(false)} />
    </div>
  );
}
