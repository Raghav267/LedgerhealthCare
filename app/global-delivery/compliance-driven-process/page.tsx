import type { Metadata } from "next"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { PageHeader } from "@/components/page-header"
import { CTABannerSection } from "@/components/sections/cta-banner-section"
import { Shield, Lock, Eye, FileCheck, Users, AlertTriangle } from "lucide-react"

export const metadata: Metadata = {
  title: "Compliance-Driven Process",
  description: "HIPAA compliance is at the core of everything we do. Learn about our commitment to protecting patient data and maintaining regulatory compliance.",
}

const principles = [
  {
    icon: Shield,
    title: "Security First",
    description: "Every system, process, and team member is designed around the principle of protecting sensitive healthcare data.",
  },
  {
    icon: Lock,
    title: "Access Control",
    description: "Role-based permissions ensure that team members only access the data they need to perform their specific duties.",
  },
  {
    icon: Eye,
    title: "Complete Transparency",
    description: "Full audit trails and logging provide complete visibility into who accessed what data and when.",
  },
  {
    icon: FileCheck,
    title: "Regular Audits",
    description: "Third-party security assessments and internal audits ensure our compliance measures remain effective.",
  },
  {
    icon: Users,
    title: "Employee Training",
    description: "Comprehensive HIPAA training for all team members, with regular refreshers and updates on new requirements.",
  },
  {
    icon: AlertTriangle,
    title: "Incident Response",
    description: "Documented procedures for identifying, reporting, and resolving any potential security incidents.",
  },
]

const safeguards = [
  {
    category: "Administrative Safeguards",
    items: [
      "Designated Privacy and Security Officers",
      "Documented policies and procedures",
      "Workforce security clearances",
      "Regular risk assessments",
      "Sanction policies for violations",
      "Contingency planning and disaster recovery",
    ],
  },
  {
    category: "Physical Safeguards",
    items: [
      "Secure facility access controls",
      "Workstation security protocols",
      "Device and media controls",
      "Visitor management procedures",
      "Environmental controls",
      "Hardware disposal protocols",
    ],
  },
  {
    category: "Technical Safeguards",
    items: [
      "Unique user identification",
      "Automatic logoff mechanisms",
      "Encryption in transit and at rest",
      "Integrity controls",
      "Transmission security",
      "Audit controls and monitoring",
    ],
  },
]

export default function ComplianceDrivenProcessPage() {
  return (
    <>
      <Header />
      <main>
        <PageHeader
          badge="Global Delivery Model"
          title="Compliance-Driven Process"
          description="HIPAA compliance is not just a requirement — it is a core value embedded in every aspect of our operations. We are committed to zero HIPAA violations and protecting the trust our clients place in us."
        />

        {/* Principles */}
        <section className="bg-cream py-12 lg:py-10">
          <div className="mx-auto max-w-7xl px-4 lg:px-8">
            <div className="text-center">
              <h2 className="font-serif text-3xl font-semibold text-ink md:text-4xl">
                Our compliance principles
              </h2>
              <p className="mx-auto mt-4 max-w-2xl text-lg text-muted-foreground">
                Six foundational principles that guide our approach to protecting healthcare data.
              </p>
            </div>

            <div className="mt-10 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
              {principles.map((principle) => (
                <div
                  key={principle.title}
                  className="rounded-2xl border border-border bg-card p-6 transition-all hover:border-teal/30 hover:shadow-lg"
                >
                  <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-teal/10 text-teal">
                    <principle.icon className="h-6 w-6" />
                  </div>
                  <h3 className="text-lg font-semibold text-ink">{principle.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                    {principle.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Safeguards */}
        <section className="bg-card py-12 lg:py-10">
          <div className="mx-auto max-w-7xl px-4 lg:px-8">
            <div className="text-center">
              <h2 className="font-serif text-3xl font-semibold text-ink md:text-4xl">
                HIPAA safeguards
              </h2>
              <p className="mx-auto mt-4 max-w-2xl text-lg text-muted-foreground">
                Comprehensive safeguards across administrative, physical, and technical domains.
              </p>
            </div>

            <div className="mt-10 grid gap-8 lg:grid-cols-3">
              {safeguards.map((safeguard) => (
                <div
                  key={safeguard.category}
                  className="rounded-2xl border border-border bg-cream p-6 lg:p-8"
                >
                  <h3 className="text-xl font-semibold text-ink">{safeguard.category}</h3>
                  <ul className="mt-6 space-y-3">
                    {safeguard.items.map((item) => (
                      <li key={item} className="flex items-start gap-3 text-sm">
                        <div className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-teal" />
                        <span className="text-muted-foreground">{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Commitment */}
        <section className="bg-ink py-12 lg:py-10">
          <div className="mx-auto max-w-7xl px-4 lg:px-8">
            <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
              <div>
                <h2 className="font-serif text-3xl font-semibold text-cream md:text-4xl">
                  Our commitment to zero violations
                </h2>
                <p className="mt-4 text-lg text-cream/70">
                  We believe that protecting patient data is everyone&apos;s responsibility. 
                  Every team member understands their role in maintaining compliance and 
                  takes personal ownership of security.
                </p>
                <p className="mt-4 text-lg text-cream/70">
                  Our track record speaks for itself: zero HIPAA violations since our founding. 
                  This is not by accident — it is the result of deliberate, consistent effort 
                  to build compliance into every aspect of our operations.
                </p>
              </div>

              <div className="space-y-6">
                {[
                  { stat: "0", label: "HIPAA violations since founding" },
                  { stat: "100%", label: "Staff HIPAA certification rate" },
                  { stat: "Annual", label: "Third-party security audits" },
                  { stat: "24/7", label: "Security monitoring" },
                ].map((item) => (
                  <div key={item.label} className="flex items-center gap-6 rounded-xl border border-cream/10 bg-cream/5 p-6">
                    <p className="font-serif text-4xl font-semibold text-teal">{item.stat}</p>
                    <p className="text-cream/80">{item.label}</p>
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
