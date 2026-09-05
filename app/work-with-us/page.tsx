import type { Metadata } from "next"
import Link from "next/link"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { PageHeader } from "@/components/page-header"
import { Button } from "@/components/ui/button"
import { Heart, TrendingUp, Users, GraduationCap, Clock, MapPin, ArrowRight } from "lucide-react"

export const metadata: Metadata = {
  title: "Work With Us",
  description: "Join the LedgerHealthCare team. Explore career opportunities in healthcare revenue cycle management.",
}

const benefits = [
  {
    icon: Heart,
    title: "Health & Wellness",
    description: "Comprehensive medical, dental, and vision coverage for you and your family.",
  },
  {
    icon: TrendingUp,
    title: "Growth Opportunities",
    description: "Clear career paths with mentorship and professional development programs.",
  },
  {
    icon: GraduationCap,
    title: "Learning & Development",
    description: "Tuition reimbursement, certifications, and continuous learning opportunities.",
  },
  {
    icon: Clock,
    title: "Work-Life Balance",
    description: "Flexible schedules, remote work options, and generous PTO policies.",
  },
]

const openings = [
  {
    title: "Senior Medical Billing Specialist",
    department: "Revenue Cycle Operations",
    location: "Remote",
    type: "Full-time",
    description: "Join our billing team to manage complex physician billing cases and mentor junior staff.",
  },
  {
    title: "DMEPOS Billing Analyst",
    department: "DMEPOS Services",
    location: "Remote",
    type: "Full-time",
    description: "Specialize in durable medical equipment billing with opportunities for growth.",
  },
  {
    title: "Healthcare Data Analyst",
    department: "Business Analytics",
    location: "Hybrid",
    type: "Full-time",
    description: "Transform healthcare data into actionable insights for our clients.",
  },
  {
    title: "Compliance Specialist",
    department: "Quality & Compliance",
    location: "Remote",
    type: "Full-time",
    description: "Ensure HIPAA compliance and maintain our zero-violation track record.",
  },
  {
    title: "Client Success Manager",
    department: "Client Services",
    location: "Remote",
    type: "Full-time",
    description: "Build relationships and ensure exceptional outcomes for our healthcare clients.",
  },
  {
    title: "Software Engineer - Healthcare Platform",
    department: "Technology",
    location: "Remote",
    type: "Full-time",
    description: "Build the next generation of healthcare revenue cycle technology.",
  },
]

const values = [
  "We put clients first in every decision",
  "We embrace continuous improvement",
  "We protect patient data like our own",
  "We celebrate diverse perspectives",
  "We measure success by results delivered",
]

export default function WorkWithUsPage() {
  return (
    <>
      <Header />
      <main>
        <PageHeader
          badge="Careers"
          title="Work With Us"
          description="Join a team of healthcare professionals passionate about transforming revenue cycle management. We are always looking for talented people who share our commitment to excellence."
        />

        {/* Why Join */}
        <section className="bg-cream py-12 lg:py-10">
          <div className="mx-auto max-w-7xl px-4 lg:px-8">
            <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
              <div>
                <h2 className="font-serif text-3xl font-semibold text-ink md:text-4xl">
                  Why join LedgerHealthCare?
                </h2>
                <p className="mt-4 text-lg text-muted-foreground">
                  We are building something special — a company where talented people 
                  can do their best work while making a real difference in healthcare.
                </p>

                <div className="mt-8 space-y-4">
                  {values.map((value) => (
                    <div key={value} className="flex items-center gap-3">
                      <div className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-teal text-primary-foreground">
                        <svg className="h-3 w-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                        </svg>
                      </div>
                      <span className="text-ink">{value}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="grid gap-6 sm:grid-cols-2">
                {benefits.map((benefit) => (
                  <div key={benefit.title} className="rounded-2xl border border-border bg-card p-6">
                    <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-xl bg-teal/10 text-teal">
                      <benefit.icon className="h-5 w-5" />
                    </div>
                    <h3 className="font-semibold text-ink">{benefit.title}</h3>
                    <p className="mt-2 text-sm text-muted-foreground">{benefit.description}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Open Positions */}
        <section className="bg-card py-12 lg:py-10">
          <div className="mx-auto max-w-7xl px-4 lg:px-8">
            <div className="text-center">
              <h2 className="font-serif text-3xl font-semibold text-ink md:text-4xl">
                Open positions
              </h2>
              <p className="mx-auto mt-4 max-w-2xl text-lg text-muted-foreground">
                Explore current opportunities to join our growing team.
              </p>
            </div>

            <div className="mt-8 space-y-4">
              {openings.map((job) => (
                <div
                  key={job.title}
                  className="group rounded-2xl border border-border bg-cream p-6 transition-all hover:border-teal/30 hover:shadow-lg"
                >
                  <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
                    <div className="flex-1">
                      <h3 className="text-lg font-semibold text-ink group-hover:text-teal transition-colors">
                        {job.title}
                      </h3>
                      <p className="mt-1 text-sm text-muted-foreground">{job.description}</p>
                      <div className="mt-3 flex flex-wrap gap-3">
                        <span className="inline-flex items-center gap-1 text-xs text-muted-foreground">
                          <Users className="h-3 w-3" />
                          {job.department}
                        </span>
                        <span className="inline-flex items-center gap-1 text-xs text-muted-foreground">
                          <MapPin className="h-3 w-3" />
                          {job.location}
                        </span>
                        <span className="inline-flex items-center gap-1 text-xs text-muted-foreground">
                          <Clock className="h-3 w-3" />
                          {job.type}
                        </span>
                      </div>
                    </div>
                    <Button className="rounded-xl bg-teal text-primary-foreground hover:bg-teal-dark">
                      Apply Now
                      <ArrowRight className="ml-2 h-4 w-4" />
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="bg-ink py-12 lg:py-10">
          <div className="mx-auto max-w-3xl px-4 text-center lg:px-8">
            <h2 className="font-serif text-3xl font-semibold text-cream md:text-4xl">
              Do not see the right fit?
            </h2>
            <p className="mt-4 text-lg text-cream/70">
              We are always interested in hearing from talented individuals. Send us your 
              resume and tell us how you could contribute to our mission.
            </p>
            <Button asChild size="lg" className="mt-8 rounded-xl bg-teal px-8 text-primary-foreground hover:bg-teal-dark">
              <Link href="/contact">
                Get in Touch
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}
