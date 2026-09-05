import Link from "next/link"
import { ArrowRight, BarChart3, ShieldCheck, Workflow } from "lucide-react"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { PageHeader } from "@/components/page-header"

const cards = [
  { title: "Our Story", text: "See how LedgerHealthCare brings revenue operations, technology and healthcare expertise together.", href: "/about/our-story", icon: Workflow },
  { title: "Why LedgerHealthCare", text: "Understand the operating principles that make our approach practical, transparent and measurable.", href: "/about/why-ledgerhealthcare", icon: ShieldCheck },
  { title: "Insight-led Operations", text: "Use better workflows and analytics to turn revenue-cycle complexity into decisions your team can act on.", href: "/solutions/business-analytics-consulting", icon: BarChart3 },
]

export default function AboutPage() {
  return (
    <>
      <Header />
      <main>
        <PageHeader badge="About LedgerHealthCare" title="Healthcare revenue, managed with clarity." description="We help healthcare organizations simplify revenue operations, improve financial visibility and build workflows that scale." />
        <section className="bg-background py-12 lg:py-16">
          <div className="mx-auto max-w-7xl px-4 lg:px-8">
            <div className="max-w-3xl">
              <p className="text-xs font-bold uppercase tracking-[.2em] text-blue">Who we are</p>
              <h2 className="mt-3 text-3xl font-black tracking-tight text-ink md:text-5xl">A healthcare operating partner built around better outcomes.</h2>
              <p className="mt-5 max-w-2xl text-lg leading-8 text-slate-600">LedgerHealthCare connects people, process, technology and analytics across the revenue cycle. The result is a clearer view of performance and a more disciplined way to improve it.</p>
            </div>
            <div className="mt-10 grid gap-5 md:grid-cols-3">
              {cards.map(({title,text,href,icon:Icon}) => (
                <Link key={title} href={href} className="group rounded-3xl border border-slate-200 bg-white p-7 transition hover:-translate-y-1 hover:border-blue/30 hover:shadow-xl">
                  <div className="grid h-11 w-11 place-items-center rounded-xl bg-ink text-lime"><Icon className="h-5 w-5" /></div>
                  <h3 className="mt-6 text-xl font-extrabold text-ink">{title}</h3>
                  <p className="mt-2 text-sm leading-6 text-slate-600">{text}</p>
                  <span className="mt-5 inline-flex items-center text-sm font-bold text-blue">Explore <ArrowRight className="ml-2 h-4 w-4 transition group-hover:translate-x-1" /></span>
                </Link>
              ))}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}
