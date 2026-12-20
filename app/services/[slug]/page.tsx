import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { Content } from 'v0-cms/react'
import { ArrowLeft, ArrowRight, Check } from 'lucide-react'
import { SiteLayout } from '@/components/site-layout'
import { cms } from '@/lib/cms'

export async function generateStaticParams() {
  const entries = await cms.getEntries('services')
  return entries
    .filter((entry) => entry.data.status === 'published')
    .map((entry) => ({ slug: entry.slug }))
}
export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>
}): Promise<Metadata> {
  const { slug } = await params
  const entry = await cms.getEntry('services', slug)
  if (!entry || entry.data.status !== 'published') return {}
  return {
    title: `${entry.title} | Infodius`,
    description: entry.data.description,
    alternates: { canonical: `https://infodius.in/services/${slug}` },
  }
}
export default async function ServiceDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const entry = await cms.getEntry('services', slug)
  if (!entry || entry.data.status !== 'published') notFound()
  return (
    <SiteLayout>
      <main>
        <section className="service-detail-hero">
          <div className="container">
            <Link className="back-link" href="/services">
              <ArrowLeft aria-hidden="true" /> All services
            </Link>
            <span className="eyebrow">{entry.data.category}</span>
            <h1>{entry.title}</h1>
            <p>{entry.data.description}</p>
            <Link className="button button-primary" href="/contact">
              Discuss this service <ArrowRight aria-hidden="true" />
            </Link>
          </div>
        </section>
        <section className="section">
          <div className="container detail-layout">
            <article className="detail-copy">
              <span className="eyebrow">Service overview</span>
              <h2>Scope based on your requirements.</h2>
              <Content markdown={entry.body} className="cms-content" />
              <h2>Delivery and support</h2>
              <ul className="detail-checks">
                {[
                  'Confirm business and technical requirements',
                  'Agree on scope, responsibilities and milestones',
                  'Develop, integrate and test the agreed work',
                  'Complete handover and support as agreed',
                ].map((item) => (
                  <li key={item}>
                    <Check aria-hidden="true" />
                    {item}
                  </li>
                ))}
              </ul>
            </article>
            <aside className="detail-aside">
              <span className="micro-label">CONTACT</span>
              <h3>Contact our team.</h3>
              <p>Send your requirements for this service to our team.</p>
              <Link className="button button-primary" href="/contact">
                Contact the team <ArrowRight aria-hidden="true" />
              </Link>
              <Link className="text-link" href="/services">
                View other services <ArrowRight aria-hidden="true" />
              </Link>
            </aside>
          </div>
        </section>
      </main>
    </SiteLayout>
  )
}
