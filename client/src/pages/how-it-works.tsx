import { Navigation } from "@/components/navigation";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { InfinityLogo } from "@/lib/infinity-logo";
import { UserCheck, Car, Shield, Star, Users, Key, CheckCircle, ArrowRight } from "lucide-react";
import { T } from "@/components/T";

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
            <span className="metallic-text"><T id="hiw_hero_title" /></span>
          </h1>
          <p className="text-xl md:text-2xl text-muted-foreground max-w-4xl mx-auto whitespace-pre-line">
            <T id="hiw_hero_subtitle" />
          </p>
        </div>
      </section>

      {/* Membership System Overview */}
      <section className="py-20 bg-gradient-to-b from-infinity-charcoal/20 to-background">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-6" style={{ fontFamily: 'Playfair Display, serif' }}>
              <span className="metallic-text"><T id="hiw_membership_title" /></span> <T id="hiw_membership_title_accent" />
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              <T id="hiw_membership_subtitle" />
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 mb-16">
            <Card className="glass-card rounded-2xl overflow-hidden hover-lift">
              <CardContent className="p-8 text-center">
                <div className="bg-primary/20 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6">
                  <Key className="h-8 w-8 text-primary" />
                </div>
                <h3 className="text-2xl font-bold mb-4" style={{ fontFamily: 'Playfair Display, serif' }}>
                  <T id="hiw_invite_only_title" />
                </h3>
                <p className="text-muted-foreground"><T id="hiw_invite_only_desc" /></p>
              </CardContent>
            </Card>

            <Card className="glass-card rounded-2xl overflow-hidden hover-lift">
              <CardContent className="p-8 text-center">
                <div className="bg-primary/20 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6">
                  <UserCheck className="h-8 w-8 text-primary" />
                </div>
                <h3 className="text-2xl font-bold mb-4" style={{ fontFamily: 'Playfair Display, serif' }}>
                  <T id="hiw_accountability_title" />
                </h3>
                <p className="text-muted-foreground"><T id="hiw_accountability_desc" /></p>
              </CardContent>
            </Card>

            <Card className="glass-card rounded-2xl overflow-hidden hover-lift">
              <CardContent className="p-8 text-center">
                <div className="bg-primary/20 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6">
                  <Shield className="h-8 w-8 text-primary" />
                </div>
                <h3 className="text-2xl font-bold mb-4" style={{ fontFamily: 'Playfair Display, serif' }}>
                  <T id="hiw_screening_title" />
                </h3>
                <p className="text-muted-foreground"><T id="hiw_screening_desc" /></p>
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
              <span className="metallic-text"><T id="hiw_flow_title" /></span>
            </h2>
          </div>

          <div className="space-y-16">
            {/* For Members */}
            <div>
              <h3 className="text-3xl font-bold mb-12 text-center" style={{ fontFamily: 'Playfair Display, serif' }}>
                <T id="hiw_member_flow_title" />
              </h3>
              
              <div className="grid md:grid-cols-4 gap-8">
                {[
                  { title: "hiw_member_step1_title" as const, desc: "hiw_member_step1_desc" as const },
                  { title: "hiw_member_step2_title" as const, desc: "hiw_member_step2_desc" as const },
                  { title: "hiw_member_step3_title" as const, desc: "hiw_member_step3_desc" as const },
                  { title: "hiw_member_step4_title" as const, desc: "hiw_member_step4_desc" as const },
                ].map((step, i) => (
                  <div key={i} className="text-center">
                    <div className="bg-gradient-to-r from-primary to-primary/80 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6">
                      <span className="text-2xl font-bold text-primary-foreground">{i + 1}</span>
                    </div>
                    <h4 className="text-xl font-semibold mb-3"><T id={step.title} /></h4>
                    <p className="text-muted-foreground"><T id={step.desc} /></p>
                  </div>
                ))}
              </div>
            </div>

            <div className="border-t border-primary/20 pt-16">
              <h3 className="text-3xl font-bold mb-12 text-center" style={{ fontFamily: 'Playfair Display, serif' }}>
                <T id="hiw_owner_flow_title" />
              </h3>
              
              <div className="grid md:grid-cols-4 gap-8">
                {[
                  { title: "hiw_owner_step1_title" as const, desc: "hiw_owner_step1_desc" as const },
                  { title: "hiw_owner_step2_title" as const, desc: "hiw_owner_step2_desc" as const },
                  { title: "hiw_owner_step3_title" as const, desc: "hiw_owner_step3_desc" as const },
                  { title: "hiw_owner_step4_title" as const, desc: "hiw_owner_step4_desc" as const },
                ].map((step, i) => (
                  <div key={i} className="text-center">
                    <div className="bg-gradient-to-r from-primary/80 to-primary w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6">
                      <span className="text-2xl font-bold text-primary-foreground">{i + 1}</span>
                    </div>
                    <h4 className="text-xl font-semibold mb-3"><T id={step.title} /></h4>
                    <p className="text-muted-foreground"><T id={step.desc} /></p>
                  </div>
                ))}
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
              <span className="metallic-text"><T id="hiw_safety_title" /></span> <T id="hiw_safety_title_accent" />
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              <T id="hiw_safety_subtitle" />
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              { icon: Shield, title: "hiw_insurance_title" as const, desc: "hiw_insurance_desc" as const },
              { icon: UserCheck, title: "hiw_identity_title" as const, desc: "hiw_identity_desc" as const },
              { icon: Users, title: "hiw_responsibility_title" as const, desc: "hiw_responsibility_desc" as const },
              { icon: Star, title: "hiw_rating_title" as const, desc: "hiw_rating_desc" as const },
              { icon: Car, title: "hiw_quality_title" as const, desc: "hiw_quality_desc" as const },
              { icon: CheckCircle, title: "hiw_support_title" as const, desc: "hiw_support_desc" as const },
            ].map(({ icon: Icon, title, desc }, i) => (
              <Card key={i} className="glass-card rounded-2xl overflow-hidden">
                <CardContent className="p-6">
                  <div className="flex items-center mb-4">
                    <Icon className="h-8 w-8 text-primary mr-3" />
                    <h3 className="text-xl font-semibold"><T id={title} /></h3>
                  </div>
                  <p className="text-muted-foreground"><T id={desc} /></p>
                </CardContent>
              </Card>
            ))}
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
              <span className="metallic-text"><T id="hiw_benefits_title" /></span> <T id="hiw_benefits_title_accent" />
            </h2>
          </div>

          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <div className="space-y-6">
                {[
                  { title: "hiw_benefit_premium_title" as const, desc: "hiw_benefit_premium_desc" as const },
                  { title: "hiw_benefit_priority_title" as const, desc: "hiw_benefit_priority_desc" as const },
                  { title: "hiw_benefit_concierge_title" as const, desc: "hiw_benefit_concierge_desc" as const },
                  { title: "hiw_benefit_events_title" as const, desc: "hiw_benefit_events_desc" as const },
                ].map(({ title, desc }, i) => (
                  <div key={i} className="flex items-start space-x-4">
                    <div className="bg-primary/20 p-2 rounded-lg">
                      <CheckCircle className="h-6 w-6 text-primary" />
                    </div>
                    <div>
                      <h3 className="text-xl font-semibold mb-2"><T id={title} /></h3>
                      <p className="text-muted-foreground"><T id={desc} /></p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-gradient-to-br from-primary/10 to-primary/5 p-8 rounded-2xl border border-primary/20">
              <h3 className="text-2xl font-bold mb-6" style={{ fontFamily: 'Playfair Display, serif' }}>
                <T id="hiw_have_code" />
              </h3>
              <p className="text-muted-foreground mb-6">
                <T id="hiw_have_code_desc" />
              </p>
              <Button className="w-full bg-gradient-to-r from-primary to-primary/80 hover:from-primary/90 hover:to-primary text-primary-foreground font-semibold py-4">
                <T id="hiw_enter_code_btn" />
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
              <T id="nav_brand" />
            </span>
          </div>
          <p className="text-muted-foreground">
            <T id="hiw_footer_copy" />
          </p>
        </div>
      </footer>
    </div>
  );
}
