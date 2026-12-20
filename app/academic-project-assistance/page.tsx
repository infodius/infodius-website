import type { Metadata } from 'next'
import Link from 'next/link'
import {
  ArrowRight,
  BookOpenCheck,
  Check,
  CloudUpload,
  Code2,
  Database,
  FileText,
  GraduationCap,
  Lightbulb,
  ShieldCheck,
} from 'lucide-react'
import { AcademicCTA } from '@/components/academic-cta'
import { PageIntro } from '@/components/site-shell'
import { SiteLayout } from '@/components/site-layout'

export const metadata: Metadata = {
  title: 'Academic Project Assistance | Infodius',
  description:
    'Academic project guidance, implementation, documentation, deployment and viva preparation for final-year students.',
  alternates: { canonical: 'https://infodius.in/academic-project-assistance' },
  openGraph: {
    title: 'Academic Project Assistance | Infodius',
    description:
      'Technical guidance for final-year projects, from planning and implementation through documentation and presentation.',
    url: 'https://infodius.in/academic-project-assistance',
    siteName: 'Infodius',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Academic Project Assistance | Infodius',
    description: 'Academic project guidance from Infodius.',
  },
}
const benefits = [
  [
    Code2,
    'Working project',
    'A working implementation based on the agreed project scope and requirements.',
  ],
  [
    Database,
    'Complete source code',
    'Source code, database files and setup instructions for your project.',
  ],
  [FileText, 'Project report & synopsis', 'Support preparing the project synopsis and report.'],
  [
    CloudUpload,
    'Deployment assistance',
    'Help configuring the project and deploying it to an agreed environment.',
  ],
  [
    BookOpenCheck,
    'Explanation & viva',
    'Review the project structure and prepare for your viva presentation.',
  ],
] as const
const domains = [
  'Artificial intelligence',
  'Machine learning',
  'Generative AI',
  'Web development',
  'Mobile applications',
  'Cloud computing',
  'Cybersecurity',
  'Data science',
  'Internet of Things',
  'Blockchain',
  'Full-stack development',
  'Database systems',
]
// Package browsing stays on this page; only enquiry actions use the shared Google Forms destination.
const packages = [
  {
    name: 'Essential',
    price: '₹1,499',
    description: 'Source code, database files and setup assistance for a defined project.',
    items: [
      'Project source code',
      'Database files',
      'Project setup guide',
      'Installation instructions',
      'Configuration assistance',
      'Basic technical support',
    ],
  },
  {
    name: 'Plus',
    price: '₹2,999',
    description: 'A working project with source code and project documentation.',
    items: [
      'Complete working project',
      'Full source code',
      'Database files',
      'Project setup & configuration',
      'Project synopsis',
      'Complete project report',
    ],
  },
  {
    name: 'Complete',
    price: '₹4,499',
    description: 'Implementation, documentation, deployment assistance and viva preparation.',
    items: [
      'Everything in Plus',
      'Live project deployment',
      'Detailed project explanation',
      'Source code walkthrough',
      'Viva preparation',
      'Mock viva session',
    ],
    featured: true,
  },
]
const steps = [
  'Submit project requirements',
  'Review project scope',
  'Confirm package and fee',
  'Complete agreed work',
  'Prepare documentation and presentation',
]
const questions = [
  [
    'What types of projects do you support?',
    'Support is available for software, AI, web and mobile applications, cloud, cybersecurity, data science, IoT, blockchain and database projects.',
  ],
  [
    'Can I request a customized project?',
    'Yes. Scope and deliverables are agreed after reviewing your project brief and academic requirements.',
  ],
  [
    'Will I receive the complete source code?',
    'The Plus and Complete packages list source code as an inclusion. Final deliverables are confirmed with the project scope.',
  ],
  [
    'Do you provide documentation?',
    'Synopsis and project report support are included in the Plus and Complete packages.',
  ],
  [
    'Can you help with deployment?',
    'Deployment assistance is listed in the Complete package. The target platform is agreed during project scoping.',
  ],
  [
    'Do you provide viva preparation?',
    'The Complete package includes project explanation, viva preparation and a mock viva session.',
  ],
  [
    'How is the final price determined?',
    'Prices are starting rates. Final fees depend on the project scope, technical requirements and agreed deliverables.',
  ],
  [
    'How can I get started?',
    'Submit your project requirements through the enquiry form. The team will review the scope and discuss suitable support.',
  ],
]

export default function AcademicPage() {
  return (
    <SiteLayout>
      <main>
        <PageIntro
          eyebrow="Academic project guidance"
          title="Guidance for final-year projects."
          description="Technical guidance for planning, developing, documenting, deploying and presenting academic projects."
        />
        <div className="container academic-page">
          <div className="academic-hero-meta">
            <span>Plan</span>
            <i /> <span>Develop</span>
            <i /> <span>Document</span>
            <i /> <span>Present</span>
          </div>
          <div className="academic-hero-actions">
            <Link className="button button-primary" href="#packages">
              Explore our packages <ArrowRight aria-hidden="true" />
            </Link>
            <AcademicCTA className="button button-outline">Submit your project enquiry</AcademicCTA>
          </div>
          <section className="academic-subsection" id="support">
            <div className="section-heading">
              <div>
                <span className="eyebrow">Project support</span>
                <h2>Support throughout the project.</h2>
              </div>
              <p>
                Technical assistance for planning, implementation, documentation, deployment and
                presentation.
              </p>
            </div>
            <div className="academic-benefit-grid">
              {benefits.map(([Icon, title, text], i) => (
                <article className="academic-benefit" key={title}>
                  <span className="icon-box">
                    <Icon aria-hidden="true" />
                  </span>
                  <span className="micro-label">0{i + 1} / SUPPORT</span>
                  <h3>{title}</h3>
                  <p>{text}</p>
                </article>
              ))}
            </div>
          </section>
          <section className="academic-subsection domains-section" id="domains">
            <div className="section-heading">
              <div>
                <span className="eyebrow">Supported areas</span>
                <h2>Project subject areas.</h2>
              </div>
              <p>Project support is available across the following technical subject areas.</p>
            </div>
            <div className="domain-list">
              {domains.map((domain, i) => (
                <span key={domain}>
                  <i>{String(i + 1).padStart(2, '0')}</i>
                  {domain}
                  <ArrowRight aria-hidden="true" />
                </span>
              ))}
            </div>
          </section>
          <section className="academic-subsection" id="packages">
            <div className="section-heading">
              <div>
                <span className="eyebrow">Packages and starting rates</span>
                <h2>Project support packages.</h2>
              </div>
              <p>
                Packages show starting rates. Final scope and fees are confirmed after reviewing
                your project requirements.
              </p>
            </div>
            <div className="pricing-grid">
              {packages.map((pkg) => (
                <article
                  className={`pricing-card${pkg.featured ? ' pricing-featured' : ''}`}
                  key={pkg.name}
                >
                  <span className="micro-label">{pkg.name.toUpperCase()} PACKAGE</span>
                  <div className="price">
                    {pkg.price}
                    <span> starting at</span>
                  </div>
                  <p>{pkg.description}</p>
                  <ul>
                    {pkg.items.map((item) => (
                      <li key={item}>
                        <Check aria-hidden="true" />
                        {item}
                      </li>
                    ))}
                  </ul>
                  <AcademicCTA
                    className={pkg.featured ? 'button button-primary' : 'button button-outline'}
                  >
                    {pkg.name === 'Essential' ? 'Get started' : `Choose ${pkg.name}`}
                  </AcademicCTA>
                </article>
              ))}
            </div>
            <p className="pricing-disclaimer">
              Prices shown are starting rates. Final fees depend on the agreed scope and
              deliverables.
            </p>
          </section>
          <section className="academic-subsection">
            <div className="section-heading">
              <div>
                <span className="eyebrow">Project process</span>
                <h2>How project support works.</h2>
              </div>
              <p>
                The project proceeds through agreed stages, with scope and responsibilities
                confirmed in advance.
              </p>
            </div>
            <div className="academic-process">
              {steps.map((step, i) => (
                <div key={step}>
                  <span>0{i + 1}</span>
                  <strong>{step}</strong>
                </div>
              ))}
            </div>
            <div className="center-action">
              <AcademicCTA>Submit your project enquiry</AcademicCTA>
            </div>
          </section>
          <section className="academic-subsection faq-section" id="faq">
            <div className="section-heading">
              <div>
                <span className="eyebrow">Frequently asked questions</span>
                <h2>Questions and answers.</h2>
              </div>
              <p>Some things are best clarified before you begin.</p>
            </div>
            <div className="faq-list">
              {questions.map(([question, answer]) => (
                <details key={question}>
                  <summary>
                    {question}
                    <span aria-hidden="true">+</span>
                  </summary>
                  <p>{answer}</p>
                </details>
              ))}
            </div>
          </section>
          <section className="academic-final-cta">
            <div className="academic-final-copy">
              <span className="eyebrow">Project enquiry</span>
              <h2>Discuss your project requirements.</h2>
              <p>Share your project brief and the support you are seeking.</p>
              <div className="hero-actions">
                <AcademicCTA>Get project assistance</AcademicCTA>
                <AcademicCTA className="button button-outline">Submit your enquiry</AcademicCTA>
              </div>
            </div>
            <div className="integrity-note">
              <ShieldCheck aria-hidden="true" />
              <div>
                <strong>Academic integrity</strong>
                <p>
                  Guidance is intended to support learning and comply with institutional policies.
                  Students are responsible for following their institution&apos;s authorship,
                  collaboration and submission requirements.
                </p>
              </div>
            </div>
          </section>
        </div>
      </main>
    </SiteLayout>
  )
}
