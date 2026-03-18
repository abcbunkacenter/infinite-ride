import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { useAuth } from "@/hooks/useAuth";
import { MobileAppBanner } from "@/components/mobile-app-banner";
import { MobileOptimizations } from "@/components/mobile-optimizations";
import { LanguageProvider } from "@/lib/language-context";
import Landing from "@/pages/landing";
import Home from "@/pages/home";
import OwnerDashboard from "@/pages/owner-dashboard";
import MemberPortal from "@/pages/member-portal";
import Invitation from "@/pages/invitation";
import BrowseCars from "@/pages/browse-cars";
import PrivateAircraft from "@/pages/private-aircraft";
import AirPassage from "@/pages/air-passage";
import HowItWorks from "@/pages/how-it-works";
import NotFound from "@/pages/not-found";

function Router() {
  const { isAuthenticated, isLoading } = useAuth();

  return (
    <Switch>
      {/* Public routes - accessible to everyone */}
      <Route path="/browse-cars" component={BrowseCars} />
      <Route path="/private-aircraft" component={PrivateAircraft} />
      <Route path="/air-passage" component={AirPassage} />
      <Route path="/invitation" component={Invitation} />
      <Route path="/how-it-works" component={HowItWorks} />
      
      {isLoading || !isAuthenticated ? (
        <>
          <Route path="/" component={Landing} />
        </>
      ) : (
        <>
          <Route path="/" component={Home} />
          <Route path="/owner" component={OwnerDashboard} />
          <Route path="/member" component={MemberPortal} />
        </>
      )}
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <LanguageProvider>
        <TooltipProvider>
          <div className="min-h-screen bg-infinity-black text-white">
            <MobileOptimizations />
            <Toaster />
            <Router />
          </div>
        </TooltipProvider>
      </LanguageProvider>
    </QueryClientProvider>
  );
}

export default App;
