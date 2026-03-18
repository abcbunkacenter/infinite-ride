import { Link, useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { InfinityLogo } from "@/lib/infinity-logo";
import { useAuth } from "@/hooks/useAuth";
import { useState } from "react";
import { Menu, X } from "lucide-react";
import { MobileNavigation } from "./mobile-navigation";
import { LanguageSwitcher } from "./language-switcher";
import { T, useT } from "./T";

export function Navigation() {
  const { isAuthenticated, user } = useAuth();
  const [location] = useLocation();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const t = useT();

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-infinity-black/90 backdrop-blur-md border-b border-primary/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <Link href="/" className="flex items-center space-x-3">
            <InfinityLogo />
            <span className="font-bold text-xl metallic-text" style={{ fontFamily: 'Playfair Display, serif' }}>
              <T id="nav_brand" />
            </span>
          </Link>
          
          <div className="hidden md:flex items-center space-x-6">
            {!isAuthenticated ? (
              <>
                <Link href="/how-it-works" className="text-muted-foreground hover:text-primary transition-colors">
                  <T id="nav_how_it_works" />
                </Link>
                <Link href="/browse-cars" className="text-muted-foreground hover:text-primary transition-colors">
                  <T id="nav_browse_cars" />
                </Link>
                <Link href="/private-aircraft" className="text-muted-foreground hover:text-primary transition-colors">
                  <T id="nav_private_aircraft" />
                </Link>
                <Link href="/air-passage" className="text-muted-foreground hover:text-primary transition-colors">
                  <T id="nav_air_passage" />
                </Link>
                <Link href="/invitation" className="text-muted-foreground hover:text-primary transition-colors">
                  <T id="nav_invitation" />
                </Link>
                <LanguageSwitcher />
                <Button 
                  onClick={() => window.location.href = '/api/login'}
                  className="bg-gradient-gold text-infinity-black hover:gold-glow"
                >
                  <T id="nav_sign_in" />
                </Button>
              </>
            ) : (
              <>
                <Link href="/" className="text-muted-foreground hover:text-primary transition-colors">
                  <T id="nav_home" />
                </Link>
                {user?.userType === 'owner' || user?.userType === 'both' ? (
                  <Link href="/owner" className="text-muted-foreground hover:text-primary transition-colors">
                    <T id="nav_owner_dashboard" />
                  </Link>
                ) : null}
                <Link href="/member" className="text-muted-foreground hover:text-primary transition-colors">
                  <T id="nav_member_portal" />
                </Link>
                <LanguageSwitcher />
                <Button 
                  onClick={() => window.location.href = '/api/logout'}
                  variant="outline"
                  className="border-primary text-primary hover:bg-primary hover:text-primary-foreground"
                >
                  <T id="nav_sign_out" />
                </Button>
              </>
            )}
          </div>
          
          <button 
            className="md:hidden text-primary"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
        
        {/* Mobile menu */}
        {isMobileMenuOpen && (
          <div className="md:hidden py-4 border-t border-primary/20">
            <div className="flex flex-col space-y-4">
              {!isAuthenticated ? (
                <>
                  <Link href="/how-it-works" className="text-muted-foreground hover:text-primary transition-colors">
                    <T id="nav_how_it_works" />
                  </Link>
                  <Link href="/browse-cars" className="text-muted-foreground hover:text-primary transition-colors">
                    <T id="nav_browse_cars" />
                  </Link>
                  <Link href="/private-aircraft" className="text-muted-foreground hover:text-primary transition-colors">
                    <T id="nav_private_aircraft" />
                  </Link>
                  <Link href="/air-passage" className="text-muted-foreground hover:text-primary transition-colors">
                    <T id="nav_air_passage" />
                  </Link>
                  <Link href="/invitation" className="text-muted-foreground hover:text-primary transition-colors">
                    <T id="nav_invitation" />
                  </Link>
                  <LanguageSwitcher className="self-start" />
                  <Button 
                    onClick={() => window.location.href = '/api/login'}
                    className="bg-gradient-gold text-infinity-black"
                  >
                    <T id="nav_sign_in" />
                  </Button>
                </>
              ) : (
                <>
                  <Link href="/" className="text-muted-foreground hover:text-primary transition-colors">
                    <T id="nav_home" />
                  </Link>
                  {user?.userType === 'owner' || user?.userType === 'both' ? (
                    <Link href="/owner" className="text-muted-foreground hover:text-primary transition-colors">
                      <T id="nav_owner_dashboard" />
                    </Link>
                  ) : null}
                  <Link href="/member" className="text-muted-foreground hover:text-primary transition-colors">
                    <T id="nav_member_portal" />
                  </Link>
                  <LanguageSwitcher className="self-start" />
                  <Button 
                    onClick={() => window.location.href = '/api/logout'}
                    variant="outline"
                    className="border-primary text-primary hover:bg-primary hover:text-primary-foreground"
                  >
                    <T id="nav_sign_out" />
                  </Button>
                </>
              )}
            </div>
          </div>
        )}
        
        {/* Mobile Navigation */}
        <MobileNavigation />
      </div>
    </nav>
  );
}
