import type { Metadata } from "next"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { PageHeader } from "@/components/page-header"
import { CTABannerSection } from "@/components/sections/cta-banner-section"
import { BarChart3, PieChart, TrendingUp, LineChart, Target, Lightbulb } from "lucide-react"

export const metadata: Metadata = {
  title: "Business Analytics & Consulting",
  description: "Data-driven insights and strategic consulting to optimize your healthcare revenue cycle performance.",
}

const services = [
  {
    icon: BarChart3,
    title: "Performance Analytics",
    description: "Comprehensive dashboards and reports that transform complex data into actionable insights for better decision-making.",
  },
  {
    icon: PieChart,
    title: "Revenue Analysis",
    description: "Deep dive into your revenue streams, payer mix, and collection patterns to identify optimization opportunities.",
  },
  {
    icon: TrendingUp,
    title: "Trend Forecasting",
    description: "Predictive analytics that help you anticipate challenges and capitalize on opportunities before they arrive.",
  },
  {
    icon: LineChart,
    title: "Benchmarking",
    description: "Compare your performance against industry standards and identify areas for improvement.",
  },
  {
    icon: Target,
    title: "Strategic Planning",
    description: "Expert consulting to develop revenue cycle strategies aligned with your organizational goals.",
  },
  {
    icon: Lightbulb,
    title: "Process Optimization",
    description: "Identify inefficiencies and implement best practices to maximize your revenue cycle performance.",
  },
]

const metrics = [
  "Days in A/R by payer",
  "Clean claim rate trends",
  "Denial rates by category",
  "Collection efficiency ratios",
  "First-pass resolution rate",
  "Net collection percentage",
  "Cost to collect",
  "Payment velocity",
]

export default function BusinessAnalyticsPage() {
  return (
    <>
      <Header />
      <main>
        <PageHeader
          badge="Solutions"
          title="Business Analytics & Consulting"
          description="Turn data into decisions with powerful analytics and expert consulting that drives measurable improvement in your revenue cycle performance."
        />

        {/* Services */}
        <section className="bg-cream py-12 lg:py-10">
          <div className="mx-auto max-w-7xl px-4 lg:px-8">
            <div className="text-center">
              <h2 className="font-serif text-3xl font-semibold text-ink md:text-4xl">
                Analytics and consulting services
              </h2>
              <p className="mx-auto mt-4 max-w-2xl text-lg text-muted-foreground">
                Comprehensive services that combine data science with healthcare expertise.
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

        {/* Dashboard Preview */}
        <section className="bg-card py-12 lg:py-10">
          <div className="mx-auto max-w-7xl px-4 lg:px-8">
            <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
              <div>
                <h2 className="font-serif text-3xl font-semibold text-ink md:text-4xl">
                  Real-time performance dashboards
                </h2>
                <p className="mt-4 text-lg text-muted-foreground">
                  Access your key performance indicators anytime, anywhere with our 
                  intuitive analytics platform. Custom dashboards put the metrics 
                  that matter most at your fingertips.
                </p>

                <div className="mt-8">
                  <h3 className="font-semibold text-ink">Key metrics we track:</h3>
                  <div className="mt-4 grid grid-cols-2 gap-3">
                    {metrics.map((metric) => (
                      <div key={metric} className="flex items-center gap-2 text-sm text-muted-foreground">
                        <div className="h-1.5 w-1.5 rounded-full bg-teal" />
                        {metric}
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Mock Dashboard */}
              <div className="rounded-2xl border border-border bg-cream p-6">
                <div className="flex items-center justify-between mb-6">
                  <span className="text-sm font-medium text-ink">Revenue Analytics</span>
                  <span className="text-xs text-muted-foreground">Last 30 days</span>
                </div>
                
                <div className="grid grid-cols-2 gap-4 mb-6">
                  <div className="rounded-xl bg-card p-4">
                    <p className="text-xs text-muted-foreground">Total Collections</p>
                    <p className="mt-1 text-2xl font-semibold text-ink">$847,294</p>
                    <p className="text-xs text-teal">+12.3% from last month</p>
                  </div>
                  <div className="rounded-xl bg-card p-4">
                    <p className="text-xs text-muted-foreground">Clean Claim Rate</p>
                    <p className="mt-1 text-2xl font-semibold text-ink">96.8%</p>
                    <p className="text-xs text-teal">+2.1% from last month</p>
                  </div>
                </div>

                {/* Mini Chart */}
                <div className="rounded-xl bg-card p-4">
                  <p className="text-xs text-muted-foreground mb-4">Collection Trend</p>
                  <div className="flex items-end justify-between h-24 gap-1">
                    {[60, 75, 55, 80, 65, 90, 70, 85, 75, 95, 80, 88].map((height, i) => (
                      <div
                        key={i}
                        className="flex-1 rounded-t bg-gradient-to-t from-teal to-teal/60"
                        style={{ height: `${height}%` }}
                      />
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Consulting */}
        <section className="bg-ink py-12 lg:py-10">
          <div className="mx-auto max-w-7xl px-4 lg:px-8">
            <div className="text-center">
              <h2 className="font-serif text-3xl font-semibold text-cream md:text-4xl">
                Expert consulting services
              </h2>
              <p className="mx-auto mt-4 max-w-2xl text-lg text-cream/70">
                Our consultants bring decades of healthcare revenue cycle experience 
                to help you achieve your financial goals.
              </p>
            </div>

            <div className="mt-10 grid gap-8 md:grid-cols-3">
              {[
                {
                  title: "Assessment & Analysis",
                  description: "Comprehensive review of your current processes, technology, and performance to identify improvement opportunities.",
                },
                {
                  title: "Strategy Development",
                  description: "Custom roadmaps and implementation plans tailored to your organization's unique needs and goals.",
                },
                {
                  title: "Implementation Support",
                  description: "Hands-on guidance and support to ensure successful execution of recommended improvements.",
                },
              ].map((item) => (
                <div
                  key={item.title}
                  className="rounded-2xl border border-cream/10 bg-cream/5 p-8"
                >
                  <h3 className="text-xl font-semibold text-cream">{item.title}</h3>
                  <p className="mt-3 text-cream/70">{item.description}</p>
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
