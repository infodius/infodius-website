import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowUpRight, MessageCircle, Phone } from 'lucide-react'
import { ContactForm } from '@/components/contact-form'
import { PageIntro } from '@/components/site-shell'
import { SiteLayout } from '@/components/site-layout'
import { SOCIAL_LINKS } from '@/lib/routing'

export const metadata: Metadata = {
  title: 'Contact Infodius | Business Enquiries',
  description:
    'Contact Infodius about software development, cloud, cybersecurity and enterprise IT services.',
  alternates: { canonical: 'https://infodius.in/contact' },
}

export default function ContactPage() {
  return (
    <SiteLayout>
      <main>
        <PageIntro
          eyebrow="Contact · corporate enquiries"
          title="Contact our business team."
          description="Send your requirements to Infodius to discuss software, cloud, cybersecurity and enterprise IT services."
          id="contact"
        />
        <section className="section contact-section">
          <div className="container contact-layout">
            <div className="contact-form-panel">
              <span className="eyebrow">Business enquiry</span>
              <h2>Describe your requirements.</h2>
              <p>
                Provide your contact details and project requirements. Academic project enquiries
                use a separate form.
              </p>
              <ContactForm />
            </div>
            <aside className="contact-aside">
              <span className="eyebrow">Contact details</span>
              <h2>Speak with Infodius.</h2>
              <p>Call or message our team about business technology requirements.</p>
              <a className="contact-method" href="tel:+918765432109">
                <span>
                  <Phone aria-hidden="true" />
                </span>
                <span>
                  <small>Call us</small>
                  <strong>+91 87654 32109</strong>
                </span>
                <ArrowUpRight aria-hidden="true" />
              </a>
              <a
                className="contact-method"
                href="https://wa.me/918765432109"
                target="_blank"
                rel="noopener noreferrer"
              >
                <span>
                  <MessageCircle aria-hidden="true" />
                </span>
                <span>
                  <small>WhatsApp</small>
                  <strong>Message our team</strong>
                </span>
                <ArrowUpRight aria-hidden="true" />
              </a>
              <a className="contact-method" href="https://infodius.in">
                <span>
                  <ArrowUpRight aria-hidden="true" />
                </span>
                <span>
                  <small>Website</small>
                  <strong>infodius.in</strong>
                </span>
                <ArrowUpRight aria-hidden="true" />
              </a>
              <div className="contact-academic">
                <span className="eyebrow">Academic enquiries</span>
                <p>Use the academic project form for student project enquiries.</p>
                <Link className="text-link" href="/academic-project-assistance">
                  View academic project support <ArrowUpRight aria-hidden="true" />
                </Link>
              </div>
              <div className="social-links">
                <span className="eyebrow">Connect with Infodius</span>
                <div>
                  {SOCIAL_LINKS.map(({ label, href }) => (
                    <a key={label} href={href} target="_blank" rel="noopener noreferrer">
                      {label}
                      <ArrowUpRight aria-hidden="true" />
                    </a>
                  ))}
                </div>
              </div>
            </aside>
          </div>
        </section>
      </main>
    </SiteLayout>
  )
}
