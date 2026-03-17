import { Link, useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { InfinityLogo } from "@/lib/infinity-logo";
import { useAuth } from "@/hooks/useAuth";
import { useState } from "react";
import { Menu, X } from "lucide-react";
import { MobileNavigation } from "./mobile-navigation";

export function Navigation() {
  const { isAuthenticated, user } = useAuth();
  const [location] = useLocation();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-infinity-black/90 backdrop-blur-md border-b border-primary/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <Link href="/" className="flex items-center space-x-3">
            <InfinityLogo />
            <span className="font-bold text-xl metallic-text" style={{ fontFamily: 'Playfair Display, serif' }}>
              インフェネットライド
            </span>
          </Link>
          
          <div className="hidden md:flex items-center space-x-8">
            {!isAuthenticated ? (
              <>
                <Link href="/how-it-works" className="text-muted-foreground hover:text-primary transition-colors">
                  仕組み
                </Link>
                <Link href="/browse-cars" className="text-muted-foreground hover:text-primary transition-colors">
                  車両一覧を見る
                </Link>
                <Link href="/private-aircraft" className="text-muted-foreground hover:text-primary transition-colors">
                  空のリムジン
                </Link>
                <Link href="/air-passage" className="text-muted-foreground hover:text-primary transition-colors">
                  Air Passage
                </Link>
                <Link href="/invitation" className="text-muted-foreground hover:text-primary transition-colors">
                  クラブ参加
                </Link>
                <Button 
                  onClick={() => window.location.href = '/api/login'}
                  className="bg-gradient-gold text-infinity-black hover:gold-glow"
                >
                  サインイン
                </Button>
              </>
            ) : (
              <>
                <Link href="/" className="text-muted-foreground hover:text-primary transition-colors">
                  ホーム
                </Link>
                {user?.userType === 'owner' || user?.userType === 'both' ? (
                  <Link href="/owner" className="text-muted-foreground hover:text-primary transition-colors">
                    オーナーダッシュボード
                  </Link>
                ) : null}
                <Link href="/member" className="text-muted-foreground hover:text-primary transition-colors">
                  メンバーポータル
                </Link>
                <Button 
                  onClick={() => window.location.href = '/api/logout'}
                  variant="outline"
                  className="border-primary text-primary hover:bg-primary hover:text-primary-foreground"
                >
                  サインアウト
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
                    仕組み
                  </Link>
                  <Link href="/browse-cars" className="text-muted-foreground hover:text-primary transition-colors">
                    車両一覧を見る
                  </Link>
                  <Link href="/private-aircraft" className="text-muted-foreground hover:text-primary transition-colors">
                    空のリムジン
                  </Link>
                  <Link href="/air-passage" className="text-muted-foreground hover:text-primary transition-colors">
                    Air Passage
                  </Link>
                  <Link href="/invitation" className="text-muted-foreground hover:text-primary transition-colors">
                    クラブ参加
                  </Link>
                  <Button 
                    onClick={() => window.location.href = '/api/login'}
                    className="bg-gradient-gold text-infinity-black"
                  >
                    サインイン
                  </Button>
                </>
              ) : (
                <>
                  <Link href="/" className="text-muted-foreground hover:text-primary transition-colors">
                    Home
                  </Link>
                  {user?.userType === 'owner' || user?.userType === 'both' ? (
                    <Link href="/owner" className="text-muted-foreground hover:text-primary transition-colors">
                      Owner Dashboard
                    </Link>
                  ) : null}
                  <Link href="/member" className="text-muted-foreground hover:text-primary transition-colors">
                    Member Portal
                  </Link>
                  <Button 
                    onClick={() => window.location.href = '/api/logout'}
                    variant="outline"
                    className="border-primary text-primary hover:bg-primary hover:text-primary-foreground"
                  >
                    Sign Out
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
