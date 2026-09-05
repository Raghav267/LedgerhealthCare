"use client"
import { motion } from "framer-motion"
const stats=[['55+','Healthcare professionals'],['15+','Years of combined experience'],['2M+','Claims processed annually'],['35%','Illustrative denial-rate improvement']]
export function StatsBandSection(){return <section className="border-y border-slate-200 bg-white py-14"><div className="mx-auto grid max-w-7xl gap-8 px-4 sm:grid-cols-2 lg:grid-cols-4 lg:px-8">{stats.map(([v,l],i)=><motion.div key={l} initial={{opacity:0,y:12}} whileInView={{opacity:1,y:0}} viewport={{once:true}} transition={{delay:i*.08}} className="border-l-2 border-lime pl-5"><p className="text-4xl font-black tracking-tight text-ink">{v}</p><p className="mt-1 text-sm font-semibold text-slate-500">{l}</p></motion.div>)}</div></section>}
