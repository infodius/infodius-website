'use client'

import { useState, type FormEvent } from 'react'
import { ArrowUpRight } from 'lucide-react'

const serviceOptions = [
  'Web Development & Design',
  'Mobile App Development',
  'Custom Software Development',
  'AI & Machine Learning',
  'Generative AI & Automation',
  'Cloud & DevOps',
  'Cybersecurity',
  'IAM & IGA',
  'Enterprise IT Solutions',
  'Data Engineering',
  'IT Consulting',
  'Quality Assurance',
  'Managed Services',
  'Other',
]

const budgetOptions = [
  'Under ₹1 lakh',
  '₹1 lakh – ₹5 lakh',
  '₹5 lakh – ₹15 lakh',
  '₹15 lakh+',
  'To be discussed',
]

export function ContactForm() {
  const [status, setStatus] = useState('')

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()

    const formData = new FormData(event.currentTarget)
    const message = [
      'Corporate enquiry for Infodius',
      `Name: ${formData.get('name')}`,
      `Work email: ${formData.get('email')}`,
      `Phone: ${formData.get('phone') || 'Not provided'}`,
      `Company: ${formData.get('company') || 'Not provided'}`,
      `Service: ${formData.get('service')}`,
      `Budget: ${formData.get('budget') || 'Not provided'}`,
      `Project details: ${formData.get('description')}`,
    ].join('\n')
    const whatsappUrl = new URL('https://wa.me/918765432109')
    whatsappUrl.searchParams.set('text', message)

    // The user reviews and sends this draft in WhatsApp; the site never sends it silently.
    const whatsappWindow = window.open(whatsappUrl.toString(), '_blank')

    if (whatsappWindow) {
      whatsappWindow.opener = null
      setStatus('Review your message in WhatsApp, then press Send to complete your enquiry.')
      return
    }

    setStatus('Allow pop-ups in your browser to continue in WhatsApp.')
  }

  return (
    <form onSubmit={handleSubmit}>
      <div className="form-grid">
        <label>
          Full name
          <input name="name" autoComplete="name" required />
        </label>
        <label>
          Work email
          <input name="email" type="email" autoComplete="email" required />
        </label>
        <label>
          Phone number
          <input name="phone" type="tel" autoComplete="tel" />
        </label>
        <label>
          Company name
          <input name="company" autoComplete="organization" />
        </label>
        <label>
          Service of interest
          <select name="service" defaultValue="" required>
            <option value="" disabled>
              Select a service
            </option>
            {serviceOptions.map((service) => (
              <option key={service}>{service}</option>
            ))}
          </select>
        </label>
        <label>
          Project budget <span className="optional">(optional)</span>
          <select name="budget" defaultValue="">
            <option value="">Select a range</option>
            {budgetOptions.map((budget) => (
              <option key={budget}>{budget}</option>
            ))}
          </select>
        </label>
        <label className="form-wide">
          Project description
          <textarea name="description" rows={5} required />
        </label>
      </div>
      <button className="button button-primary" type="submit">
        Continue in WhatsApp <ArrowUpRight aria-hidden="true" />
      </button>
      <p className="form-status" role="status" aria-live="polite">
        {status}
      </p>
    </form>
  )
}
