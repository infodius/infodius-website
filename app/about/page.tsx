import type { Metadata } from 'next'
import {
  ArrowRight,
  BookOpenCheck,
  Handshake,
  Lightbulb,
  LockKeyhole,
  ShieldCheck,
  Target,
} from 'lucide-react'
import Link from 'next/link'
import { PageIntro } from '@/components/site-shell'
import { SiteLayout } from '@/components/site-layout'
import { ContactBanner } from '@/components/home-sections'

export const metadata: Metadata = {
  title: 'About Infodius | Software and IT Services',
  description:
    'Learn about Infodius and our software, cloud, cybersecurity, identity and enterprise IT services.',
  alternates: { canonical: 'https://infodius.in/about' },
}
const values = [
  [Lightbulb, 'Problem solving'],
  [LockKeyhole, 'Integrity'],
  [Target, 'Quality'],
  [Handshake, 'Collaboration'],
  [ShieldCheck, 'Security'],
  [BookOpenCheck, 'Professional development'],
] as const
export default function AboutPage() {
  return (
    <SiteLayout>
      <main>
        <PageIntro
          eyebrow="About Infodius"
          title="Practical software and IT services."
          description="Infodius provides software development, AI, cloud infrastructure, cybersecurity and enterprise IT services."
          id="about"
        />
        <section className="section">
          <div className="container about-story">
            <div>
              <span className="eyebrow">Who we are</span>
              <h2>Services for business requirements.</h2>
            </div>
            <div>
              <p>
                Our services include software development, AI and automation, cloud infrastructure,
                cybersecurity, identity management and enterprise IT.
              </p>
              <p>
                We work with clients to define requirements, document scope and deliver systems
                suited to their operating environment.
              </p>
              <Link className="text-link" href="/services">
                View our services <ArrowRight aria-hidden="true" />
              </Link>
            </div>
          </div>
          <div className="container mission-grid">
            <article>
              <span className="eyebrow">Our mission</span>
              <h2>Reliable systems and support.</h2>
              <p>
                Provide accessible and dependable technology services to businesses and individuals.
              </p>
            </article>
            <article>
              <span className="eyebrow">Our vision</span>
              <h2>Consistent service.</h2>
              <p>Deliver dependable service through sound engineering and clear communication.</p>
            </article>
          </div>
        </section>
        <section className="section section-muted">
          <div className="container">
            <div className="section-heading">
              <div>
                <span className="eyebrow">Our principles</span>
                <h2>Principles behind our work.</h2>
              </div>
              <p>
                These principles guide how we communicate, make decisions and deliver agreed work.
              </p>
            </div>
            <div className="value-grid">
              {values.map(([Icon, title]) => (
                <div key={title}>
                  <Icon aria-hidden="true" />
                  <strong>{title}</strong>
                </div>
              ))}
            </div>
          </div>
        </section>
        <ContactBanner />
      </main>
    </SiteLayout>
  )
}
