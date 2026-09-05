import type { Metadata } from "next"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { PageHeader } from "@/components/page-header"
import { CTABannerSection } from "@/components/sections/cta-banner-section"
import { Target, TrendingUp, BarChart3, RefreshCw, Users, Award } from "lucide-react"

export const metadata: Metadata = {
  title: "Six Sigma Quality Approach",
  description: "Our Six Sigma methodology drives continuous improvement and delivers measurable results in healthcare revenue cycle management.",
}

const methodology = [
  {
    icon: Target,
    title: "Define",
    description: "Clearly identify the problem, project goals, and customer requirements to establish a focused improvement initiative.",
  },
  {
    icon: BarChart3,
    title: "Measure",
    description: "Collect baseline data and establish key metrics to quantify current performance and identify improvement opportunities.",
  },
  {
    icon: TrendingUp,
    title: "Analyze",
    description: "Use statistical analysis to identify root causes of problems and validate relationships between variables.",
  },
  {
    icon: RefreshCw,
    title: "Improve",
    description: "Develop, test, and implement solutions that address root causes and deliver measurable improvement.",
  },
  {
    icon: Award,
    title: "Control",
    description: "Establish monitoring systems and controls to sustain improvements and prevent regression.",
  },
]

const benefits = [
  {
    title: "Data-Driven Decisions",
    description: "Every improvement initiative is backed by rigorous data analysis, not guesswork or intuition.",
  },
  {
    title: "Measurable Results",
    description: "Clear metrics and KPIs ensure that improvements are quantifiable and sustainable.",
  },
  {
    title: "Reduced Variation",
    description: "Standardized processes minimize errors and ensure consistent, predictable outcomes.",
  },
  {
    title: "Continuous Improvement",
    description: "The DMAIC cycle never stops — we are always looking for the next opportunity to improve.",
  },
]

const certifications = [
  { level: "Yellow Belt", count: "45+" },
  { level: "Green Belt", count: "15+" },
  { level: "Black Belt", count: "5+" },
  { level: "Master Black Belt", count: "2" },
]

export default function SixSigmaQualityPage() {
  return (
    <>
      <Header />
      <main>
        <PageHeader
          badge="Global Delivery Model"
          title="Six Sigma Quality Approach"
          description="We apply rigorous Six Sigma methodologies to drive continuous improvement across all operations. The result: consistently exceptional outcomes that exceed client expectations."
        />

        {/* DMAIC Methodology */}
        <section className="bg-cream py-12 lg:py-10">
          <div className="mx-auto max-w-7xl px-4 lg:px-8">
            <div className="text-center">
              <h2 className="font-serif text-3xl font-semibold text-ink md:text-4xl">
                The DMAIC methodology
              </h2>
              <p className="mx-auto mt-4 max-w-2xl text-lg text-muted-foreground">
                Our systematic approach to identifying and eliminating defects in revenue cycle processes.
              </p>
            </div>

            <div className="mt-10">
              <div className="relative">
                {/* Connection Line */}
                <div className="absolute left-8 top-0 hidden h-full w-px bg-border lg:left-1/2 lg:-translate-x-1/2 lg:block" />
                
                <div className="space-y-8">
                  {methodology.map((step, index) => (
                    <div key={step.title} className="relative">
                      <div className={`flex flex-col gap-4 lg:flex-row lg:items-center lg:gap-12 ${index % 2 === 1 ? "lg:flex-row-reverse" : ""}`}>
                        <div className="flex-1 lg:text-right">
                          {index % 2 === 0 && (
                            <div className="rounded-2xl border border-border bg-card p-6 lg:ml-auto lg:max-w-md">
                              <h3 className="text-xl font-semibold text-ink">{step.title}</h3>
                              <p className="mt-2 text-muted-foreground">{step.description}</p>
                            </div>
                          )}
                        </div>
                        
                        <div className="relative z-10 flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-teal text-primary-foreground lg:mx-0">
                          <step.icon className="h-8 w-8" />
                        </div>
                        
                        <div className="flex-1">
                          {index % 2 === 1 && (
                            <div className="rounded-2xl border border-border bg-card p-6 lg:mr-auto lg:max-w-md">
                              <h3 className="text-xl font-semibold text-ink">{step.title}</h3>
                              <p className="mt-2 text-muted-foreground">{step.description}</p>
                            </div>
                          )}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Benefits */}
        <section className="bg-card py-12 lg:py-10">
          <div className="mx-auto max-w-7xl px-4 lg:px-8">
            <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
              <div>
                <h2 className="font-serif text-3xl font-semibold text-ink md:text-4xl">
                  Why Six Sigma matters for your revenue cycle
                </h2>
                <p className="mt-4 text-lg text-muted-foreground">
                  In healthcare revenue cycle management, small improvements compound into 
                  significant financial impact. Six Sigma provides the framework to achieve 
                  and sustain those improvements.
                </p>
              </div>

              <div className="grid gap-6 sm:grid-cols-2">
                {benefits.map((benefit) => (
                  <div key={benefit.title} className="rounded-xl border border-border bg-cream p-6">
                    <h3 className="font-semibold text-ink">{benefit.title}</h3>
                    <p className="mt-2 text-sm text-muted-foreground">{benefit.description}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Certifications */}
        <section className="bg-ink py-12 lg:py-10">
          <div className="mx-auto max-w-7xl px-4 lg:px-8">
            <div className="text-center">
              <h2 className="font-serif text-3xl font-semibold text-cream md:text-4xl">
                Certified Six Sigma team
              </h2>
              <p className="mx-auto mt-4 max-w-2xl text-lg text-cream/70">
                Our team includes certified Six Sigma professionals at every level, 
                from Yellow Belt to Master Black Belt.
              </p>
            </div>

            <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {certifications.map((cert) => (
                <div key={cert.level} className="rounded-2xl border border-cream/10 bg-cream/5 p-6 text-center">
                  <p className="font-serif text-4xl font-semibold text-teal">{cert.count}</p>
                  <p className="mt-2 text-cream/80">{cert.level} Certified</p>
                </div>
              ))}
            </div>

            <div className="mt-10 rounded-2xl border border-cream/10 bg-cream/5 p-8 lg:p-12">
              <div className="grid gap-8 lg:grid-cols-3">
                {[
                  { stat: "99.7%", label: "Process accuracy rate (approaching Six Sigma quality)" },
                  { stat: "35%", label: "Average denial rate reduction through process improvement" },
                  { stat: "50+", label: "Process improvement projects completed annually" },
                ].map((item) => (
                  <div key={item.label} className="text-center">
                    <p className="font-serif text-4xl font-semibold text-teal lg:text-5xl">{item.stat}</p>
                    <p className="mt-2 text-sm text-cream/70">{item.label}</p>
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
