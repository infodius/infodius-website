import type { Metadata } from 'next'
import Link from 'next/link'
import {
  ArrowRight,
  ArrowUpRight,
  BrainCircuit,
  Cloud,
  Code2,
  Database,
  Fingerprint,
  GraduationCap,
} from 'lucide-react'
import { PageIntro } from '@/components/site-shell'
import { SiteLayout } from '@/components/site-layout'
import { ContactBanner } from '@/components/home-sections'
import { cms } from '@/lib/cms'

export const metadata: Metadata = {
  title: 'Software and IT Services | Infodius',
  description:
    'Software development, AI, cloud infrastructure, cybersecurity, identity, data and enterprise IT services.',
  alternates: { canonical: 'https://infodius.in/services' },
}
const icons = [Code2, BrainCircuit, Cloud, Fingerprint, Database, GraduationCap]

export default async function ServicesPage() {
  const entries = await cms.getEntries('services')
  const services = entries.filter((entry) => entry.data.status === 'published')
  return (
    <SiteLayout>
      <main>
        <PageIntro
          eyebrow="Services"
          title="Software and IT services."
          description="Services include application development, AI, cloud infrastructure, cybersecurity, identity management, data engineering and IT support."
          id="capabilities"
        />
        <section className="section">
          <div className="container service-directory">
            {services.map((entry, i) => {
              const Icon = icons[i % icons.length]
              return (
                <article className="directory-row" key={entry.slug}>
                  <span className="directory-index">0{i + 1}</span>
                  <span className="icon-box">
                    <Icon aria-hidden="true" />
                  </span>
                  <div>
                    <span className="eyebrow">{entry.data.category}</span>
                    <h2>{entry.title}</h2>
                    <p>{entry.data.description}</p>
                  </div>
                  <Link
                    className="round-link"
                    href={
                      entry.slug === 'academic-project-assistance'
                        ? '/academic-project-assistance'
                        : `/services/${entry.slug}`
                    }
                    aria-label={`Explore ${entry.title}`}
                  >
                    <ArrowUpRight aria-hidden="true" />
                  </Link>
                </article>
              )
            })}
          </div>
          <div className="container academic-inline">
            <span className="icon-box">
              <GraduationCap aria-hidden="true" />
            </span>
            <div>
              <span className="eyebrow">Academic services</span>
              <h2>Final-year project guidance</h2>
              <p>
                Support with planning, implementation, documentation, deployment and viva
                preparation.
              </p>
            </div>
            <Link className="text-link" href="/academic-project-assistance">
              Explore academic projects <ArrowRight aria-hidden="true" />
            </Link>
          </div>
        </section>
        <ContactBanner />
      </main>
    </SiteLayout>
  )
}
