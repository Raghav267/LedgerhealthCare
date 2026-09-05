import type { Metadata } from "next"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { PageHeader } from "@/components/page-header"
import { CTABannerSection } from "@/components/sections/cta-banner-section"
import { Check, Shield, Zap, Users, BarChart3, HeadphonesIcon } from "lucide-react"

export const metadata: Metadata = {
  title: "Why LedgerHealthCare",
  description: "Discover what makes LedgerHealthCare the preferred RCM partner for healthcare providers nationwide.",
}

const differentiators = [
  {
    icon: Shield,
    title: "Uncompromising Compliance",
    description: "HIPAA compliance is not an afterthought—it is embedded in every process, every tool, and every team member. We maintain a zero-violation track record and undergo regular third-party audits.",
  },
  {
    icon: Zap,
    title: "Technology-First Approach",
    description: "Our proprietary platform combines automation, AI-powered analytics, and intuitive interfaces to accelerate your revenue cycle while reducing manual errors and overhead.",
  },
  {
    icon: Users,
    title: "Dedicated Expert Teams",
    description: "You are not just another account number. Every client gets a dedicated team of billing specialists, compliance officers, and account managers who understand your specialty.",
  },
  {
    icon: BarChart3,
    title: "Transparent Reporting",
    description: "Real-time dashboards and detailed analytics give you complete visibility into your revenue cycle performance. No black boxes, no surprises—just clear, actionable insights.",
  },
  {
    icon: HeadphonesIcon,
    title: "Responsive Support",
    description: "Questions do not wait for business hours. Our support team is available when you need them, with average response times under 2 hours for critical issues.",
  },
  {
    icon: Check,
    title: "Proven Results",
    description: "Our clients see an average 35% reduction in denial rates, 23% improvement in days in A/R, and 99.5% client retention rate. Results you can measure.",
  },
]

const comparisons = [
  { feature: "Dedicated Account Team", us: true, others: "Varies" },
  { feature: "Real-Time Analytics Dashboard", us: true, others: "Limited" },
  { feature: "HIPAA Compliance Guarantee", us: true, others: "Varies" },
  { feature: "Six Sigma Quality Process", us: true, others: "Rare" },
  { feature: "Specialty-Specific Expertise", us: true, others: "Generalist" },
  { feature: "Transparent Pricing", us: true, others: "Hidden Fees" },
  { feature: "Provider Education Programs", us: true, others: "Rare" },
  { feature: "24/7 Support Availability", us: true, others: "Business Hours" },
]

export default function WhyLedgerHealthCarePage() {
  return (
    <>
      <Header />
      <main>
        <PageHeader
          badge="Why Choose Us"
          title="Why LedgerHealthCare"
          description="In a crowded market of RCM providers, we stand apart through our unwavering commitment to technology, transparency, and measurable results."
        />

        {/* Differentiators */}
        <section className="bg-cream py-12 lg:py-10">
          <div className="mx-auto max-w-7xl px-4 lg:px-8">
            <div className="text-center">
              <h2 className="font-serif text-3xl font-semibold text-ink md:text-4xl">
                What sets us apart
              </h2>
              <p className="mx-auto mt-4 max-w-2xl text-lg text-muted-foreground">
                Six key differentiators that make LedgerHealthCare the smart choice for 
                healthcare revenue cycle management.
              </p>
            </div>

            <div className="mt-10 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
              {differentiators.map((item) => (
                <div
                  key={item.title}
                  className="rounded-2xl border border-border bg-card p-8 transition-all hover:border-teal/30 hover:shadow-lg"
                >
                  <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-teal/10 text-teal">
                    <item.icon className="h-6 w-6" />
                  </div>
                  <h3 className="text-lg font-semibold text-ink">{item.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Comparison Table */}
        <section className="bg-card py-12 lg:py-10">
          <div className="mx-auto max-w-4xl px-4 lg:px-8">
            <div className="text-center">
              <h2 className="font-serif text-3xl font-semibold text-ink md:text-4xl">
                How we compare
              </h2>
              <p className="mx-auto mt-4 max-w-2xl text-lg text-muted-foreground">
                See how LedgerHealthCare stacks up against typical industry offerings.
              </p>
            </div>

            <div className="mt-8 overflow-hidden rounded-2xl border border-border">
              <table className="w-full">
                <thead>
                  <tr className="bg-ink text-cream">
                    <th className="px-6 py-4 text-left text-sm font-semibold">Feature</th>
                    <th className="px-6 py-4 text-center text-sm font-semibold">LedgerHealthCare</th>
                    <th className="px-6 py-4 text-center text-sm font-semibold">Others</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border">
                  {comparisons.map((row, index) => (
                    <tr key={row.feature} className={index % 2 === 0 ? "bg-cream" : "bg-card"}>
                      <td className="px-6 py-4 text-sm text-ink">{row.feature}</td>
                      <td className="px-6 py-4 text-center">
                        {row.us === true ? (
                          <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-teal text-primary-foreground">
                            <Check className="h-4 w-4" />
                          </span>
                        ) : (
                          <span className="text-sm text-muted-foreground">{row.us}</span>
                        )}
                      </td>
                      <td className="px-6 py-4 text-center text-sm text-muted-foreground">
                        {row.others}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>

        {/* Guarantee */}
        <section className="bg-cream py-12 lg:py-10">
          <div className="mx-auto max-w-3xl px-4 text-center lg:px-8">
            <div className="inline-flex h-16 w-16 items-center justify-center rounded-2xl bg-teal/10 text-teal">
              <Shield className="h-8 w-8" />
            </div>
            <h2 className="mt-6 font-serif text-3xl font-semibold text-ink md:text-4xl">
              Our commitment to you
            </h2>
            <p className="mt-6 text-lg leading-relaxed text-muted-foreground">
              We believe in earning your trust through results, not contracts. That is why we offer 
              flexible engagement terms and transparent reporting from day one. If we do not deliver 
              measurable improvement to your revenue cycle within the first 90 days, we will work 
              with you to make it right.
            </p>
          </div>
        </section>

        <CTABannerSection />
      </main>
      <Footer />
    </>
  )
}
