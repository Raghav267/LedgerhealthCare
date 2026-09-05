"use client"

import { motion } from "framer-motion"

interface PageHeaderProps {
  badge?: string
  title: string
  description: string
}

export function PageHeader({ badge, title, description }: PageHeaderProps) {
  return (
    <section className="relative overflow-hidden bg-ink py-12 lg:py-16">
      {/* Background Pattern */}
      <div className="absolute inset-0 grid-pattern opacity-30" />
      
      {/* Gradient accents */}
      <div className="absolute right-0 top-0 h-[400px] w-[400px] translate-x-1/3 -translate-y-1/3 rounded-full bg-gradient-to-br from-teal/30 via-teal/10 to-transparent blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-4 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="max-w-3xl"
        >
          {badge && (
            <span className="inline-flex items-center rounded-full bg-teal/20 px-4 py-1.5 text-sm font-medium text-teal">
              {badge}
            </span>
          )}
          <h1 className="mt-4 font-serif text-4xl font-semibold text-cream md:text-5xl lg:text-6xl text-balance">
            {title}
          </h1>
          <p className="mt-6 text-lg leading-relaxed text-cream/70 lg:text-xl">
            {description}
          </p>
        </motion.div>
      </div>
    </section>
  )
}
