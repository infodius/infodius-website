import type { Metadata } from 'next'
import Link from 'next/link'
import {
  ArrowUpRight,
  BrainCircuit,
  Cloud,
  Code2,
  Fingerprint,
  Layers3,
  Network,
  Workflow,
} from 'lucide-react'
import { PageIntro } from '@/components/site-shell'
import { SiteLayout } from '@/components/site-layout'
import { ContactBanner } from '@/components/home-sections'

export const metadata: Metadata = {
  title: 'Business Technology Solutions | Infodius',
  description:
    'Infodius provides software, cloud, cybersecurity, identity and enterprise IT services.',
  alternates: { canonical: 'https://infodius.in/solutions' },
}
const items = [
  [
    Code2,
    'Software development',
    'Web, mobile and enterprise applications for customers and staff.',
    '/services/software-engineering',
  ],
  [
    Layers3,
    'Enterprise systems',
    'Review and improve applications, workflows and supporting technology.',
    '/services/data-enterprise',
  ],
  [
    Fingerprint,
    'Identity and access',
    'Manage user access, privileged accounts and governance requirements.',
    '/services/cybersecurity-identity',
  ],
  [
    Cloud,
    'Cloud services',
    'Plan cloud adoption, migration and infrastructure management.',
    '/services/cloud-infrastructure',
  ],
  [
    BrainCircuit,
    'AI and automation',
    'Apply AI and workflow automation to clearly scoped business tasks.',
    '/services/ai-automation',
  ],
  [
    Code2,
    'Application maintenance',
    'Update and support existing applications as requirements change.',
    '/services/software-engineering',
  ],
  [
    Network,
    'Systems integration',
    'Connect applications and data through documented, maintainable interfaces.',
    '/services/data-enterprise',
  ],
  [
    Workflow,
    'Managed IT support',
    'Provide ongoing technical support and maintain business systems.',
    '/services/data-enterprise',
  ],
] as const
export default function SolutionsPage() {
  return (
    <SiteLayout>
      <main>
        <PageIntro
          eyebrow="Solutions"
          title="Solutions for operational and technical requirements."
          description="We combine software, cloud, security, data and enterprise IT services to address operational and technical requirements."
          id="solutions"
        />
        <section className="section">
          <div className="container solution-page-grid">
            {items.map(([Icon, title, text, href], i) => (
              <Link className="solution-page-card" key={title} href={href}>
                <span className="solution-card-number">0{i + 1}</span>
                <span className="icon-box">
                  <Icon aria-hidden="true" />
                </span>
                <h2>{title}</h2>
                <p>{text}</p>
                <span className="solution-card-arrow">
                  <ArrowUpRight aria-hidden="true" />
                </span>
              </Link>
            ))}
          </div>
        </section>
        <ContactBanner />
      </main>
    </SiteLayout>
  )
}
