import { Navigation } from "@/components/navigation";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { InfinityLogo } from "@/lib/infinity-logo";
import { UserCheck, Car, Shield, Star, Users, Key, CheckCircle, ArrowRight } from "lucide-react";

export default function HowItWorks() {
  return (
    <div className="min-h-screen bg-infinity-black text-white">
      <Navigation />
      
      {/* Hero Section with Logo Background */}
      <section className="pt-24 pb-16 relative overflow-hidden">
        <div className="absolute inset-0 flex items-center justify-center opacity-5">
          <InfinityLogo className="w-96 h-96" />
        </div>
        
        <div className="relative z-10 max-w-7xl mx-auto px-6 text-center">
          <h1 className="text-5xl md:text-7xl font-bold mb-6" style={{ fontFamily: 'Playfair Display, serif' }}>
            <span className="metallic-text">仕組み</span>
          </h1>
          <p className="text-xl md:text-2xl text-muted-foreground max-w-4xl mx-auto">
            招待制プレミアムメンバーシップクラブ<br />
            高級車両シェアリングの新しいスタンダード
          </p>
        </div>
      </section>

      {/* Membership System Overview */}
      <section className="py-20 bg-gradient-to-b from-infinity-charcoal/20 to-background">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-6" style={{ fontFamily: 'Playfair Display, serif' }}>
              <span className="metallic-text">メンバーシップ</span>システム
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Infinity Rideは厳選されたメンバーのみが参加できる、招待制の高級車両シェアリングクラブです
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 mb-16">
            <Card className="glass-card rounded-2xl overflow-hidden hover-lift">
              <CardContent className="p-8 text-center">
                <div className="bg-primary/20 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6">
                  <Key className="h-8 w-8 text-primary" />
                </div>
                <h3 className="text-2xl font-bold mb-4" style={{ fontFamily: 'Playfair Display, serif' }}>
                  招待制
                </h3>
                <p className="text-muted-foreground">
                  既存メンバーからの招待コードでのみ参加可能。品質と信頼性を保つ厳格な入会システム
                </p>
              </CardContent>
            </Card>

            <Card className="glass-card rounded-2xl overflow-hidden hover-lift">
              <CardContent className="p-8 text-center">
                <div className="bg-primary/20 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6">
                  <UserCheck className="h-8 w-8 text-primary" />
                </div>
                <h3 className="text-2xl font-bold mb-4" style={{ fontFamily: 'Playfair Display, serif' }}>
                  責任システム
                </h3>
                <p className="text-muted-foreground">
                  招待者が被招待者の行動に責任を持つ。コミュニティの信頼と品質を維持
                </p>
              </CardContent>
            </Card>

            <Card className="glass-card rounded-2xl overflow-hidden hover-lift">
              <CardContent className="p-8 text-center">
                <div className="bg-primary/20 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6">
                  <Shield className="h-8 w-8 text-primary" />
                </div>
                <h3 className="text-2xl font-bold mb-4" style={{ fontFamily: 'Playfair Display, serif' }}>
                  厳格な審査
                </h3>
                <p className="text-muted-foreground">
                  全メンバーは身元確認と信用調査を経て承認。最高レベルのセキュリティを保証
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* How It Works Process */}
      <section className="py-20 relative">
        <div className="absolute inset-0 opacity-5">
          <InfinityLogo className="w-full h-full object-contain" />
        </div>
        
        <div className="relative z-10 max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-6" style={{ fontFamily: 'Playfair Display, serif' }}>
              <span className="metallic-text">利用の流れ</span>
            </h2>
          </div>

          <div className="space-y-16">
            {/* For Borrowers */}
            <div>
              <h3 className="text-3xl font-bold mb-12 text-center" style={{ fontFamily: 'Playfair Display, serif' }}>
                メンバー（車両利用者）
              </h3>
              
              <div className="grid md:grid-cols-4 gap-8">
                <div className="text-center">
                  <div className="bg-gradient-to-r from-primary to-primary/80 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6">
                    <span className="text-2xl font-bold text-primary-foreground">1</span>
                  </div>
                  <h4 className="text-xl font-semibold mb-3">招待コード取得</h4>
                  <p className="text-muted-foreground">既存メンバーから招待コードを受け取る</p>
                </div>

                <div className="text-center">
                  <div className="bg-gradient-to-r from-primary to-primary/80 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6">
                    <span className="text-2xl font-bold text-primary-foreground">2</span>
                  </div>
                  <h4 className="text-xl font-semibold mb-3">身元確認・審査</h4>
                  <p className="text-muted-foreground">運転免許証、身分証明書、信用調査による厳格な審査</p>
                </div>

                <div className="text-center">
                  <div className="bg-gradient-to-r from-primary to-primary/80 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6">
                    <span className="text-2xl font-bold text-primary-foreground">3</span>
                  </div>
                  <h4 className="text-xl font-semibold mb-3">メンバー承認</h4>
                  <p className="text-muted-foreground">審査通過後、正式メンバーとして登録完了</p>
                </div>

                <div className="text-center">
                  <div className="bg-gradient-to-r from-primary to-primary/80 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6">
                    <span className="text-2xl font-bold text-primary-foreground">4</span>
                  </div>
                  <h4 className="text-xl font-semibold mb-3">車両利用開始</h4>
                  <p className="text-muted-foreground">プレミアムフリートへのアクセス開始</p>
                </div>
              </div>
            </div>

            <div className="border-t border-primary/20 pt-16">
              <h3 className="text-3xl font-bold mb-12 text-center" style={{ fontFamily: 'Playfair Display, serif' }}>
                オーナー（車両提供者）
              </h3>
              
              <div className="grid md:grid-cols-4 gap-8">
                <div className="text-center">
                  <div className="bg-gradient-to-r from-primary/80 to-primary w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6">
                    <span className="text-2xl font-bold text-primary-foreground">1</span>
                  </div>
                  <h4 className="text-xl font-semibold mb-3">車両登録</h4>
                  <p className="text-muted-foreground">所有車両の詳細情報を登録</p>
                </div>

                <div className="text-center">
                  <div className="bg-gradient-to-r from-primary/80 to-primary w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6">
                    <span className="text-2xl font-bold text-primary-foreground">2</span>
                  </div>
                  <h4 className="text-xl font-semibold mb-3">車両審査</h4>
                  <p className="text-muted-foreground">車両の品質、安全性、保険状況を確認</p>
                </div>

                <div className="text-center">
                  <div className="bg-gradient-to-r from-primary/80 to-primary w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6">
                    <span className="text-2xl font-bold text-primary-foreground">3</span>
                  </div>
                  <h4 className="text-xl font-semibold mb-3">フリート追加</h4>
                  <p className="text-muted-foreground">承認後、プレミアムフリートに掲載</p>
                </div>

                <div className="text-center">
                  <div className="bg-gradient-to-r from-primary/80 to-primary w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6">
                    <span className="text-2xl font-bold text-primary-foreground">4</span>
                  </div>
                  <h4 className="text-xl font-semibold mb-3">収益開始</h4>
                  <p className="text-muted-foreground">車両利用料とポイント獲得開始</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Safety & Trust */}
      <section className="py-20 bg-gradient-to-b from-background to-infinity-charcoal/20">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-6" style={{ fontFamily: 'Playfair Display, serif' }}>
              <span className="metallic-text">安全と信頼</span>
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              最高レベルのセキュリティと信頼性でメンバーとオーナーを保護
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            <Card className="glass-card rounded-2xl overflow-hidden">
              <CardContent className="p-6">
                <div className="flex items-center mb-4">
                  <Shield className="h-8 w-8 text-primary mr-3" />
                  <h3 className="text-xl font-semibold">完全保険保証</h3>
                </div>
                <p className="text-muted-foreground">
                  全車両に包括的な保険を適用。事故やトラブル時も完全保証で安心
                </p>
              </CardContent>
            </Card>

            <Card className="glass-card rounded-2xl overflow-hidden">
              <CardContent className="p-6">
                <div className="flex items-center mb-4">
                  <UserCheck className="h-8 w-8 text-primary mr-3" />
                  <h3 className="text-xl font-semibold">身元確認システム</h3>
                </div>
                <p className="text-muted-foreground">
                  運転免許証、マイナンバーカード、信用情報による多層認証
                </p>
              </CardContent>
            </Card>

            <Card className="glass-card rounded-2xl overflow-hidden">
              <CardContent className="p-6">
                <div className="flex items-center mb-4">
                  <Users className="h-8 w-8 text-primary mr-3" />
                  <h3 className="text-xl font-semibold">責任者制度</h3>
                </div>
                <p className="text-muted-foreground">
                  招待者が被招待者の行動に責任。コミュニティの質を維持
                </p>
              </CardContent>
            </Card>

            <Card className="glass-card rounded-2xl overflow-hidden">
              <CardContent className="p-6">
                <div className="flex items-center mb-4">
                  <Star className="h-8 w-8 text-primary mr-3" />
                  <h3 className="text-xl font-semibold">評価システム</h3>
                </div>
                <p className="text-muted-foreground">
                  利用後の相互評価で信頼性の高いコミュニティを構築
                </p>
              </CardContent>
            </Card>

            <Card className="glass-card rounded-2xl overflow-hidden">
              <CardContent className="p-6">
                <div className="flex items-center mb-4">
                  <Car className="h-8 w-8 text-primary mr-3" />
                  <h3 className="text-xl font-semibold">車両品質管理</h3>
                </div>
                <p className="text-muted-foreground">
                  定期メンテナンス、清掃、点検で最高品質の車両を提供
                </p>
              </CardContent>
            </Card>

            <Card className="glass-card rounded-2xl overflow-hidden">
              <CardContent className="p-6">
                <div className="flex items-center mb-4">
                  <CheckCircle className="h-8 w-8 text-primary mr-3" />
                  <h3 className="text-xl font-semibold">24時間サポート</h3>
                </div>
                <p className="text-muted-foreground">
                  緊急時対応、技術サポート、コンシェルジュサービス
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Membership Benefits */}
      <section className="py-20 relative">
        <div className="absolute inset-0 opacity-5">
          <InfinityLogo className="w-full h-full object-contain" />
        </div>
        
        <div className="relative z-10 max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-6" style={{ fontFamily: 'Playfair Display, serif' }}>
              <span className="metallic-text">メンバー特典</span>
            </h2>
          </div>

          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <div className="space-y-6">
                <div className="flex items-start space-x-4">
                  <div className="bg-primary/20 p-2 rounded-lg">
                    <CheckCircle className="h-6 w-6 text-primary" />
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold mb-2">プレミアム車両アクセス</h3>
                    <p className="text-muted-foreground">フェラーリ、ランボルギーニ、ベントレーなど最高級車両</p>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="bg-primary/20 p-2 rounded-lg">
                    <CheckCircle className="h-6 w-6 text-primary" />
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold mb-2">優先予約システム</h3>
                    <p className="text-muted-foreground">人気車両の優先予約権と特別価格</p>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="bg-primary/20 p-2 rounded-lg">
                    <CheckCircle className="h-6 w-6 text-primary" />
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold mb-2">コンシェルジュサービス</h3>
                    <p className="text-muted-foreground">旅行計画、レストラン予約、イベント手配</p>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="bg-primary/20 p-2 rounded-lg">
                    <CheckCircle className="h-6 w-6 text-primary" />
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold mb-2">限定イベント招待</h3>
                    <p className="text-muted-foreground">オートサロン、試乗会、メンバー限定パーティー</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-gradient-to-br from-primary/10 to-primary/5 p-8 rounded-2xl border border-primary/20">
              <h3 className="text-2xl font-bold mb-6" style={{ fontFamily: 'Playfair Display, serif' }}>
                招待コードをお持ちですか？
              </h3>
              <p className="text-muted-foreground mb-6">
                既存メンバーから招待コードを受け取り、Infinity Rideの世界へ
              </p>
              <Button className="w-full bg-gradient-to-r from-primary to-primary/80 hover:from-primary/90 hover:to-primary text-primary-foreground font-semibold py-4">
                招待コードを入力
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-infinity-black border-t border-primary/20 py-16">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <div className="flex items-center justify-center space-x-3 mb-6">
            <InfinityLogo />
            <span className="font-bold text-xl metallic-text" style={{ fontFamily: 'Playfair Display, serif' }}>
              INFINITY RIDE
            </span>
          </div>
          <p className="text-muted-foreground">
            © 2024 インフィニティライド株式会社。全著作権所有。
          </p>
        </div>
      </footer>
    </div>
  );
}