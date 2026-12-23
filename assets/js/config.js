/**
 * Infodius deployment configuration. Everything here is public: never add secrets.
 *
 * Until academicFormUrl / corporateFormEndpoint are set, enquiries open as a
 * pre-filled WhatsApp message to whatsappNumber, so no lead is silently lost.
 */
window.INFODIUS_CONFIG = Object.freeze({
  contactEmail: "info@infodius.in",
  whatsappNumber: "918081375988",   // country code + number, digits only
  academicFormUrl: "https://docs.google.com/forms/d/e/1FAIpQLSces_GMlJR5pBd0cANkG4KOQX6BxPcdcZQd6anaKMotDRawdA/viewform",              // official Google Form (https://...)
  corporateFormEndpoint: "",        // HTTPS endpoint accepting a JSON POST
  socialProfiles: {
    linkedin: "https://www.linkedin.com/company/infodius",
    instagram: "https://www.instagram.com/infodius",
    youtube: "https://www.youtube.com/@infodius"
  }
});
