import Image from 'next/image'
import Link from 'next/link'
import { ArrowRight, ArrowUpRight, GraduationCap, Menu } from 'lucide-react'
import { SOCIAL_LINKS } from '@/lib/routing'

// Each navigation destination lands on the primary section of its page.
const navigationLinks = [
  ['Home', '/'],
  ['Services', '/services#capabilities'],
  ['Solutions', '/solutions#solutions'],
  ['Industries', '/industries#industries'],
  ['Academic Projects', '/academic-project-assistance'],
  ['About Us', '/about#about'],
  ['Contact', '/contact#contact'],
] as const

export function Header() {
  return (
    <header className="site-header">
      <div className="container header-inner">
        <Link href="/" className="brand" aria-label="Infodius home">
          <Image src="/infodius-logo.png" alt="Infodius" width={340} height={104} priority />
        </Link>
        <nav className="desktop-nav" aria-label="Main navigation">
          {navigationLinks.map(([label, href]) => (
            <Link key={href} href={href}>
              {label}
            </Link>
          ))}
        </nav>
        <Link className="button button-primary header-cta" href="/contact#contact">
          Let&apos;s Talk <ArrowUpRight aria-hidden="true" />
        </Link>
        <details className="mobile-menu">
          <summary aria-label="Open navigation">
            <Menu aria-hidden="true" />
          </summary>
          <nav aria-label="Mobile navigation">
            {navigationLinks.map(([label, href]) => (
              <Link key={href} href={href}>
                {label}
              </Link>
            ))}
            <Link className="button button-primary" href="/contact#contact">
              Let&apos;s Talk
            </Link>
          </nav>
        </details>
      </div>
    </header>
  )
}

export function AcademicNotice() {
  return (
    <div className="container notice-wrap">
      <aside className="academic-ribbon" aria-label="Academic project guidance for students">
        <span className="ribbon-label">
          <GraduationCap aria-hidden="true" />
          For students
        </span>
        <p className="ribbon-message">
          <span>Student projects</span>
          <strong>Technical guidance from planning through presentation.</strong>
        </p>
        <div className="ribbon-actions">
          <Link className="ribbon-link" href="/academic-project-assistance#support">
            Project guidance <ArrowUpRight aria-hidden="true" />
          </Link>
          <Link
            className="ribbon-link ribbon-link-secondary"
            href="/academic-project-assistance#packages"
          >
            View packages <ArrowRight aria-hidden="true" />
          </Link>
        </div>
      </aside>
    </div>
  )
}

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-main">
          <div className="footer-brand">
            <Link href="/" aria-label="Infodius home">
              <Image src="/infodius-logo.png" alt="Infodius" width={280} height={86} />
            </Link>
            <p>Software development, cloud, cybersecurity and enterprise IT services.</p>
          </div>
          <div>
            <h2>Company</h2>
            <Link href="/about#about">About us</Link>
            <Link href="/services#capabilities">Our services</Link>
            <Link href="/solutions#solutions">Solutions</Link>
            <Link href="/industries#industries">Industries</Link>
            <Link href="/contact#contact">Contact</Link>
          </div>
          <div>
            <h2>Services</h2>
            <Link href="/services/software-engineering">Software engineering</Link>
            <Link href="/services/ai-automation">AI &amp; automation</Link>
            <Link href="/services/cloud-infrastructure">Cloud &amp; DevOps</Link>
            <Link href="/services/cybersecurity-identity">Cybersecurity</Link>
            <Link href="/services/cybersecurity-identity">IAM &amp; IGA</Link>
          </div>
          <div>
            <h2>Academic support</h2>
            <Link href="/academic-project-assistance">Academic project support</Link>
            <Link href="/academic-project-assistance#packages">Project packages</Link>
            <Link href="/academic-project-assistance#domains">Project domains</Link>
            <Link href="/academic-project-assistance#faq">FAQs</Link>
            <Link href="/contact#contact">Corporate enquiries</Link>
          </div>
          <div>
            <h2>Social channels</h2>
            {SOCIAL_LINKS.map(({ label, href }) => (
              <a key={label} href={href} target="_blank" rel="noopener noreferrer">
                {label}
              </a>
            ))}
          </div>
        </div>
        <div className="footer-bottom">
          <span>© 2026 Infodius. All rights reserved.</span>
          <span>Infodius | Software, cloud, cybersecurity and enterprise IT services.</span>
        </div>
      </div>
    </footer>
  )
}

export function PageIntro({
  eyebrow,
  title,
  description,
  id,
}: {
  eyebrow: string
  title: string
  description: string
  id?: string
}) {
  return (
    <section className="page-intro" id={id}>
      <div className="container">
        <span className="eyebrow">{eyebrow}</span>
        <h1>{title}</h1>
        <p>{description}</p>
      </div>
    </section>
  )
}
