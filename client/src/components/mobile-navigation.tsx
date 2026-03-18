import { useState } from "react";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { Menu, Car, Plane, Users, HelpCircle, LogIn } from "lucide-react";
import { InfinityLogo } from "@/lib/infinity-logo";
import { useAuth } from "@/hooks/useAuth";
import { LanguageSwitcher } from "./language-switcher";
import { T } from "./T";

export function MobileNavigation() {
  const [isOpen, setIsOpen] = useState(false);
  const { isAuthenticated, user } = useAuth();

  const closeMenu = () => setIsOpen(false);

  return (
    <Sheet open={isOpen} onOpenChange={setIsOpen}>
      <SheetTrigger asChild>
        <Button
          variant="ghost"
          size="icon"
          className="md:hidden text-white hover:bg-white/10"
        >
          <Menu className="h-6 w-6" />
        </Button>
      </SheetTrigger>
      
      <SheetContent
        side="right"
        className="w-80 bg-infinity-black border-primary/20 text-white"
      >
        <div className="flex flex-col h-full">
          {/* Header */}
          <div className="flex items-center space-x-3 pb-6 border-b border-primary/20">
            <InfinityLogo className="w-8 h-8" />
            <span className="font-bold text-lg metallic-text" style={{ fontFamily: 'Playfair Display, serif' }}>
              <T id="nav_brand" />
            </span>
          </div>

          {/* Language switcher */}
          <div className="pt-4 pb-2">
            <LanguageSwitcher />
          </div>

          {/* Navigation Items */}
          <nav className="flex-1 pt-4">
            <div className="space-y-2">
              {!isAuthenticated ? (
                <>
                  <Link href="/how-it-works" onClick={closeMenu}>
                    <div className="flex items-center space-x-3 p-3 rounded-lg hover:bg-white/5 transition-colors">
                      <HelpCircle className="w-5 h-5 text-primary" />
                      <span><T id="nav_how_it_works" /></span>
                    </div>
                  </Link>
                  
                  <Link href="/browse-cars" onClick={closeMenu}>
                    <div className="flex items-center space-x-3 p-3 rounded-lg hover:bg-white/5 transition-colors">
                      <Car className="w-5 h-5 text-primary" />
                      <span><T id="nav_browse_cars" /></span>
                    </div>
                  </Link>
                  
                  <Link href="/private-aircraft" onClick={closeMenu}>
                    <div className="flex items-center space-x-3 p-3 rounded-lg hover:bg-white/5 transition-colors">
                      <Plane className="w-5 h-5 text-primary" />
                      <span><T id="nav_private_aircraft" /></span>
                    </div>
                  </Link>

                  <Link href="/air-passage" onClick={closeMenu}>
                    <div className="flex items-center space-x-3 p-3 rounded-lg hover:bg-white/5 transition-colors">
                      <Plane className="w-5 h-5 text-primary" />
                      <span><T id="nav_air_passage" /></span>
                    </div>
                  </Link>
                  
                  <Link href="/invitation" onClick={closeMenu}>
                    <div className="flex items-center space-x-3 p-3 rounded-lg hover:bg-white/5 transition-colors">
                      <Users className="w-5 h-5 text-primary" />
                      <span><T id="nav_invitation" /></span>
                    </div>
                  </Link>
                </>
              ) : (
                <>
                  <Link href="/" onClick={closeMenu}>
                    <div className="flex items-center space-x-3 p-3 rounded-lg hover:bg-white/5 transition-colors">
                      <Car className="w-5 h-5 text-primary" />
                      <span><T id="nav_home" /></span>
                    </div>
                  </Link>
                  
                  <Link href="/member" onClick={closeMenu}>
                    <div className="flex items-center space-x-3 p-3 rounded-lg hover:bg-white/5 transition-colors">
                      <Users className="w-5 h-5 text-primary" />
                      <span><T id="nav_member_portal" /></span>
                    </div>
                  </Link>
                  
                  <Link href="/owner" onClick={closeMenu}>
                    <div className="flex items-center space-x-3 p-3 rounded-lg hover:bg-white/5 transition-colors">
                      <Car className="w-5 h-5 text-primary" />
                      <span><T id="nav_owner_dashboard" /></span>
                    </div>
                  </Link>
                  
                  <Link href="/private-aircraft" onClick={closeMenu}>
                    <div className="flex items-center space-x-3 p-3 rounded-lg hover:bg-white/5 transition-colors">
                      <Plane className="w-5 h-5 text-primary" />
                      <span><T id="nav_private_aircraft" /></span>
                    </div>
                  </Link>
                </>
              )}
            </div>
          </nav>

          {/* Footer */}
          <div className="pt-6 border-t border-primary/20">
            {!isAuthenticated ? (
              <Button 
                onClick={() => {
                  closeMenu();
                  window.location.href = '/api/login';
                }}
                className="w-full bg-gradient-gold text-infinity-black hover:gold-glow"
              >
                <LogIn className="w-4 h-4 mr-2" />
                <T id="nav_login" />
              </Button>
            ) : (
              <div className="space-y-3">
                {user && (
                  <div className="text-center p-3 bg-white/5 rounded-lg">
                    <p className="text-sm text-muted-foreground"><T id="nav_logged_in_as" /></p>
                    <p className="font-semibold">{user.email}</p>
                  </div>
                )}
                <Button 
                  onClick={() => {
                    closeMenu();
                    window.location.href = '/api/logout';
                  }}
                  variant="outline"
                  className="w-full border-primary text-primary hover:bg-primary hover:text-primary-foreground"
                >
                  <T id="nav_logout" />
                </Button>
              </div>
            )}
          </div>
        </div>
      </SheetContent>
    </Sheet>
  );
}
