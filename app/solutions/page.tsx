import Link from "next/link"
import { ArrowRight } from "lucide-react"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { PageHeader } from "@/components/page-header"

export default function Page() {
  return <>
    <Header />
    <main>
      <PageHeader badge="Solutions" title="Connected healthcare revenue solutions." description="From physician billing and DMEPOS to workflow technology and analytics, LedgerHealthCare connects the work that keeps revenue moving." />
      <section className="bg-background py-12 lg:py-16">
        <div className="mx-auto max-w-7xl px-4 lg:px-8">
          <div className="grid gap-5 md:grid-cols-2"><Link key="Physician Billing" href="/solutions/physician-billing" className="group rounded-3xl border border-slate-200 bg-white p-7 transition hover:-translate-y-1 hover:border-blue/30 hover:shadow-xl"><h2 className="text-xl font-extrabold text-ink">Physician Billing</h2><p className="mt-2 text-sm leading-6 text-slate-600">Clean claims, disciplined follow-up and practical revenue-cycle support.</p><span className="mt-5 inline-flex items-center text-sm font-bold text-blue">Explore <ArrowRight className="ml-2 h-4 w-4 transition group-hover:translate-x-1" /></span></Link><Link key="DMEPOS Services" href="/solutions/dmepos-services" className="group rounded-3xl border border-slate-200 bg-white p-7 transition hover:-translate-y-1 hover:border-blue/30 hover:shadow-xl"><h2 className="text-xl font-extrabold text-ink">DMEPOS Services</h2><p className="mt-2 text-sm leading-6 text-slate-600">Specialized operational support for durable medical equipment revenue workflows.</p><span className="mt-5 inline-flex items-center text-sm font-bold text-blue">Explore <ArrowRight className="ml-2 h-4 w-4 transition group-hover:translate-x-1" /></span></Link><Link key="PMS & EMR Services" href="/solutions/software-services-pms-emr" className="group rounded-3xl border border-slate-200 bg-white p-7 transition hover:-translate-y-1 hover:border-blue/30 hover:shadow-xl"><h2 className="text-xl font-extrabold text-ink">PMS & EMR Services</h2><p className="mt-2 text-sm leading-6 text-slate-600">Technology and workflow support that helps teams work from a clearer operating picture.</p><span className="mt-5 inline-flex items-center text-sm font-bold text-blue">Explore <ArrowRight className="ml-2 h-4 w-4 transition group-hover:translate-x-1" /></span></Link><Link key="Workflow Management" href="/solutions/workflow-management" className="group rounded-3xl border border-slate-200 bg-white p-7 transition hover:-translate-y-1 hover:border-blue/30 hover:shadow-xl"><h2 className="text-xl font-extrabold text-ink">Workflow Management</h2><p className="mt-2 text-sm leading-6 text-slate-600">Standardize work, surface bottlenecks and create accountability across teams.</p><span className="mt-5 inline-flex items-center text-sm font-bold text-blue">Explore <ArrowRight className="ml-2 h-4 w-4 transition group-hover:translate-x-1" /></span></Link><Link key="Business Analytics" href="/solutions/business-analytics-consulting" className="group rounded-3xl border border-slate-200 bg-white p-7 transition hover:-translate-y-1 hover:border-blue/30 hover:shadow-xl"><h2 className="text-xl font-extrabold text-ink">Business Analytics</h2><p className="mt-2 text-sm leading-6 text-slate-600">Turn revenue-cycle data into practical decisions and measurable improvements.</p><span className="mt-5 inline-flex items-center text-sm font-bold text-blue">Explore <ArrowRight className="ml-2 h-4 w-4 transition group-hover:translate-x-1" /></span></Link></div>
        </div>
      </section>
    </main>
    <Footer />
  </>
}
