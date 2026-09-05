"use client"

import { useState } from "react"
import type { Metadata } from "next"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { PageHeader } from "@/components/page-header"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { MapPin, Phone, Mail, Clock, Send, CheckCircle } from "lucide-react"

const contactInfo = [
  {
    icon: MapPin,
    title: "Address",
    content: "A Block, Meerut Industrial Area",
  },
  {
    icon: Phone,
    title: "Phone",
    content: "+91 7668647520",
  },
  {
    icon: Mail,
    title: "Email",
    content: "info@ledgerhealthcare.com",
  },
  {
    icon: Clock,
    title: "Business Hours",
    content: "Monday - Friday: 8:00 AM - 6:00 PM EST",
  },
]

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    company: "",
    message: "",
  })
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // Handle form submission
    console.log("Form submitted:", formData)
    setSubmitted(true)
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }))
  }

  return (
    <>
      <Header />
      <main>
        <PageHeader
          badge="Get in Touch"
          title="Contact Us"
          description="Ready to transform your revenue cycle? Let's discuss how LedgerHealthCare can help your organization achieve its financial goals."
        />

        <section className="bg-cream py-12 lg:py-10">
          <div className="mx-auto max-w-7xl px-4 lg:px-8">
            <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
              {/* Contact Form */}
              <div className="rounded-2xl border border-border bg-card p-8 lg:p-10">
                {submitted ? (
                  <div className="flex flex-col items-center justify-center py-12 text-center">
                    <div className="flex h-16 w-16 items-center justify-center rounded-full bg-teal/10 text-teal">
                      <CheckCircle className="h-8 w-8" />
                    </div>
                    <h3 className="mt-6 text-2xl font-semibold text-ink">Thank you!</h3>
                    <p className="mt-2 text-muted-foreground">
                      We have received your message and will get back to you within 24 hours.
                    </p>
                    <Button
                      onClick={() => {
                        setSubmitted(false)
                        setFormData({ name: "", email: "", company: "", message: "" })
                      }}
                      variant="outline"
                      className="mt-6 rounded-xl"
                    >
                      Send Another Message
                    </Button>
                  </div>
                ) : (
                  <>
                    <h2 className="font-serif text-2xl font-semibold text-ink">
                      Book a Consultation
                    </h2>
                    <p className="mt-2 text-muted-foreground">
                      Fill out the form below and one of our revenue cycle experts will 
                      contact you within 24 hours.
                    </p>

                    <form onSubmit={handleSubmit} className="mt-8 space-y-6">
                      <div>
                        <label htmlFor="name" className="block text-sm font-medium text-ink">
                          Full Name *
                        </label>
                        <Input
                          id="name"
                          name="name"
                          type="text"
                          required
                          value={formData.name}
                          onChange={handleChange}
                          className="mt-2 rounded-xl"
                          placeholder="John Smith"
                        />
                      </div>

                      <div>
                        <label htmlFor="email" className="block text-sm font-medium text-ink">
                          Email Address *
                        </label>
                        <Input
                          id="email"
                          name="email"
                          type="email"
                          required
                          value={formData.email}
                          onChange={handleChange}
                          className="mt-2 rounded-xl"
                          placeholder="john@company.com"
                        />
                      </div>

                      <div>
                        <label htmlFor="company" className="block text-sm font-medium text-ink">
                          Company / Organization
                        </label>
                        <Input
                          id="company"
                          name="company"
                          type="text"
                          value={formData.company}
                          onChange={handleChange}
                          className="mt-2 rounded-xl"
                          placeholder="Your Healthcare Organization"
                        />
                      </div>

                      <div>
                        <label htmlFor="message" className="block text-sm font-medium text-ink">
                          Message *
                        </label>
                        <textarea
                          id="message"
                          name="message"
                          required
                          value={formData.message}
                          onChange={handleChange}
                          rows={5}
                          className="mt-2 w-full rounded-xl border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
                          placeholder="Tell us about your organization and how we can help..."
                        />
                      </div>

                      <Button
                        type="submit"
                        className="w-full rounded-xl bg-teal text-primary-foreground hover:bg-teal-dark"
                        size="lg"
                      >
                        Send Message
                        <Send className="ml-2 h-4 w-4" />
                      </Button>
                    </form>
                  </>
                )}
              </div>

              {/* Contact Info & Map */}
              <div className="space-y-8">
                {/* Contact Details */}
                <div className="rounded-2xl border border-border bg-card p-8">
                  <h3 className="font-serif text-xl font-semibold text-ink">
                    Contact Information
                  </h3>
                  <div className="mt-6 space-y-6">
                    {contactInfo.map((item) => (
                      <div key={item.title} className="flex gap-4">
                        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-teal/10 text-teal">
                          <item.icon className="h-5 w-5" />
                        </div>
                        <div>
                          <p className="text-sm font-medium text-ink">{item.title}</p>
                          <p className="mt-1 text-sm text-muted-foreground">{item.content}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Map Placeholder */}
                <div className="overflow-hidden rounded-2xl border border-border bg-card">
                  <div className="flex aspect-video items-center justify-center bg-gradient-to-br from-teal/10 to-teal/5">
                    <div className="text-center">
                      <MapPin className="mx-auto h-12 w-12 text-teal/40" />
                      <p className="mt-4 text-sm text-muted-foreground">
                        Map placeholder - Add your location here
                      </p>
                    </div>
                  </div>
                </div>

                {/* Quick Response */}
                <div className="rounded-2xl border border-teal/20 bg-teal/5 p-6">
                  <h3 className="font-semibold text-ink">Need a faster response?</h3>
                  <p className="mt-2 text-sm text-muted-foreground">
                    For urgent inquiries, call us directly at +91 7668647520. Our team is 
                    available Monday through Friday, 8:00 AM to 6:00 PM EST.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}
