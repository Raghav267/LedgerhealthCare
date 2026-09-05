import type { Metadata } from "next"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { PageHeader } from "@/components/page-header"
import { CTABannerSection } from "@/components/sections/cta-banner-section"
import { Monitor, Calendar, FileText, Users, Cloud, Lock } from "lucide-react"

export const metadata: Metadata = {
  title: "Software Services (PMS & EMR)",
  description: "Practice Management System and Electronic Medical Records solutions that integrate seamlessly with your workflow.",
}

const features = [
  {
    icon: Calendar,
    title: "Intelligent Scheduling",
    description: "Advanced appointment scheduling with automated reminders, waitlist management, and resource optimization.",
  },
  {
    icon: FileText,
    title: "Electronic Health Records",
    description: "Comprehensive EHR functionality with customizable templates, clinical decision support, and seamless documentation.",
  },
  {
    icon: Monitor,
    title: "Practice Management",
    description: "Complete practice management including patient registration, insurance verification, and billing integration.",
  },
  {
    icon: Users,
    title: "Patient Portal",
    description: "Secure patient engagement with online scheduling, bill pay, messaging, and health record access.",
  },
  {
    icon: Cloud,
    title: "Cloud-Based Platform",
    description: "Access your system anywhere with secure, HIPAA-compliant cloud infrastructure and automatic updates.",
  },
  {
    icon: Lock,
    title: "Security & Compliance",
    description: "Enterprise-grade security with role-based access, audit trails, and full HIPAA compliance.",
  },
]

const integrations = [
  "Epic", "Cerner", "Allscripts", "athenahealth", "eClinicalWorks",
  "Meditech", "NextGen", "Practice Fusion", "DrChrono", "Kareo"
]

export default function SoftwareServicesPage() {
  return (
    <>
      <Header />
      <main>
        <PageHeader
          badge="Solutions"
          title="Software Services"
          description="Modern Practice Management System and Electronic Medical Records solutions designed to streamline your operations and enhance patient care."
        />

        {/* Features */}
        <section className="bg-cream py-12 lg:py-10">
          <div className="mx-auto max-w-7xl px-4 lg:px-8">
            <div className="text-center">
              <h2 className="font-serif text-3xl font-semibold text-ink md:text-4xl">
                Powerful features, intuitive design
              </h2>
              <p className="mx-auto mt-4 max-w-2xl text-lg text-muted-foreground">
                Everything you need to run your practice efficiently, all in one integrated platform.
              </p>
            </div>

            <div className="mt-10 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
              {features.map((feature) => (
                <div
                  key={feature.title}
                  className="rounded-2xl border border-border bg-card p-6 transition-all hover:border-teal/30 hover:shadow-lg"
                >
                  <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-teal/10 text-teal">
                    <feature.icon className="h-6 w-6" />
                  </div>
                  <h3 className="text-lg font-semibold text-ink">{feature.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                    {feature.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* PMS vs EMR */}
        <section className="bg-card py-12 lg:py-10">
          <div className="mx-auto max-w-7xl px-4 lg:px-8">
            <div className="grid gap-8 lg:grid-cols-2">
              <div className="rounded-2xl border border-border bg-cream p-8 lg:p-10">
                <h3 className="font-serif text-2xl font-semibold text-ink">
                  Practice Management System
                </h3>
                <p className="mt-4 text-muted-foreground">
                  Streamline the business side of your practice with powerful administrative tools.
                </p>
                <ul className="mt-6 space-y-3">
                  {[
                    "Patient registration and demographics",
                    "Insurance eligibility verification",
                    "Appointment scheduling and reminders",
                    "Billing and claims management",
                    "Payment processing and posting",
                    "Financial reporting and analytics",
                  ].map((item) => (
                    <li key={item} className="flex items-start gap-3 text-sm">
                      <div className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-teal" />
                      <span className="text-muted-foreground">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="rounded-2xl border border-border bg-cream p-8 lg:p-10">
                <h3 className="font-serif text-2xl font-semibold text-ink">
                  Electronic Medical Records
                </h3>
                <p className="mt-4 text-muted-foreground">
                  Comprehensive clinical documentation that improves care quality and efficiency.
                </p>
                <ul className="mt-6 space-y-3">
                  {[
                    "Customizable documentation templates",
                    "E-prescribing and medication management",
                    "Lab and imaging order management",
                    "Clinical decision support tools",
                    "Patient health history tracking",
                    "Interoperability and health information exchange",
                  ].map((item) => (
                    <li key={item} className="flex items-start gap-3 text-sm">
                      <div className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-teal" />
                      <span className="text-muted-foreground">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* Integrations */}
        <section className="bg-ink py-12 lg:py-10">
          <div className="mx-auto max-w-7xl px-4 lg:px-8">
            <div className="text-center">
              <h2 className="font-serif text-3xl font-semibold text-cream md:text-4xl">
                Seamless integrations
              </h2>
              <p className="mx-auto mt-4 max-w-2xl text-lg text-cream/70">
                Already have existing systems? We integrate with leading healthcare software platforms.
              </p>
            </div>

            <div className="mt-8 flex flex-wrap justify-center gap-4">
              {integrations.map((integration) => (
                <span
                  key={integration}
                  className="rounded-full border border-cream/20 bg-cream/5 px-6 py-3 text-sm font-medium text-cream"
                >
                  {integration}
                </span>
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
