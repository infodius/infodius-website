import { AcademicNotice, Footer, Header } from '@/components/site-shell'

export function SiteLayout({
  children,
  announcement = false,
}: {
  children: React.ReactNode
  announcement?: boolean
}) {
  return (
    <>
      <Header />
      {announcement && <AcademicNotice />}
      {children}
      <Footer />
    </>
  )
}
