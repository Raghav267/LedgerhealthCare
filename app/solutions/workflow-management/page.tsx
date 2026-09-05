import type { Metadata } from "next"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { PageHeader } from "@/components/page-header"
import { CTABannerSection } from "@/components/sections/cta-banner-section"
import { GitBranch, Zap, Eye, Bell, RefreshCw, Target } from "lucide-react"

export const metadata: Metadata = {
  title: "Workflow Management",
  description: "Optimize your healthcare operations with intelligent workflow automation and real-time performance monitoring.",
}

const capabilities = [
  {
    icon: GitBranch,
    title: "Process Automation",
    description: "Automate repetitive tasks and create intelligent workflows that reduce manual effort and minimize errors.",
  },
  {
    icon: Zap,
    title: "Task Management",
    description: "Prioritize and assign tasks efficiently with smart queuing, deadline tracking, and workload balancing.",
  },
  {
    icon: Eye,
    title: "Real-Time Visibility",
    description: "Monitor work-in-progress across your entire operation with live dashboards and status updates.",
  },
  {
    icon: Bell,
    title: "Intelligent Alerts",
    description: "Proactive notifications for aging tasks, approaching deadlines, and exception conditions.",
  },
  {
    icon: RefreshCw,
    title: "Continuous Improvement",
    description: "Identify bottlenecks and optimization opportunities with built-in analytics and reporting.",
  },
  {
    icon: Target,
    title: "Performance Tracking",
    description: "Measure individual and team performance against KPIs with detailed productivity metrics.",
  },
]

const benefits = [
  {
    stat: "40%",
    label: "Reduction in Processing Time",
    description: "Streamlined workflows eliminate redundant steps and accelerate task completion.",
  },
  {
    stat: "60%",
    label: "Fewer Manual Errors",
    description: "Automation and validation rules catch issues before they become problems.",
  },
  {
    stat: "100%",
    label: "Task Visibility",
    description: "Nothing falls through the cracks with complete work-in-progress tracking.",
  },
  {
    stat: "25%",
    label: "Productivity Increase",
    description: "Smart task routing and workload balancing maximize team efficiency.",
  },
]

export default function WorkflowManagementPage() {
  return (
    <>
      <Header />
      <main>
        <PageHeader
          badge="Solutions"
          title="Workflow Management"
          description="Transform your revenue cycle operations with intelligent workflow automation that eliminates bottlenecks, reduces errors, and accelerates results."
        />

        {/* Capabilities */}
        <section className="bg-cream py-12 lg:py-10">
          <div className="mx-auto max-w-7xl px-4 lg:px-8">
            <div className="text-center">
              <h2 className="font-serif text-3xl font-semibold text-ink md:text-4xl">
                Intelligent workflow capabilities
              </h2>
              <p className="mx-auto mt-4 max-w-2xl text-lg text-muted-foreground">
                Tools and features designed to optimize every step of your revenue cycle workflow.
              </p>
            </div>

            <div className="mt-10 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
              {capabilities.map((capability) => (
                <div
                  key={capability.title}
                  className="rounded-2xl border border-border bg-card p-6 transition-all hover:border-teal/30 hover:shadow-lg"
                >
                  <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-teal/10 text-teal">
                    <capability.icon className="h-6 w-6" />
                  </div>
                  <h3 className="text-lg font-semibold text-ink">{capability.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                    {capability.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Workflow Diagram */}
        <section className="bg-card py-12 lg:py-10">
          <div className="mx-auto max-w-7xl px-4 lg:px-8">
            <div className="text-center">
              <h2 className="font-serif text-3xl font-semibold text-ink md:text-4xl">
                How it works
              </h2>
              <p className="mx-auto mt-4 max-w-2xl text-lg text-muted-foreground">
                Our workflow management system optimizes every stage of your revenue cycle.
              </p>
            </div>

            <div className="mt-10">
              <div className="relative">
                {/* Connection Line */}
                <div className="absolute left-1/2 top-8 hidden h-[calc(100%-4rem)] w-px -translate-x-1/2 bg-border lg:block" />
                
                <div className="grid gap-8 lg:grid-cols-2">
                  {[
                    { title: "Task Intake", desc: "Claims, denials, and work items automatically flow into the system with proper categorization and priority assignment." },
                    { title: "Smart Routing", desc: "Intelligent rules engine routes tasks to the right team member based on skill, workload, and urgency." },
                    { title: "Work Execution", desc: "Team members work from prioritized queues with all necessary context and tools at their fingertips." },
                    { title: "Quality Assurance", desc: "Built-in validation and QA workflows catch errors before they impact the revenue cycle." },
                    { title: "Exception Handling", desc: "Complex cases are escalated appropriately with full audit trails and documentation." },
                    { title: "Completion & Reporting", desc: "Completed work flows back to source systems with comprehensive reporting and analytics." },
                  ].map((step, index) => (
                    <div key={step.title} className="relative">
                      <div className="rounded-2xl border border-border bg-cream p-6 lg:p-8">
                        <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-xl bg-teal text-sm font-bold text-primary-foreground">
                          {(index + 1).toString().padStart(2, "0")}
                        </div>
                        <h3 className="text-lg font-semibold text-ink">{step.title}</h3>
                        <p className="mt-2 text-sm text-muted-foreground">{step.desc}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Benefits */}
        <section className="bg-ink py-12 lg:py-10">
          <div className="mx-auto max-w-7xl px-4 lg:px-8">
            <div className="text-center">
              <h2 className="font-serif text-3xl font-semibold text-cream md:text-4xl">
                Measurable impact
              </h2>
              <p className="mx-auto mt-4 max-w-2xl text-lg text-cream/70">
                Real results from healthcare organizations using our workflow management solutions.
              </p>
            </div>

            <div className="mt-10 grid gap-8 md:grid-cols-2 lg:grid-cols-4">
              {benefits.map((benefit) => (
                <div key={benefit.label} className="text-center">
                  <p className="font-serif text-5xl font-semibold text-teal">{benefit.stat}</p>
                  <p className="mt-2 font-medium text-cream">{benefit.label}</p>
                  <p className="mt-2 text-sm text-cream/60">{benefit.description}</p>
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
