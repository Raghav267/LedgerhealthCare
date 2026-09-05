import Link from "next/link"
import { ArrowRight } from "lucide-react"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { PageHeader } from "@/components/page-header"

export default function Page() {
  return <>
    <Header />
    <main>
      <PageHeader badge="Global Delivery" title="A delivery model built for accountability." description="Our delivery approach combines compliance, process discipline and quality management to keep healthcare operations consistent." />
      <section className="bg-background py-12 lg:py-16">
        <div className="mx-auto max-w-7xl px-4 lg:px-8">
          <div className="grid gap-5 md:grid-cols-2"><Link key="Compliance-Driven Process" href="/global-delivery/compliance-driven-process" className="group rounded-3xl border border-slate-200 bg-white p-7 transition hover:-translate-y-1 hover:border-blue/30 hover:shadow-xl"><h2 className="text-xl font-extrabold text-ink">Compliance-Driven Process</h2><p className="mt-2 text-sm leading-6 text-slate-600">Structured workflows designed around healthcare compliance and operational consistency.</p><span className="mt-5 inline-flex items-center text-sm font-bold text-blue">Explore <ArrowRight className="ml-2 h-4 w-4 transition group-hover:translate-x-1" /></span></Link><Link key="Six Sigma Quality Approach" href="/global-delivery/six-sigma-quality-approach" className="group rounded-3xl border border-slate-200 bg-white p-7 transition hover:-translate-y-1 hover:border-blue/30 hover:shadow-xl"><h2 className="text-xl font-extrabold text-ink">Six Sigma Quality Approach</h2><p className="mt-2 text-sm leading-6 text-slate-600">Continuous improvement practices that help reduce variation and improve performance.</p><span className="mt-5 inline-flex items-center text-sm font-bold text-blue">Explore <ArrowRight className="ml-2 h-4 w-4 transition group-hover:translate-x-1" /></span></Link></div>
        </div>
      </section>
    </main>
    <Footer />
  </>
}
