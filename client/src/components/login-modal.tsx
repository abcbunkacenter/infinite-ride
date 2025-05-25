import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Car, Key } from "lucide-react";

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
            Access Your Experience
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
                  Vehicle Owner Portal
                </h3>
                <p className="text-muted-foreground">Manage your fleet and track earnings</p>
              </div>
              
              <Button 
                onClick={() => window.location.href = '/api/login'}
                className="w-full bg-gradient-gold text-infinity-black hover:gold-glow"
              >
                Access Owner Dashboard
              </Button>
              
              <div className="text-center text-sm text-muted-foreground mt-4">
                New owner? You'll be able to register vehicles after signing in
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
                  Member Portal
                </h3>
                <p className="text-muted-foreground">Browse and book extraordinary vehicles</p>
              </div>
              
              <Button 
                onClick={() => window.location.href = '/api/login'}
                variant="outline"
                className="w-full border-primary text-primary hover:bg-primary hover:text-primary-foreground"
              >
                Access Member Portal
              </Button>
              
              <div className="text-center text-sm text-muted-foreground mt-4">
                Need an invitation? Contact an existing member
              </div>
            </CardContent>
          </Card>
        </div>
      </DialogContent>
    </Dialog>
  );
}
