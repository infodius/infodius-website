import Image from 'next/image'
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
  Layers3,
  Network,
  ShieldCheck,
  Workflow,
} from 'lucide-react'

const groups = [
  {
    icon: Code2,
    title: 'Software development',
    description:
      'Web and mobile applications, custom software, APIs, e-commerce and product design.',
    tags: ['Web & mobile', 'Custom software', 'APIs'],
    href: '/services/software-engineering',
  },
  {
    icon: BrainCircuit,
    title: 'AI and automation',
    description:
      'Machine learning, generative AI and workflow automation for defined business requirements.',
    tags: ['Machine learning', 'Generative AI', 'Workflow automation'],
    href: '/services/ai-automation',
  },
  {
    icon: Cloud,
    title: 'Cloud and infrastructure',
    description: 'Cloud architecture, migration, DevOps, networking and database management.',
    tags: ['Cloud migration', 'DevOps', 'Databases'],
    href: '/services/cloud-infrastructure',
  },
  {
    icon: Fingerprint,
    title: 'Cybersecurity and identity',
    description:
      'Security assessments, identity and access management, governance and privileged access.',
    tags: ['IAM & IGA', 'PAM', 'Security reviews'],
    href: '/services/cybersecurity-identity',
  },
  {
    icon: Database,
    title: 'Data and enterprise IT',
    description:
      'Data engineering, systems integration, application modernization, QA and IT support.',
    tags: ['Data engineering', 'Integration', 'IT support'],
    href: '/services/data-enterprise',
  },
  {
    icon: GraduationCap,
    title: 'Academic project guidance',
    description:
      'Technical guidance for project planning, implementation, documentation and presentation.',
    tags: ['Project planning', 'Documentation', 'Viva preparation'],
    href: '/academic-project-assistance',
    student: true,
  },
]
const solutions = [
  [
    'Software development',
    'Web, mobile and enterprise applications for customers and staff.',
    Code2,
  ],
  [
    'Enterprise systems',
    'Review and improve applications, workflows and supporting technology.',
    Layers3,
  ],
  [
    'Identity and access',
    'Manage user access, privileged accounts and governance requirements.',
    ShieldCheck,
  ],
  ['Cloud services', 'Plan cloud adoption, migration and infrastructure management.', Cloud],
  [
    'AI and automation',
    'Apply AI and workflow automation to clearly scoped business tasks.',
    Workflow,
  ],
  [
    'Systems integration',
    'Connect applications and data through maintainable interfaces.',
    Network,
  ],
]
const benefits = [
  ['Requirements', 'Document objectives, users, existing systems and deliverables.'],
  ['Technical planning', 'Select platforms and define a documented implementation plan.'],
  ['Security review', 'Include security and access requirements in design and testing.'],
  ['Documentation', 'Provide handover materials for ongoing operations.'],
  ['Project milestones', 'Review progress against agreed dates and deliverables.'],
  ['Communication', 'Share status, decisions and risks with stakeholders.'],
]
const process = ['Requirements', 'Planning', 'Design', 'Development', 'Deployment', 'Support']

export function Hero() {
  return (
    <section className="hero">
      <div className="container hero-grid">
        <div className="hero-copy">
          <span className="eyebrow">
            <span className="status-dot" /> SOFTWARE · CLOUD · SECURITY
          </span>
          <h1> Software and IT services for business operations.</h1>
          <p>
            Infodius develops applications and provides cloud infrastructure, AI, cybersecurity,
            identity management and enterprise IT services. Work is scoped to each organization’s
            requirements.
          </p>
          <div className="hero-actions">
            <Link className="button button-primary" href="/#services">
              View services <ArrowRight aria-hidden="true" />
            </Link>
            <Link className="button button-outline" href="/contact#contact">
              Contact our team <ArrowUpRight aria-hidden="true" />
            </Link>
          </div>
        </div>

        <figure className="hero-artwork">
          <Image
            src="/infodius-hero-illustration.png"
            alt="Isometric illustration of software interfaces, code and access controls connected in a business application workflow."
            width={1536}
            height={1024}
            priority
            sizes="(max-width: 760px) 100vw, (max-width: 1200px) 50vw, 560px"
          />
        </figure>
      </div>
    </section>
  )
}

export function ServicesSection() {
  return (
    <section className="section" id="services">
      <div className="container">
        <div className="section-heading">
          <div>
            <span className="eyebrow">Services</span>
            <h2>Software and IT services for businesses.</h2>
          </div>
          <p>
            Services include software development, AI and workflow automation, cloud and DevOps,
            cybersecurity, data engineering and IT support.
          </p>
        </div>
        <div className="service-grid">
          {groups.map(({ icon: Icon, title, description, tags, href, student }) => (
            <article className={`service-card${student ? ' student-card' : ''}`} key={title}>
              <div className="service-top">
                <span className="icon-box">
                  <Icon aria-hidden="true" />
                </span>
                {student && <span className="pill">For students</span>}
              </div>
              <h3>{title}</h3>
              <p>{description}</p>
              <div className="tag-list">
                {tags.map((tag) => (
                  <span key={tag}>{tag}</span>
                ))}
              </div>
              <Link className="text-link" href={href ?? '/services/software-engineering'}>
                {student ? 'View project guidance' : 'View service details'}{' '}
                <ArrowUpRight aria-hidden="true" />
              </Link>
            </article>
          ))}
        </div>
        <div className="section-end">
          <Link className="button button-outline" href="/services">
            All services <ArrowRight aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  )
}

export function SolutionsSection() {
  return (
    <section className="section section-muted" id="solutions">
      <div className="container">
        <div className="section-heading">
          <div>
            <span className="eyebrow">Business solutions</span>
            <h2>Solutions for defined business needs.</h2>
          </div>
          <p>
            We combine software, infrastructure, security and data capabilities to address
            operational and technical requirements.
          </p>
        </div>
        <div className="solution-grid">
          {solutions.map(([title, description, Icon]) => (
            <article className="solution-item" key={title as string}>
              <span className="icon-box">
                <Icon aria-hidden="true" />
              </span>
              <div>
                <h3>{title as string}</h3>
                <p>{description as string}</p>
              </div>
              <ArrowUpRight className="solution-arrow" aria-hidden="true" />
            </article>
          ))}
        </div>
        <div className="section-end">
          <Link className="text-link" href="/contact">
            Contact our team <ArrowRight aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  )
}

export function WhySection() {
  return (
    <section className="section">
      <div className="container">
        <div className="section-heading">
          <div>
            <span className="eyebrow">Delivery standards</span>
            <h2>Project delivery and support.</h2>
          </div>
          <p>
            Scope, responsibilities, security requirements and support arrangements are agreed
            before work begins.
          </p>
        </div>
        <div className="benefit-grid">
          {benefits.map(([title, text], index) => (
            <article className="benefit" key={title}>
              <span className="benefit-index">0{index + 1}</span>
              <h3>{title}</h3>
              <p>{text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

export function ProcessSection() {
  return (
    <section className="section section-muted">
      <div className="container">
        <div className="section-heading">
          <div>
            <span className="eyebrow">Project delivery</span>
            <h2>Our delivery process.</h2>
          </div>
          <p>
            The process covers requirements, planning, design, development, deployment and support.
          </p>
        </div>
        <div className="process-grid">
          {process.map((step, i) => (
            <article className="process-step" key={step}>
              <span className="process-number">0{i + 1}</span>
              <h3>{step}</h3>
              <p>
                {
                  [
                    'Confirm business goals, users, existing systems and constraints.',
                    'Agree on project scope, responsibilities, milestones and technology.',
                    'Prepare detailed requirements and technical specifications.',
                    'Develop, integrate and test the agreed solution.',
                    'Deploy the solution and complete the handover.',
                    'Provide maintenance and support as agreed.',
                  ][i]
                }
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

export function AcademicFeature() {
  return (
    <section className="section academic-section">
      <div className="container academic-feature">
        <div className="academic-feature-copy">
          <span className="eyebrow">Academic project guidance</span>
          <span className="academic-mantra">
            Planning · Development · Documentation · Presentation
          </span>
          <h2>Support for final-year projects.</h2>
          <p>
            Guidance for project selection, development, documentation, deployment and viva
            preparation. Students receive support to understand and present their work.
          </p>
          <Link className="button button-primary" href="/academic-project-assistance#packages">
            View project packages <ArrowRight aria-hidden="true" />
          </Link>
        </div>
        <div className="academic-checklist">
          {[
            'Project implementation',
            'Source code and database',
            'Synopsis and report',
            'Deployment support',
            'Technical explanation and viva',
          ].map((item, i) => (
            <div key={item}>
              <span className="check-number">0{i + 1}</span>
              <span>{item}</span>
              <ArrowUpRight aria-hidden="true" />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export function ContactBanner() {
  return (
    <section className="contact-banner">
      <div className="container banner-inner">
        <div>
          <span className="eyebrow">Contact Infodius</span>
          <h2>Discuss a technology requirement.</h2>
          <p>
            Contact our team to discuss software, cloud, security or enterprise IT requirements.
          </p>
        </div>
        <div className="banner-actions">
          <Link className="button button-light" href="/contact">
            Contact the team <ArrowUpRight aria-hidden="true" />
          </Link>
          <Link className="banner-link" href="/services">
            View services <ArrowRight aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  )
}
