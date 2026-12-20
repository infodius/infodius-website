// Change the academic enquiry destination here; all student enquiry links use this URL.
const ACADEMIC_ENQUIRY_FORM_URL = 'https://forms.google.com/'
const BUSINESS_WHATSAPP_NUMBER = '918765432109'

document.querySelectorAll('[data-academic-enquiry]').forEach((link) => {
  link.href = ACADEMIC_ENQUIRY_FORM_URL
  link.target = '_blank'
  link.rel = 'noopener noreferrer'
})

document.querySelectorAll('[data-whatsapp-form]').forEach((form) => {
  form.addEventListener('submit', (event) => {
    event.preventDefault()

    if (!form.reportValidity()) return

    const formData = new FormData(form)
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
    const whatsappUrl = new URL(`https://wa.me/${BUSINESS_WHATSAPP_NUMBER}`)
    whatsappUrl.searchParams.set('text', message)

    // The visitor reviews and sends the message in WhatsApp; the site does not send it silently.
    const whatsappWindow = window.open(whatsappUrl.toString(), '_blank')
    const status = form.querySelector('[data-form-status]')

    if (whatsappWindow) {
      whatsappWindow.opener = null
      status.textContent =
        'Review your message in WhatsApp, then press Send to complete your enquiry.'
      return
    }

    status.textContent = 'Allow pop-ups in your browser to continue in WhatsApp.'
  })
})
