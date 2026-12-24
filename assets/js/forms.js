/**
 * Corporate enquiry form.
 * With an endpoint configured: JSON POST, success only on a 2xx response.
 * Without one: opens a pre-filled WhatsApp message for the visitor to send.
 */
(() => {
  "use strict";
  const form = document.querySelector("[data-corporate-form]");
  if (!form) return;

  const config = window.INFODIUS_CONFIG || {};
  const status = form.querySelector("[data-form-status]");
  const button = form.querySelector('button[type="submit"]');
  const help = form.querySelector("[data-form-help]");
  const viaWhatsApp = !config.corporateFormEndpoint;
  const label = viaWhatsApp ? "Continue on WhatsApp" : "Send enquiry";

  button.textContent = label;
  button.disabled = false;
  if (viaWhatsApp && help) {
    help.firstElementChild.textContent = "Your details open as a WhatsApp message for you to review and send. ";
  }

  // Pre-select the service when arriving from a "Discuss ..." link.
  const services = { software: "Software Engineering", ai: "AI and Automation", cloud: "Cloud and Infrastructure", identity: "Cybersecurity and Identity", data: "Data and Enterprise Technology", transformation: "Digital Transformation" };
  const requested = new URLSearchParams(window.location.search).get("service");
  if (Object.hasOwn(services, requested)) form.elements.serviceOfInterest.value = services[requested];

  const showStatus = (message, type = "warning") => {
    status.textContent = message;
    status.dataset.statusType = type;
    status.classList.add("is-visible");
  };

  const compose = (data) => [
    "Corporate enquiry",
    `Name: ${data.fullName}`,
    `Company: ${data.company}`,
    `Email: ${data.workEmail}`,
    `Phone: ${data.phone}`,
    `Service: ${data.serviceOfInterest}`,
    ...(data.projectBudget ? [`Budget: ${data.projectBudget}`] : []),
    "",
    data.projectDescription
  ].join("\n");

  const emailButton = form.querySelector("[data-email-enquiry]");
  if (emailButton && config.contactEmail && viaWhatsApp) {
    emailButton.hidden = false;
    emailButton.addEventListener("click", () => {
      if (!form.reportValidity()) return;
      const data = Object.fromEntries(new FormData(form).entries());
      const subject = encodeURIComponent(`Corporate enquiry from ${data.company}`);
      window.location.href = `mailto:${config.contactEmail}?subject=${subject}&body=${encodeURIComponent(compose(data))}`;
      showStatus(`Your email app should open with the message ready to send. If it does not, write to ${config.contactEmail}.`, "success");
    });
  }

  form.addEventListener("submit", async (event) => {
    event.preventDefault();
    if (!form.reportValidity()) return;

    const data = Object.fromEntries(new FormData(form).entries());
    if (data.website) return; // honeypot: only bots fill this field
    delete data.website;

    if (viaWhatsApp) {
      const url = `https://wa.me/${config.whatsappNumber}?text=${encodeURIComponent(compose(data))}`;
      window.open(url, "_blank", "noopener,noreferrer");
      showStatus("WhatsApp should now be open with your message. It is not sent until you press send there. If nothing opened, please call us.", "success");
      return;
    }

    button.disabled = true;
    button.textContent = "Sending…";
    status.classList.remove("is-visible");
    try {
      const response = await fetch(config.corporateFormEndpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json", "Accept": "application/json" },
        body: JSON.stringify(data),
        signal: AbortSignal.timeout ? AbortSignal.timeout(15000) : undefined
      });
      if (!response.ok) throw new Error(`Status ${response.status}`);
      form.reset();
      showStatus("Thank you. Your enquiry has been received.", "success");
    } catch (error) {
      showStatus("Your enquiry could not be sent. Please try again, or call or message us directly.");
    } finally {
      button.disabled = false;
      button.textContent = label;
    }
  });
})();
