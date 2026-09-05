import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { HeroSection } from "@/components/sections/hero-section"
import { ValuePillarsSection } from "@/components/sections/value-pillars-section"
import { SolutionsGridSection } from "@/components/sections/solutions-grid-section"
import { PlatformSection } from "@/components/sections/platform-section"
import { StatsBandSection } from "@/components/sections/stats-band-section"
import { TrustSection } from "@/components/sections/trust-section"
import { TestimonialsSection } from "@/components/sections/testimonials-section"
import { CTABannerSection } from "@/components/sections/cta-banner-section"

export default function HomePage() {
  return (
    <>
      <Header />
      <main>
        <HeroSection />
        <ValuePillarsSection />
        <SolutionsGridSection />
        <PlatformSection />
        <StatsBandSection />
        <TrustSection />
        <TestimonialsSection />
        <CTABannerSection />
      </main>
      <Footer />
    </>
  )
}
