import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Car, Key } from "lucide-react";
import { T } from "./T";

interface LoginModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function LoginModal({ isOpen, onClose }: LoginModalProps) {
  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-4xl bg-infinity-black border border-primary/20">
        <DialogHeader>
          <DialogTitle className="text-center text-2xl metallic-text" style={{ fontFamily: 'Playfair Display, serif' }}>
            <T id="login_modal_title" />
          </DialogTitle>
        </DialogHeader>
        
        <div className="grid md:grid-cols-2 gap-6 p-6">
          {/* Owner Portal */}
          <Card className="glass-card">
            <CardContent className="p-6">
              <div className="text-center mb-6">
                <div className="w-16 h-16 bg-gradient-gold rounded-full flex items-center justify-center mx-auto mb-4">
                  <Car className="w-8 h-8 text-infinity-black" />
                </div>
                <h3 className="text-xl font-bold mb-2 metallic-text" style={{ fontFamily: 'Playfair Display, serif' }}>
                  <T id="login_modal_owner_title" />
                </h3>
                <p className="text-muted-foreground"><T id="login_modal_owner_desc" /></p>
              </div>
              
              <Button 
                onClick={() => window.location.href = '/api/login'}
                className="w-full bg-gradient-gold text-infinity-black hover:gold-glow"
              >
                <T id="login_modal_owner_btn" />
              </Button>
              
              <div className="text-center text-sm text-muted-foreground mt-4">
                <T id="login_modal_owner_new" />
              </div>
            </CardContent>
          </Card>
          
          {/* Member Portal */}
          <Card className="glass-card">
            <CardContent className="p-6">
              <div className="text-center mb-6">
                <div className="w-16 h-16 bg-gradient-gold rounded-full flex items-center justify-center mx-auto mb-4">
                  <Key className="w-8 h-8 text-infinity-black" />
                </div>
                <h3 className="text-xl font-bold mb-2 metallic-text" style={{ fontFamily: 'Playfair Display, serif' }}>
                  <T id="login_modal_member_title" />
                </h3>
                <p className="text-muted-foreground"><T id="login_modal_member_desc" /></p>
              </div>
              
              <Button 
                onClick={() => window.location.href = '/api/login'}
                variant="outline"
                className="w-full border-primary text-primary hover:bg-primary hover:text-primary-foreground"
              >
                <T id="login_modal_member_btn" />
              </Button>
              
              <div className="text-center text-sm text-muted-foreground mt-4">
                <T id="login_modal_member_new" />
              </div>
            </CardContent>
          </Card>
        </div>
      </DialogContent>
    </Dialog>
  );
}
