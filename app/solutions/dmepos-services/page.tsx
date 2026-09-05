import type { Metadata } from "next"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { PageHeader } from "@/components/page-header"
import { CTABannerSection } from "@/components/sections/cta-banner-section"
import { Activity, FileCheck, Calculator, RefreshCw, Shield, Headphones } from "lucide-react"

export const metadata: Metadata = {
  title: "DMEPOS Services",
  description: "Specialized billing solutions for Durable Medical Equipment, Prosthetics, Orthotics, and Supplies providers.",
}

const services = [
  {
    icon: FileCheck,
    title: "Prior Authorization Management",
    description: "Navigate complex prior authorization requirements with expert handling that minimizes delays and denials.",
  },
  {
    icon: Calculator,
    title: "Accurate Coding & Billing",
    description: "HCPCS coding expertise ensures proper reimbursement for all DME, prosthetics, orthotics, and supplies.",
  },
  {
    icon: RefreshCw,
    title: "Rental & Purchase Tracking",
    description: "Comprehensive tracking of rental-to-purchase conversions, capped rentals, and equipment maintenance billing.",
  },
  {
    icon: Shield,
    title: "Medicare & Medicaid Compliance",
    description: "Stay compliant with CMS requirements, competitive bidding programs, and state Medicaid regulations.",
  },
  {
    icon: Activity,
    title: "DME-Specific Workflows",
    description: "Specialized processes designed for the unique requirements of DMEPOS providers.",
  },
  {
    icon: Headphones,
    title: "Payer Relations",
    description: "Established relationships with major DMEPOS payers for faster resolution of billing issues.",
  },
]

const categories = [
  {
    title: "Durable Medical Equipment",
    items: ["Hospital Beds", "Wheelchairs", "CPAP/BiPAP", "Oxygen Equipment", "Mobility Aids", "Patient Lifts"],
  },
  {
    title: "Prosthetics",
    items: ["Lower Limb Prosthetics", "Upper Limb Prosthetics", "Breast Prostheses", "Eye Prostheses"],
  },
  {
    title: "Orthotics",
    items: ["Spinal Orthoses", "Lower Extremity Orthoses", "Upper Extremity Orthoses", "Custom Orthotics"],
  },
  {
    title: "Supplies",
    items: ["Diabetic Supplies", "Wound Care", "Ostomy Supplies", "Urological Supplies", "Enteral Nutrition"],
  },
]

export default function DMEPOSServicesPage() {
  return (
    <>
      <Header />
      <main>
        <PageHeader
          badge="Solutions"
          title="DMEPOS Services"
          description="Specialized revenue cycle management for Durable Medical Equipment, Prosthetics, Orthotics, and Supplies providers. We understand the unique challenges of DMEPOS billing and deliver solutions that work."
        />

        {/* Services */}
        <section className="bg-cream py-12 lg:py-10">
          <div className="mx-auto max-w-7xl px-4 lg:px-8">
            <div className="text-center">
              <h2 className="font-serif text-3xl font-semibold text-ink md:text-4xl">
                DMEPOS billing expertise
              </h2>
              <p className="mx-auto mt-4 max-w-2xl text-lg text-muted-foreground">
                Navigating the complex world of DMEPOS billing requires specialized knowledge 
                and dedicated processes.
              </p>
            </div>

            <div className="mt-10 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
              {services.map((service) => (
                <div
                  key={service.title}
                  className="rounded-2xl border border-border bg-card p-6 transition-all hover:border-teal/30 hover:shadow-lg"
                >
                  <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-teal/10 text-teal">
                    <service.icon className="h-6 w-6" />
                  </div>
                  <h3 className="text-lg font-semibold text-ink">{service.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                    {service.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Categories */}
        <section className="bg-card py-12 lg:py-10">
          <div className="mx-auto max-w-7xl px-4 lg:px-8">
            <div className="text-center">
              <h2 className="font-serif text-3xl font-semibold text-ink md:text-4xl">
                Categories we specialize in
              </h2>
              <p className="mx-auto mt-4 max-w-2xl text-lg text-muted-foreground">
                Comprehensive expertise across all DMEPOS product categories.
              </p>
            </div>

            <div className="mt-10 grid gap-8 md:grid-cols-2 lg:grid-cols-4">
              {categories.map((category) => (
                <div
                  key={category.title}
                  className="rounded-2xl border border-border bg-cream p-6"
                >
                  <h3 className="text-lg font-semibold text-ink">{category.title}</h3>
                  <ul className="mt-4 space-y-2">
                    {category.items.map((item) => (
                      <li key={item} className="flex items-center gap-2 text-sm text-muted-foreground">
                        <div className="h-1.5 w-1.5 rounded-full bg-teal" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Challenges */}
        <section className="bg-ink py-12 lg:py-10">
          <div className="mx-auto max-w-7xl px-4 lg:px-8">
            <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
              <div>
                <h2 className="font-serif text-3xl font-semibold text-cream md:text-4xl">
                  We solve DMEPOS billing challenges
                </h2>
                <p className="mt-4 text-lg text-cream/70">
                  DMEPOS billing comes with unique complexities that require specialized 
                  expertise. Our team handles the challenges so you can focus on patient care.
                </p>
              </div>

              <div className="space-y-4">
                {[
                  "Complex prior authorization requirements",
                  "Competitive bidding program compliance",
                  "Same or similar equipment denials",
                  "Medical necessity documentation",
                  "Rental-to-purchase transitions",
                  "Medicare audit preparation and response",
                ].map((challenge) => (
                  <div
                    key={challenge}
                    className="flex items-center gap-3 rounded-xl border border-cream/10 bg-cream/5 p-4"
                  >
                    <div className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-teal text-primary-foreground">
                      <svg className="h-3 w-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                      </svg>
                    </div>
                    <span className="text-cream">{challenge}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <CTABannerSection />
      </main>
      <Footer />
    </>
  )
}
