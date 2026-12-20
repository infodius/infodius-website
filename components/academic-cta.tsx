import { ArrowUpRight } from 'lucide-react'
import { ACADEMIC_ENQUIRY_FORM_URL } from '@/lib/routing'

export function AcademicCTA({
  children,
  className = 'button button-primary',
}: {
  children: React.ReactNode
  className?: string
}) {
  return (
    <a
      className={className}
      href={ACADEMIC_ENQUIRY_FORM_URL}
      target="_blank"
      rel="noopener noreferrer"
    >
      {children} <ArrowUpRight aria-hidden="true" />
    </a>
  )
}
