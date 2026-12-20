import type { Metadata } from 'next'
import {
  ArrowUpRight,
  BriefcaseBusiness,
  Building2,
  GraduationCap,
  HeartPulse,
  Landmark,
  MonitorCog,
  ShoppingBag,
  Wrench,
} from 'lucide-react'
import { PageIntro } from '@/components/site-shell'
import { SiteLayout } from '@/components/site-layout'
import { ContactBanner } from '@/components/home-sections'

export const metadata: Metadata = {
  title: 'Industries | Infodius',
  description:
    'Technology services for organizations in financial services, healthcare, education, retail, manufacturing and other sectors.',
  alternates: { canonical: 'https://infodius.in/industries' },
}
const fields = [
  [
    Landmark,
    'Banking & financial services',
    'Software, infrastructure and security services for financial operations.',
  ],
  [HeartPulse, 'Healthcare', 'Software and infrastructure services for healthcare organizations.'],
  [
    GraduationCap,
    'Education & EdTech',
    'Software and systems for education providers and learning services.',
  ],
  [ShoppingBag, 'Retail & e-commerce', 'E-commerce, retail applications and supporting systems.'],
  [
    Wrench,
    'Manufacturing',
    'Applications and infrastructure for production and supply operations.',
  ],
  [
    MonitorCog,
    'Information technology',
    'Software development, cloud, cybersecurity and enterprise IT services.',
  ],
  [
    BriefcaseBusiness,
    'Professional services',
    'Applications and systems for professional service organizations.',
  ],
  [
    Building2,
    'Startups & emerging businesses',
    'Software and infrastructure services for startups and growing companies.',
  ],
] as const
export default function IndustriesPage() {
  return (
    <SiteLayout>
      <main>
        <PageIntro
          eyebrow="Industries"
          title="Technology services across industries."
          description="We adapt our services to each organization’s requirements, operating environment and industry context."
          id="industries"
        />
        <section className="section">
          <div className="container industry-grid">
            {fields.map(([Icon, title, text], i) => (
              <article className="industry-card" key={title}>
                <span className="industry-index">0{i + 1}</span>
                <Icon aria-hidden="true" />
                <h2>{title}</h2>
                <p>{text}</p>
                <span className="industry-arrow">
                  <ArrowUpRight aria-hidden="true" />
                </span>
              </article>
            ))}
          </div>
          <p className="container industry-disclaimer">
            This list describes sectors relevant to our services; it does not identify client
            engagements.
          </p>
        </section>
        <ContactBanner />
      </main>
    </SiteLayout>
  )
}
