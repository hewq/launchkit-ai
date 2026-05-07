import {
  features,
  faqs,
  pricingPlans,
  siteConfig,
  useCases,
} from "@/data/landing";
import { Hero } from "@/components/marketing/hero";
import { Navbar } from "@/components/marketing/navbar";
import { FeaturesSection } from "@/components/marketing/features-section";
import { UseCasesSection } from "@/components/marketing/use-cases-section";
import { PricingSection } from "@/components/marketing/pricing-section";
import { FAQSection } from "@/components/marketing/faq-section";
import { CTAFooterSection } from "@/components/marketing/cta-footer-section";

export function LandingPage() {
  return (
    <main className="min-h-screen bg-background text-foreground">
      <Navbar />
      <Hero />
      <FeaturesSection />
      <UseCasesSection />
      <PricingSection />
      <FAQSection />
      <CTAFooterSection />
    </main>
  );
}
