import type { Metadata } from "next"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { PageHeader } from "@/components/page-header"
import { CTABannerSection } from "@/components/sections/cta-banner-section"
import { FileText, Clock, TrendingUp, ShieldCheck, Users, BarChart3 } from "lucide-react"

export const metadata: Metadata = {
  title: "Physician Billing Services",
  description: "Comprehensive physician billing services that maximize collections, reduce denials, and accelerate your revenue cycle.",
}

const services = [
  {
    icon: FileText,
    title: "Claims Submission & Management",
    description: "Accurate, timely claims submission with real-time tracking and proactive follow-up to ensure maximum reimbursement.",
  },
  {
    icon: Clock,
    title: "Denial Management",
    description: "Expert analysis and rapid resolution of denied claims, with root cause identification to prevent future denials.",
  },
  {
    icon: TrendingUp,
    title: "Revenue Optimization",
    description: "Identify undercoding opportunities and ensure proper reimbursement for all services rendered.",
  },
  {
    icon: ShieldCheck,
    title: "Compliance Assurance",
    description: "Stay compliant with ever-changing payer requirements and federal regulations with our proactive monitoring.",
  },
  {
    icon: Users,
    title: "Patient Collections",
    description: "Professional, compassionate patient billing that improves collection rates while maintaining patient relationships.",
  },
  {
    icon: BarChart3,
    title: "Performance Analytics",
    description: "Comprehensive reporting and analytics that provide actionable insights into your billing performance.",
  },
]

const specialties = [
  "Family Medicine",
  "Internal Medicine",
  "Cardiology",
  "Orthopedics",
  "Dermatology",
  "Gastroenterology",
  "Neurology",
  "Pulmonology",
  "Urology",
  "Pain Management",
  "Physical Therapy",
  "Behavioral Health",
]

export default function PhysicianBillingPage() {
  return (
    <>
      <Header />
      <main>
        <PageHeader
          badge="Solutions"
          title="Physician Billing Services"
          description="End-to-end revenue cycle management designed specifically for physician practices. We handle the complexity of billing so you can focus on delivering exceptional patient care."
        />

        {/* Services Overview */}
        <section className="bg-cream py-12 lg:py-10">
          <div className="mx-auto max-w-7xl px-4 lg:px-8">
            <div className="text-center">
              <h2 className="font-serif text-3xl font-semibold text-ink md:text-4xl">
                Comprehensive billing solutions
              </h2>
              <p className="mx-auto mt-4 max-w-2xl text-lg text-muted-foreground">
                From initial claim submission to final payment posting, we manage 
                every aspect of your revenue cycle.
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

        {/* Process */}
        <section className="bg-card py-12 lg:py-10">
          <div className="mx-auto max-w-7xl px-4 lg:px-8">
            <div className="grid gap-16 lg:grid-cols-2 lg:gap-24">
              <div>
                <h2 className="font-serif text-3xl font-semibold text-ink md:text-4xl">
                  Our proven process
                </h2>
                <p className="mt-4 text-lg text-muted-foreground">
                  A systematic approach that delivers consistent results across all 
                  practice types and specialties.
                </p>
                
                <div className="mt-8 space-y-6">
                  {[
                    { step: "01", title: "Patient Registration", desc: "Accurate demographic and insurance verification from the first point of contact." },
                    { step: "02", title: "Charge Capture", desc: "Complete and accurate capture of all billable services with proper documentation." },
                    { step: "03", title: "Claims Submission", desc: "Clean claims submission within 24-48 hours with real-time eligibility verification." },
                    { step: "04", title: "Payment Posting", desc: "Accurate, timely posting of all payments with automated reconciliation." },
                    { step: "05", title: "Follow-Up & Appeals", desc: "Aggressive follow-up on unpaid claims and expert handling of denials and appeals." },
                  ].map((item) => (
                    <div key={item.step} className="flex gap-4">
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-teal text-sm font-bold text-primary-foreground">
                        {item.step}
                      </div>
                      <div>
                        <h3 className="font-semibold text-ink">{item.title}</h3>
                        <p className="mt-1 text-sm text-muted-foreground">{item.desc}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="rounded-2xl border border-border bg-cream p-8 lg:p-10">
                <h3 className="font-serif text-2xl font-semibold text-ink">
                  Specialties we serve
                </h3>
                <p className="mt-2 text-muted-foreground">
                  Our team has deep expertise across a wide range of medical specialties.
                </p>
                <div className="mt-6 flex flex-wrap gap-2">
                  {specialties.map((specialty) => (
                    <span
                      key={specialty}
                      className="rounded-full bg-card px-4 py-2 text-sm font-medium text-ink border border-border"
                    >
                      {specialty}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Results */}
        <section className="bg-gradient-to-r from-teal to-teal-dark py-10 lg:py-12">
          <div className="mx-auto max-w-7xl px-4 lg:px-8">
            <div className="text-center">
              <h2 className="font-serif text-3xl font-semibold text-primary-foreground md:text-4xl">
                Results you can measure
              </h2>
            </div>
            <div className="mt-8 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
              {[
                { stat: "98%", label: "Clean Claim Rate" },
                { stat: "18 Days", label: "Average Days in A/R" },
                { stat: "35%", label: "Denial Rate Reduction" },
                { stat: "99.5%", label: "Client Retention" },
              ].map((item) => (
                <div key={item.label} className="text-center">
                  <p className="font-serif text-4xl font-semibold text-primary-foreground lg:text-5xl">
                    {item.stat}
                  </p>
                  <p className="mt-2 text-sm text-primary-foreground/80">{item.label}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <CTABannerSection />
      </main>
      <Footer />
    </>
  )
}
