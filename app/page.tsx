import type { Metadata } from 'next'
import {
  AcademicFeature,
  ContactBanner,
  Hero,
  ProcessSection,
  ServicesSection,
  SolutionsSection,
  WhySection,
} from '@/components/home-sections'
import { SiteLayout } from '@/components/site-layout'

export const metadata: Metadata = {
  title: 'Infodius | Software, Cloud, Cybersecurity & IT Services',
  description:
    'Infodius provides software development, AI and automation, cloud infrastructure, cybersecurity, identity management and enterprise IT services.',
  alternates: { canonical: 'https://infodius.in' },
  openGraph: {
    title: 'Infodius | Software, Cloud and IT Services',
    description: 'Software, cloud, cybersecurity and IT services for organizations.',
    url: 'https://infodius.in',
    siteName: 'Infodius',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Infodius | Software, Cloud and IT Services',
    description: 'Software, cloud, cybersecurity and IT services for organizations.',
  },
}

export default function HomePage() {
  return (
    <SiteLayout announcement>
      <main id="top">
        <Hero />
        <ServicesSection />
        <SolutionsSection />
        <WhySection />
        <ProcessSection />
        <AcademicFeature />
        <ContactBanner />
      </main>
    </SiteLayout>
  )
}
