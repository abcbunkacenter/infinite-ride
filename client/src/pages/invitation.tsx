import { useState, useEffect } from "react";
import { Navigation } from "@/components/navigation";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent } from "@/components/ui/card";
import { useToast } from "@/hooks/use-toast";
import { apiRequest } from "@/lib/queryClient";
import { Key, CheckCircle, AlertCircle } from "lucide-react";
import { InfinityLogo } from "@/lib/infinity-logo";

export default function Invitation() {
  const [code, setCode] = useState("");
  const [email, setEmail] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [isValidated, setIsValidated] = useState(false);
  const [invitationData, setInvitationData] = useState<any>(null);
  const { toast } = useToast();

  // Check if there's a pending invitation from session storage
  useEffect(() => {
    const pendingCode = sessionStorage.getItem("pendingInvitation");
    const pendingEmail = sessionStorage.getItem("invitationEmail");
    
    if (pendingCode) {
      setCode(pendingCode);
      if (pendingEmail) {
        setEmail(pendingEmail);
      }
      // Auto-validate if we have a pending invitation
      validateInvitation(pendingCode);
    }
  }, []);

  const validateInvitation = async (invitationCode: string) => {
    if (!invitationCode) return;
    
    setIsLoading(true);
    try {
      const response = await apiRequest("POST", "/api/invitations/validate", { code: invitationCode });
      const data = await response.json();
      
      if (data.valid) {
        setInvitationData(data.invitation);
        setIsValidated(true);
        toast({
          title: "Valid Invitation",
          description: "Your invitation code is valid! You can now proceed to sign up.",
        });
      }
    } catch (error) {
      console.error("Invitation validation error:", error);
      toast({
        title: "Invalid Invitation",
        description: "The invitation code is invalid, expired, or has been used.",
        variant: "destructive",
      });
      setIsValidated(false);
      setInvitationData(null);
    } finally {
      setIsLoading(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!code.trim()) {
      toast({
        title: "Code Required",
        description: "Please enter an invitation code.",
        variant: "destructive",
      });
      return;
    }
    
    await validateInvitation(code);
  };

  const handleProceedToSignUp = () => {
    // Store invitation data for the auth flow
    sessionStorage.setItem("pendingInvitation", code);
    sessionStorage.setItem("invitationEmail", email);
    
    // Redirect to login which will handle the invitation after auth
    window.location.href = '/api/login';
  };

  return (
    <div className="min-h-screen bg-infinity-black text-white">
      <Navigation />
      
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-infinity-black via-infinity-black/80 to-transparent z-10"></div>
        <div 
          className="absolute inset-0 opacity-10" 
          style={{
            backgroundImage: 'url(https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&h=1080)',
            backgroundSize: 'cover',
            backgroundPosition: 'center'
          }}
        ></div>
        
        <div className="relative z-20 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="fade-in">
            {/* Infinity Rides Logo */}
            <div className="mb-8">
              <InfinityLogo className="w-20 h-20 mx-auto mb-4" />
            </div>
            
            <h1 className="text-4xl md:text-6xl font-bold mb-6" style={{ fontFamily: 'Playfair Display, serif' }}>
              <span className="metallic-text">サークル</span>に参加
            </h1>
            <p className="text-xl text-muted-foreground mb-12 max-w-2xl mx-auto">
              招待制の限定メンバーシップ。招待コードを入力して、世界最高峰の車両へのアクセスを解放してください。
            </p>
            
            <Card className="glass-card max-w-md mx-auto">
              <CardContent className="p-8">
                <div className="text-center mb-6">
                  <div className="w-16 h-16 bg-gradient-gold rounded-full flex items-center justify-center mx-auto mb-4">
                    {isValidated ? (
                      <CheckCircle className="h-8 w-8 text-infinity-black" />
                    ) : (
                      <Key className="h-8 w-8 text-infinity-black" />
                    )}
                  </div>
                  <h2 className="text-xl font-bold metallic-text" style={{ fontFamily: 'Playfair Display, serif' }}>
                    {isValidated ? "招待コード確認済み" : "招待コードを入力"}
                  </h2>
                </div>
                
                {!isValidated ? (
                  <form onSubmit={handleSubmit} className="space-y-4">
                    <div>
                      <Label htmlFor="code" className="text-left block">招待コード</Label>
                      <Input
                        id="code"
                        type="text"
                        placeholder="INFINITY-XXXX-XXXX"
                        value={code}
                        onChange={(e) => setCode(e.target.value.toUpperCase())}
                        className="bg-infinity-charcoal border-primary/30 text-center font-mono tracking-wider"
                        required
                      />
                    </div>
                    
                    <div>
                      <Label htmlFor="email" className="text-left block">メールアドレス</Label>
                      <Input
                        id="email"
                        type="email"
                        placeholder="your@email.com"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className="bg-infinity-charcoal border-primary/30"
                        required
                      />
                    </div>
                    
                    <Button 
                      type="submit" 
                      disabled={isLoading}
                      className="w-full bg-gradient-gold text-infinity-black hover:gold-glow"
                    >
                      {isLoading ? "確認中..." : "招待コードを確認"}
                    </Button>
                  </form>
                ) : (
                  <div className="space-y-4">
                    <div className="p-4 bg-green-500/10 border border-green-500/30 rounded-lg">
                      <div className="flex items-center mb-2">
                        <CheckCircle className="h-5 w-5 text-green-400 mr-2" />
                        <span className="font-semibold text-green-400">招待コード有効</span>
                      </div>
                      <p className="text-sm text-green-300">
                        招待コードが確認されました。アカウント作成に進むことができます。
                      </p>
                    </div>
                    
                    {invitationData && (
                      <div className="text-left space-y-2 text-sm">
                        <div className="flex justify-between">
                          <span className="text-muted-foreground">招待コード:</span>
                          <span className="font-mono">{invitationData.code}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-muted-foreground">有効期限:</span>
                          <span>
                            {invitationData.expiresAt 
                              ? new Date(invitationData.expiresAt).toLocaleDateString('ja-JP')
                              : '無期限'
                            }
                          </span>
                        </div>
                      </div>
                    )}
                    
                    <Button 
                      onClick={handleProceedToSignUp}
                      className="w-full bg-gradient-gold text-infinity-black hover:gold-glow"
                    >
                      アカウント作成
                    </Button>
                    
                    <Button 
                      variant="outline"
                      onClick={() => {
                        setIsValidated(false);
                        setInvitationData(null);
                        setCode("");
                        setEmail("");
                        // Clear session storage
                        sessionStorage.removeItem("pendingInvitation");
                        sessionStorage.removeItem("invitationEmail");
                      }}
                      className="w-full border-primary/30 text-primary hover:bg-primary hover:text-primary-foreground"
                    >
                      別のコードを使用
                    </Button>
                  </div>
                )}
                
                <p className="text-xs text-muted-foreground text-center mt-6">
                  参加することで、利用規約とプライバシーポリシーに同意したものとみなされます
                </p>
              </CardContent>
            </Card>
            
            {/* Stats */}
            <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-8">
              <div>
                <div className="text-3xl font-bold text-primary mb-2">2,847</div>
                <div className="text-sm text-muted-foreground">エクスクルーシブメンバー</div>
              </div>
              <div>
                <div className="text-3xl font-bold text-primary mb-2">486</div>
                <div className="text-sm text-muted-foreground">ラグジュアリー車両</div>
              </div>
              <div>
                <div className="text-3xl font-bold text-primary mb-2">23</div>
                <div className="text-sm text-muted-foreground">グローバル都市</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Why Invitation Only Section */}
      <section className="py-20 bg-gradient-dark">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            {/* Infinity Rides Logo */}
            <div className="mb-8">
              <InfinityLogo className="w-16 h-16 mx-auto mb-4 opacity-80" />
            </div>
            
            <h2 className="text-3xl md:text-4xl font-bold mb-6" style={{ fontFamily: 'Playfair Display, serif' }}>
              なぜ<span className="metallic-text">招待制</span>なのか？
            </h2>
            <p className="text-xl text-muted-foreground">
              限定性が品質、信頼、そして特別な体験を保証します
            </p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            <Card className="glass-card text-center">
              <CardContent className="p-6">
                <div className="w-12 h-12 bg-primary/20 rounded-full flex items-center justify-center mx-auto mb-4">
                  <CheckCircle className="h-6 w-6 text-primary" />
                </div>
                <h3 className="font-semibold mb-2">確認済みコミュニティ</h3>
                <p className="text-sm text-muted-foreground">
                  すべてのメンバーは既存のコミュニティメンバーによって保証され、信頼性を確保しています。
                </p>
              </CardContent>
            </Card>
            
            <Card className="glass-card text-center">
              <CardContent className="p-6">
                <div className="w-12 h-12 bg-primary/20 rounded-full flex items-center justify-center mx-auto mb-4">
                  <InfinityLogo className="w-6 h-6 text-primary" />
                </div>
                <h3 className="font-semibold mb-2">プレミアム体験</h3>
                <p className="text-sm text-muted-foreground">
                  限定メンバーシップがサービスの独占性とプレミアムな性質を維持します。
                </p>
              </CardContent>
            </Card>
            
            <Card className="glass-card text-center">
              <CardContent className="p-6">
                <div className="w-12 h-12 bg-primary/20 rounded-full flex items-center justify-center mx-auto mb-4">
                  <AlertCircle className="h-6 w-6 text-primary" />
                </div>
                <h3 className="font-semibold mb-2">責任あるシェアリング</h3>
                <p className="text-sm text-muted-foreground">
                  招待の追跡により、責任ある車両シェアリングの慣行が生まれます。
                </p>
              </CardContent>
            </Card>
          </div>
          
          <div className="text-center mt-12">
            <p className="text-muted-foreground mb-4">
              まだ招待コードをお持ちではありませんか？
            </p>
            <p className="text-sm text-muted-foreground">
              既存のInfinity Ridesメンバーと繋がるか、メンバーシップの機会について詳しく知るためにお問い合わせください。
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
