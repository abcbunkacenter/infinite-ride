import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent } from "@/components/ui/card";
import { useState } from "react";
import { useToast } from "@/hooks/use-toast";
import { apiRequest } from "@/lib/queryClient";

interface InvitationModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function InvitationModal({ isOpen, onClose }: InvitationModalProps) {
  const [code, setCode] = useState("");
  const [email, setEmail] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    try {
      // First validate the invitation code
      const validateResponse = await apiRequest("POST", "/api/invitations/validate", { code });
      
      if (validateResponse.ok) {
        // Redirect to login with invitation code in session storage
        sessionStorage.setItem("pendingInvitation", code);
        sessionStorage.setItem("invitationEmail", email);
        window.location.href = '/api/login';
      }
    } catch (error) {
      console.error("Invitation validation error:", error);
      toast({
        title: "Invalid Invitation",
        description: "The invitation code is invalid, expired, or has been used.",
        variant: "destructive",
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-md bg-infinity-black border border-primary/20">
        <DialogHeader>
          <DialogTitle className="text-center text-2xl metallic-text" style={{ fontFamily: 'Playfair Display, serif' }}>
            Join the Circle
          </DialogTitle>
        </DialogHeader>
        
        <Card className="glass-card">
          <CardContent className="p-6">
            <p className="text-center text-muted-foreground mb-6">
              Exclusive membership by invitation only. Enter your code to unlock access to extraordinary vehicles.
            </p>
            
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <Label htmlFor="code">Invitation Code</Label>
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
                <Label htmlFor="email">Your Email</Label>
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
                {isLoading ? "Validating..." : "Unlock Membership"}
              </Button>
              
              <p className="text-xs text-muted-foreground text-center">
                By joining, you agree to our Terms of Service and Privacy Policy
              </p>
            </form>
          </CardContent>
        </Card>
      </DialogContent>
    </Dialog>
  );
}
