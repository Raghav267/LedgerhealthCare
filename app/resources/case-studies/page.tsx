import type { Metadata } from "next"
import Link from "next/link"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { PageHeader } from "@/components/page-header"
import { ArrowRight, TrendingUp, Users, Building } from "lucide-react"

export const metadata: Metadata = {
  title: "Case Studies",
  description: "Real results from healthcare organizations that partnered with LedgerHealthCare for revenue cycle management.",
}

const caseStudies = [
  {
    title: "Multi-Specialty Practice Reduces Denials by 42%",
    client: "Regional Multi-Specialty Group",
    industry: "Multi-Specialty Practice",
    results: [
      { metric: "42%", label: "Denial Rate Reduction" },
      { metric: "23%", label: "Increase in Collections" },
      { metric: "15 Days", label: "Reduction in A/R" },
    ],
    excerpt: "A 45-physician multi-specialty group was struggling with high denial rates and aging accounts receivable. Through process optimization and technology implementation, we transformed their revenue cycle.",
    slug: "multi-specialty-practice-denials-reduction",
  },
  {
    title: "DMEPOS Supplier Achieves 98% Clean Claim Rate",
    client: "National DME Supplier",
    industry: "DMEPOS",
    results: [
      { metric: "98%", label: "Clean Claim Rate" },
      { metric: "$1.2M", label: "Recovered Revenue" },
      { metric: "35%", label: "Efficiency Improvement" },
    ],
    excerpt: "A national DMEPOS supplier was facing challenges with prior authorizations and complex billing requirements. Our specialized team implemented solutions that dramatically improved their billing performance.",
    slug: "dmepos-supplier-clean-claim-rate",
  },
  {
    title: "Cardiology Practice Accelerates Cash Flow",
    client: "Metropolitan Cardiology Associates",
    industry: "Cardiology",
    results: [
      { metric: "18 Days", label: "Average Days in A/R" },
      { metric: "31%", label: "Revenue Increase" },
      { metric: "99.5%", label: "Coding Accuracy" },
    ],
    excerpt: "A busy cardiology practice needed to improve their revenue cycle while maintaining focus on patient care. Our comprehensive approach delivered exceptional results in record time.",
    slug: "cardiology-practice-cash-flow",
  },
  {
    title: "Orthopedic Group Streamlines Workflow",
    client: "Premier Orthopedic Specialists",
    industry: "Orthopedics",
    results: [
      { metric: "50%", label: "Processing Time Reduction" },
      { metric: "28%", label: "Cost Savings" },
      { metric: "40%", label: "Staff Productivity Increase" },
    ],
    excerpt: "An orthopedic group with multiple locations was struggling with inconsistent processes and inefficient workflows. Our workflow management solutions transformed their operations.",
    slug: "orthopedic-group-workflow",
  },
]

export default function CaseStudiesPage() {
  return (
    <>
      <Header />
      <main>
        <PageHeader
          badge="Resources"
          title="Case Studies"
          description="Explore how healthcare organizations have partnered with LedgerHealthCare to achieve measurable improvements in their revenue cycle performance."
        />

        <section className="bg-cream py-12 lg:py-10">
          <div className="mx-auto max-w-7xl px-4 lg:px-8">
            <div className="grid gap-8 lg:grid-cols-2">
              {caseStudies.map((study) => (
                <article
                  key={study.slug}
                  className="group flex flex-col rounded-2xl border border-border bg-card transition-all hover:border-teal/30 hover:shadow-xl"
                >
                  {/* Header */}
                  <div className="rounded-t-2xl bg-ink p-6">
                    <div className="flex items-center gap-2 text-xs text-cream/60">
                      <Building className="h-3 w-3" />
                      {study.industry}
                    </div>
                    <h2 className="mt-2 text-xl font-semibold text-cream">
                      {study.title}
                    </h2>
                    <p className="mt-1 text-sm text-cream/70">{study.client}</p>
                  </div>

                  {/* Results */}
                  <div className="grid grid-cols-3 divide-x divide-border border-b border-border">
                    {study.results.map((result) => (
                      <div key={result.label} className="p-4 text-center">
                        <p className="text-2xl font-semibold text-teal">{result.metric}</p>
                        <p className="mt-1 text-xs text-muted-foreground">{result.label}</p>
                      </div>
                    ))}
                  </div>

                  {/* Content */}
                  <div className="flex flex-1 flex-col p-6">
                    <p className="flex-1 text-sm text-muted-foreground">
                      {study.excerpt}
                    </p>
                    <Link
                      href={`/resources/case-studies/${study.slug}`}
                      className="mt-4 inline-flex items-center text-sm font-medium text-teal hover:text-teal-dark"
                    >
                      Read Full Case Study
                      <ArrowRight className="ml-1 h-4 w-4 transition-transform group-hover:translate-x-1" />
                    </Link>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Stats */}
        <section className="bg-gradient-to-r from-teal to-teal-dark py-10 lg:py-12">
          <div className="mx-auto max-w-7xl px-4 lg:px-8">
            <div className="text-center">
              <h2 className="font-serif text-3xl font-semibold text-primary-foreground md:text-4xl">
                Results across all clients
              </h2>
            </div>
            <div className="mt-8 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
              {[
                { icon: TrendingUp, stat: "35%", label: "Average Denial Reduction" },
                { icon: Users, stat: "99.5%", label: "Client Retention Rate" },
                { icon: Building, stat: "200+", label: "Healthcare Organizations Served" },
                { icon: TrendingUp, stat: "$50M+", label: "Revenue Recovered Annually" },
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
      </main>
      <Footer />
    </>
  )
}
