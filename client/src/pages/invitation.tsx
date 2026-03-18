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
import { T, useT } from "@/components/T";
import infinityLogoPath from "@assets/Infinity Rides Logo Crop.jpg";

export default function Invitation() {
  const [code, setCode] = useState("");
  const [email, setEmail] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [isValidated, setIsValidated] = useState(false);
  const [invitationData, setInvitationData] = useState<any>(null);
  const { toast } = useToast();
  const t = useT();

  useEffect(() => {
    const pendingCode = sessionStorage.getItem("pendingInvitation");
    const pendingEmail = sessionStorage.getItem("invitationEmail");
    
    if (pendingCode) {
      setCode(pendingCode);
      if (pendingEmail) setEmail(pendingEmail);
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
          title: t("invitation_toast_valid_title"),
          description: t("invitation_toast_valid_desc"),
        });
      }
    } catch (error) {
      console.error("Invitation validation error:", error);
      toast({
        title: t("invitation_toast_invalid_title"),
        description: t("invitation_toast_invalid_desc"),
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
        title: t("invitation_toast_required_title"),
        description: t("invitation_toast_required_desc"),
        variant: "destructive",
      });
      return;
    }
    await validateInvitation(code);
  };

  const handleProceedToSignUp = () => {
    sessionStorage.setItem("pendingInvitation", code);
    sessionStorage.setItem("invitationEmail", email);
    window.location.href = '/api/login';
  };

  return (
    <div className="min-h-screen bg-infinity-black text-white">
      <Navigation />
      
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        <div className="relative z-20 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="fade-in">
            <div className="mb-12">
              <img 
                src={infinityLogoPath} 
                alt="Infinity Rides Logo" 
                className="w-32 h-32 object-contain mx-auto mb-8" 
              />
            </div>
            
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
                    {isValidated ? <T id="invitation_validated_title" /> : <T id="invitation_enter_title" />}
                  </h2>
                </div>
                
                {!isValidated ? (
                  <form onSubmit={handleSubmit} className="space-y-4">
                    <div>
                      <Label htmlFor="code" className="text-left block">
                        <T id="invitation_code_label" />
                      </Label>
                      <Input
                        id="code"
                        type="text"
                        placeholder={t("invitation_code_placeholder")}
                        value={code}
                        onChange={(e) => setCode(e.target.value.toUpperCase())}
                        className="bg-infinity-charcoal border-primary/30 text-center font-mono tracking-wider"
                        required
                      />
                    </div>
                    
                    <div>
                      <Label htmlFor="email" className="text-left block">
                        <T id="invitation_email_label" />
                      </Label>
                      <Input
                        id="email"
                        type="email"
                        placeholder={t("invitation_email_placeholder")}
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
                      {isLoading ? <T id="invitation_validating" /> : <T id="invitation_verify_btn" />}
                    </Button>
                  </form>
                ) : (
                  <div className="space-y-4">
                    <div className="p-4 bg-green-500/10 border border-green-500/30 rounded-lg">
                      <div className="flex items-center mb-2">
                        <CheckCircle className="h-5 w-5 text-green-400 mr-2" />
                        <span className="font-semibold text-green-400"><T id="invitation_valid_title" /></span>
                      </div>
                      <p className="text-sm text-green-300">
                        <T id="invitation_valid_desc" />
                      </p>
                    </div>
                    
                    {invitationData && (
                      <div className="text-left space-y-2 text-sm">
                        <div className="flex justify-between">
                          <span className="text-muted-foreground"><T id="invitation_code_field" /></span>
                          <span className="font-mono">{invitationData.code}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-muted-foreground"><T id="invitation_expires" /></span>
                          <span>
                            {invitationData.expiresAt 
                              ? new Date(invitationData.expiresAt).toLocaleDateString('ja-JP')
                              : <T id="invitation_no_expiry" />
                            }
                          </span>
                        </div>
                      </div>
                    )}
                    
                    <Button 
                      onClick={handleProceedToSignUp}
                      className="w-full bg-gradient-gold text-infinity-black hover:gold-glow"
                    >
                      <T id="invitation_create_account" />
                    </Button>
                    
                    <Button 
                      variant="outline"
                      onClick={() => {
                        setIsValidated(false);
                        setInvitationData(null);
                        setCode("");
                        setEmail("");
                        sessionStorage.removeItem("pendingInvitation");
                        sessionStorage.removeItem("invitationEmail");
                      }}
                      className="w-full border-primary/30 text-primary hover:bg-primary hover:text-primary-foreground"
                    >
                      <T id="invitation_use_different" />
                    </Button>
                  </div>
                )}
              </CardContent>
            </Card>
            
            {/* Stats */}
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
    </div>
  );
}
