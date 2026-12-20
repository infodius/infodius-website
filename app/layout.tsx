import { Analytics } from '@vercel/analytics/next'
import { Geist, Geist_Mono } from 'next/font/google'
import type { Metadata, Viewport } from 'next'
import './globals.css'

const geist = Geist({ subsets: ['latin'], variable: '--geist-sans' })
const geistMono = Geist_Mono({ subsets: ['latin'], variable: '--geist-mono' })

export const metadata: Metadata = {
  metadataBase: new URL('https://infodius.in'),
  title: { default: 'Infodius | Software, Cloud and IT Services', template: '%s | Infodius' },
  description:
    'Infodius provides software development, AI and automation, cloud infrastructure, cybersecurity, identity management and enterprise IT services.',
  applicationName: 'Infodius',
  generator: 'Next.js',
  openGraph: {
    type: 'website',
    siteName: 'Infodius',
    locale: 'en_IN',
    title: 'Infodius | Software, Cloud and IT Services',
    description: 'Software, cloud, cybersecurity and IT services for organizations.',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Infodius | Software, Cloud and IT Services',
    description: 'Software, cloud, cybersecurity and IT services for organizations.',
  },
  icons: { icon: '/infodius-mark.png', apple: '/infodius-mark.png' },
}

export const viewport: Viewport = {
  themeColor: '#ffffff',
  colorScheme: 'light',
  width: 'device-width',
  initialScale: 1,
}

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  const organization = {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: 'Infodius',
    url: 'https://infodius.in',
    logo: 'https://infodius.in/infodius-logo.png',
    description:
      'Software development, AI, cloud infrastructure, cybersecurity and enterprise IT services.',
    telephone: '+91 87654 32109',
  }
  return (
    <html lang="en" className="bg-background" data-scroll-behavior="smooth">
      <body className={`${geist.variable} ${geistMono.variable} font-sans antialiased`}>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organization) }}
        />
        {children}
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
