"use client"
import { useState } from "react"
import Link from "next/link"
import { AnimatePresence, motion } from "framer-motion"
import { Menu, X, ChevronDown, ArrowUpRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

const navigation = [
  { name: "Home", href: "/" },
  { name: "About", href: "/about", children: [{ name: "Our Story", href: "/about/our-story" }, { name: "Why LedgerHealthCare", href: "/about/why-ledgerhealthcare" }] },
  { name: "Solutions", href: "/solutions", children: [
    { category: "Revenue Cycle", items: [{ name: "Physician Billing", href: "/solutions/physician-billing" }, { name: "DMEPOS Services", href: "/solutions/dmepos-services" }] },
    { category: "Technology", items: [{ name: "PMS & EMR Services", href: "/solutions/software-services-pms-emr" }, { name: "Workflow Management", href: "/solutions/workflow-management" }] },
    { category: "Advisory", items: [{ name: "Business Analytics", href: "/solutions/business-analytics-consulting" }] },
  ], isMega: true },
  { name: "Delivery", href: "/global-delivery", children: [{ name: "Compliance Process", href: "/global-delivery/compliance-driven-process" }, { name: "Six Sigma Quality", href: "/global-delivery/six-sigma-quality-approach" }] },
  { name: "Resources", href: "/resources", children: [{ name: "Blog & News", href: "/resources/blog" }, { name: "Case Studies", href: "/resources/case-studies" }] },
]

export function Header() {
  const [open, setOpen] = useState<string | null>(null)
  const [mobile, setMobile] = useState(false)
  return <header className="sticky top-0 z-50 border-b border-slate-200/80 bg-white/90 backdrop-blur-xl">
    <nav className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 lg:px-8">
      <Link href="/" className="flex items-center gap-3" onClick={() => setMobile(false)}>
        <span className="grid h-10 w-10 place-items-center rounded-xl bg-ink text-white shadow-lg shadow-blue/20"><span className="text-lg font-black">L</span></span>
        <span className="text-lg font-extrabold tracking-tight text-ink">Ledger<span className="text-blue">HealthCare</span></span>
      </Link>
      <div className="hidden items-center gap-1 lg:flex">
        {navigation.map(item => <div key={item.name} className="relative" onMouseEnter={() => item.children && setOpen(item.name)} onMouseLeave={() => setOpen(null)}>
          <Link href={item.href} className="flex items-center gap-1 rounded-lg px-3 py-2 text-sm font-semibold text-ink/75 hover:bg-mist hover:text-ink">{item.name}{item.children && <ChevronDown className="h-3.5 w-3.5"/>}</Link>
          <AnimatePresence>{item.children && open === item.name && <motion.div initial={{opacity:0,y:8}} animate={{opacity:1,y:0}} exit={{opacity:0,y:8}} className={cn("absolute left-0 top-full pt-2", item.isMega ? "w-[650px]" : "w-60")}>
            <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-2xl shadow-ink/10">{item.isMega ? <div className="grid grid-cols-3 gap-5">{item.children.map((cat:any)=><div key={cat.category}><p className="mb-2 text-[11px] font-bold uppercase tracking-widest text-slate-400">{cat.category}</p>{cat.items.map((x:any)=><Link key={x.name} href={x.href} className="block rounded-lg px-2 py-2 text-sm font-medium text-ink/80 hover:bg-blue/5 hover:text-blue">{x.name}</Link>)}</div>)}</div> : <div>{item.children.map((x:any)=><Link key={x.name} href={x.href} className="block rounded-lg px-3 py-2 text-sm font-medium hover:bg-blue/5 hover:text-blue">{x.name}</Link>)}</div>}</div>
          </motion.div>}</AnimatePresence>
        </div>)}
        <Link href="/work-with-us" className="ml-2 px-3 py-2 text-sm font-semibold text-ink/75 hover:text-blue">Work With Us</Link>
        <Button asChild className="ml-3 rounded-xl bg-ink px-5 hover:bg-blue"><Link href="/contact">Talk to us <ArrowUpRight className="ml-1 h-4 w-4"/></Link></Button>
      </div>
      <button type="button" className="lg:hidden rounded-lg p-2 text-ink transition hover:bg-mist" onClick={() => setMobile(!mobile)} aria-label="Toggle menu" aria-expanded={mobile}>{mobile ? <X/> : <Menu/>}</button>
    </nav>
    <AnimatePresence>{mobile && <motion.div initial={{height:0,opacity:0}} animate={{height:"auto",opacity:1}} exit={{height:0,opacity:0}} transition={{duration:0.18,ease:"easeOut"}} className="overflow-hidden border-t border-slate-200 bg-white lg:hidden"><div className="max-h-[calc(100vh-80px)] overflow-y-auto px-4 py-4"><div className="space-y-1">{navigation.map(item=><div key={item.name}><Link onClick={()=>setMobile(false)} href={item.href} className="block rounded-xl px-3 py-3 font-semibold hover:bg-mist">{item.name}</Link>{item.children && (item.isMega ? <div className="mt-2 space-y-3 pl-4">{item.children.map((group:any)=><div key={group.category}><p className="px-3 text-[11px] font-bold uppercase tracking-widest text-slate-400">{group.category}</p>{group.items.map((subItem:any)=><Link onClick={()=>setMobile(false)} key={subItem.name} href={subItem.href} className="block px-3 py-2 text-sm text-slate-500 hover:text-blue">{subItem.name}</Link>)}</div>)}</div> : <div className="mt-1 space-y-1 pl-4">{item.children.map((subItem:any)=><Link onClick={()=>setMobile(false)} key={subItem.name} href={subItem.href} className="block px-3 py-2 text-sm text-slate-500 hover:text-blue">{subItem.name}</Link>)}</div>)}</div>)}<Button asChild className="mt-3 w-full rounded-xl bg-ink"><Link href="/contact">Start a conversation</Link></Button></div></div></motion.div>}</AnimatePresence>
  </header>
}
