import type { Metadata } from "next"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { PageHeader } from "@/components/page-header"
import { CTABannerSection } from "@/components/sections/cta-banner-section"
import { Target, Users, Award, TrendingUp } from "lucide-react"

export const metadata: Metadata = {
  title: "Our Story",
  description: "Learn about LedgerHealthCare's journey, mission, and commitment to transforming healthcare revenue cycle management.",
}

const milestones = [
  {
    year: "2009",
    title: "Foundation",
    description: "LedgerHealthCare was founded with a vision to revolutionize healthcare revenue cycle management through technology and expertise.",
  },
  {
    year: "2014",
    title: "National Expansion",
    description: "Expanded operations nationwide, serving healthcare providers across all 50 states with comprehensive RCM solutions.",
  },
  {
    year: "2018",
    title: "Technology Innovation",
    description: "Launched our proprietary analytics platform, bringing real-time business intelligence to healthcare billing.",
  },
  {
    year: "2022",
    title: "Industry Recognition",
    description: "Recognized as a leading healthcare RCM provider with Six Sigma quality certifications and 99.5% client retention.",
  },
]

const values = [
  {
    icon: Target,
    title: "Mission-Driven",
    description: "We exist to help healthcare providers focus on patient care by eliminating the complexities of revenue cycle management.",
  },
  {
    icon: Users,
    title: "Client-Centered",
    description: "Every solution we develop starts with understanding your unique challenges and operational requirements.",
  },
  {
    icon: Award,
    title: "Excellence First",
    description: "We hold ourselves to the highest standards, continuously improving our processes and outcomes.",
  },
  {
    icon: TrendingUp,
    title: "Results Obsessed",
    description: "Our success is measured by your financial performance. When you thrive, we thrive.",
  },
]

export default function OurStoryPage() {
  return (
    <>
      <Header />
      <main>
        <PageHeader
          badge="About Us"
          title="Our Story"
          description="From a small team with a big vision to a trusted partner serving healthcare providers nationwide, our journey has been defined by innovation, expertise, and an unwavering commitment to client success."
        />

        {/* Story Content */}
        <section className="bg-cream py-12 lg:py-10">
          <div className="mx-auto max-w-7xl px-4 lg:px-8">
            <div className="grid gap-16 lg:grid-cols-2 lg:gap-24">
              <div>
                <h2 className="font-serif text-3xl font-semibold text-ink md:text-4xl">
                  Building the future of healthcare finance with a focus on people, process, and technology added by Harsh Raghav.
                </h2>
                <div className="mt-6 space-y-4 text-muted-foreground leading-relaxed">
                  <p>
                    LedgerHealthCare began with a simple observation: healthcare providers were spending 
                    too much time and resources on billing and collections, time that could be better 
                    spent caring for patients. We set out to change that.
                  </p>
                  <p>
                    Our founders, with decades of combined experience in healthcare administration 
                    and technology, envisioned a company that would combine deep domain expertise 
                    with cutting-edge technology to deliver exceptional revenue cycle outcomes.
                  </p>
                  <p>
                    Today, we serve healthcare organizations of all sizes, from single-physician 
                    practices to large multi-specialty groups. Our team of 55+ healthcare professionals 
                    brings specialized knowledge in physician billing, DMEPOS, compliance, and 
                    business analytics.
                  </p>
                  <p>
                    What sets us apart is our approach: we do not just process claims, we partner 
                    with our clients to understand their unique challenges and develop tailored 
                    solutions that drive real, measurable results.
                  </p>
                </div>
              </div>

              {/* Timeline */}
              <div className="relative">
                <div className="absolute left-4 top-0 h-full w-px bg-border lg:left-8" />
                <div className="space-y-12">
                  {milestones.map((milestone) => (
                    <div key={milestone.year} className="relative pl-12 lg:pl-20">
                      <div className="absolute left-0 flex h-8 w-8 items-center justify-center rounded-full bg-teal text-sm font-semibold text-primary-foreground lg:left-4 lg:h-10 lg:w-10">
                        {milestone.year.slice(2)}
                      </div>
                      <div className="rounded-2xl border border-border bg-card p-6">
                        <p className="text-sm font-medium text-teal">{milestone.year}</p>
                        <h3 className="mt-1 text-lg font-semibold text-ink">{milestone.title}</h3>
                        <p className="mt-2 text-sm text-muted-foreground">{milestone.description}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Values */}
        <section className="bg-card py-12 lg:py-10">
          <div className="mx-auto max-w-7xl px-4 lg:px-8">
            <div className="text-center">
              <h2 className="font-serif text-3xl font-semibold text-ink md:text-4xl">
                Our core values
              </h2>
              <p className="mx-auto mt-4 max-w-2xl text-lg text-muted-foreground">
                The principles that guide everything we do.
              </p>
            </div>

            <div className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
              {values.map((value) => (
                <div key={value.title} className="text-center">
                  <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-teal/10 text-teal">
                    <value.icon className="h-7 w-7" />
                  </div>
                  <h3 className="text-lg font-semibold text-ink">{value.title}</h3>
                  <p className="mt-2 text-sm text-muted-foreground">{value.description}</p>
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
