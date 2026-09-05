import type { Metadata } from "next"
import Link from "next/link"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { PageHeader } from "@/components/page-header"
import { ArrowRight, Calendar } from "lucide-react"

export const metadata: Metadata = {
  title: "Blog & News",
  description: "Insights, trends, and best practices in healthcare revenue cycle management from the LedgerHealthCare team.",
}

const posts = [
  {
    title: "5 Strategies to Reduce Claim Denials in 2024",
    excerpt: "Claim denials continue to be one of the biggest challenges in healthcare revenue cycle management. Here are five proven strategies to minimize denials and maximize reimbursement.",
    category: "Revenue Cycle",
    date: "March 15, 2024",
    slug: "5-strategies-reduce-claim-denials-2024",
  },
  {
    title: "The Future of AI in Healthcare Billing",
    excerpt: "Artificial intelligence is transforming how healthcare organizations approach billing and collections. Learn how AI is being used to improve accuracy and efficiency.",
    category: "Technology",
    date: "March 8, 2024",
    slug: "future-ai-healthcare-billing",
  },
  {
    title: "Understanding DMEPOS Competitive Bidding Changes",
    excerpt: "Recent changes to the Medicare DMEPOS competitive bidding program have significant implications for suppliers. Here is what you need to know.",
    category: "Compliance",
    date: "February 28, 2024",
    slug: "dmepos-competitive-bidding-changes",
  },
  {
    title: "Best Practices for Patient Financial Communication",
    excerpt: "Clear communication about financial responsibility improves patient satisfaction and collection rates. Discover effective strategies for patient financial engagement.",
    category: "Patient Experience",
    date: "February 20, 2024",
    slug: "patient-financial-communication-best-practices",
  },
  {
    title: "How Six Sigma Improves Revenue Cycle Performance",
    excerpt: "Six Sigma methodologies can dramatically improve revenue cycle metrics. Learn how data-driven process improvement leads to better financial outcomes.",
    category: "Quality",
    date: "February 12, 2024",
    slug: "six-sigma-revenue-cycle-performance",
  },
  {
    title: "Preparing for ICD-11: What Healthcare Providers Need to Know",
    excerpt: "The transition to ICD-11 is on the horizon. Here is what healthcare providers should be doing now to prepare for the upcoming changes.",
    category: "Compliance",
    date: "February 5, 2024",
    slug: "preparing-icd-11-healthcare-providers",
  },
]

const categories = ["All", "Revenue Cycle", "Technology", "Compliance", "Patient Experience", "Quality"]

export default function BlogPage() {
  return (
    <>
      <Header />
      <main>
        <PageHeader
          badge="Resources"
          title="Blog & News"
          description="Stay informed with the latest insights, trends, and best practices in healthcare revenue cycle management."
        />

        <section className="bg-cream py-12 lg:py-10">
          <div className="mx-auto max-w-7xl px-4 lg:px-8">
            {/* Categories */}
            <div className="mb-12 flex flex-wrap gap-2">
              {categories.map((category) => (
                <button
                  key={category}
                  className={`rounded-full px-4 py-2 text-sm font-medium transition-colors ${
                    category === "All"
                      ? "bg-teal text-primary-foreground"
                      : "bg-card text-muted-foreground hover:bg-teal/10 hover:text-teal border border-border"
                  }`}
                >
                  {category}
                </button>
              ))}
            </div>

            {/* Posts Grid */}
            <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
              {posts.map((post) => (
                <article
                  key={post.slug}
                  className="group flex flex-col rounded-2xl border border-border bg-card transition-all hover:border-teal/30 hover:shadow-xl"
                >
                  {/* Placeholder Image */}
                  <div className="aspect-video rounded-t-2xl bg-gradient-to-br from-teal/20 to-teal/5" />
                  
                  <div className="flex flex-1 flex-col p-6">
                    <div className="flex items-center gap-3 text-xs text-muted-foreground">
                      <span className="rounded-full bg-teal/10 px-2 py-1 font-medium text-teal">
                        {post.category}
                      </span>
                      <span className="flex items-center gap-1">
                        <Calendar className="h-3 w-3" />
                        {post.date}
                      </span>
                    </div>
                    
                    <h2 className="mt-4 text-lg font-semibold text-ink group-hover:text-teal transition-colors">
                      {post.title}
                    </h2>
                    
                    <p className="mt-2 flex-1 text-sm text-muted-foreground">
                      {post.excerpt}
                    </p>
                    
                    <Link
                      href={`/resources/blog/${post.slug}`}
                      className="mt-4 inline-flex items-center text-sm font-medium text-teal hover:text-teal-dark"
                    >
                      Read more
                      <ArrowRight className="ml-1 h-4 w-4 transition-transform group-hover:translate-x-1" />
                    </Link>
                  </div>
                </article>
              ))}
            </div>

            {/* Load More */}
            <div className="mt-8 text-center">
              <button className="rounded-xl border border-border bg-card px-8 py-3 text-sm font-medium text-ink hover:bg-cream transition-colors">
                Load More Articles
              </button>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}
