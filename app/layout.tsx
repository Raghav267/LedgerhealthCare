import type { Metadata } from 'next'
import { Inter, Fraunces } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import './globals.css'

const inter = Inter({ 
  subsets: ["latin"],
  variable: '--font-inter',
  display: 'swap',
})

const fraunces = Fraunces({ 
  subsets: ["latin"],
  variable: '--font-fraunces',
  display: 'swap',
})

export const metadata: Metadata = {
  title: {
    default: 'LedgerHealthCare | Revenue Cycle Management & Healthcare Consulting',
    template: '%s | LedgerHealthCare',
  },
  description: 'LedgerHealthCare is your healthcare revenue operations partner. We maximize your revenue cycle so you can focus on patient care. Expert healthcare billing, DMEPOS services, and business analytics.',
  keywords: ['revenue cycle management', 'healthcare billing', 'physician billing', 'DMEPOS', 'medical billing services', 'healthcare consulting', 'RCM'],
  authors: [{ name: 'LedgerHealthCare' }],
  openGraph: {
    type: 'website',
    locale: 'en_US',
    siteName: 'LedgerHealthCare',
    title: 'LedgerHealthCare | Revenue Cycle Management & Healthcare Consulting',
    description: 'Your insight-driven RCM partner. We maximize your revenue cycle so you can focus on patient care.',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'LedgerHealthCare | Revenue Cycle Management',
    description: 'Your insight-driven RCM partner. We maximize your revenue cycle so you can focus on patient care.',
  },
  robots: {
    index: true,
    follow: true,
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${fraunces.variable} bg-background`}>
      <body className="font-sans antialiased">
        {children}
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
