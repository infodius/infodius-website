/** Footer year, academic enquiry links and social profile links. */
(() => {
  "use strict";
  const config = window.INFODIUS_CONFIG || {};
  const external = (link, href) => {
    link.href = href;
    link.target = "_blank";
    link.rel = "noopener noreferrer";
  };

  document.querySelectorAll("[data-current-year]").forEach((el) => {
    el.textContent = String(new Date().getFullYear());
  });

  document.querySelectorAll("[data-academic-cta]").forEach((link) => {
    if (config.academicFormUrl) {
      external(link, config.academicFormUrl);
    } else if (config.whatsappNumber) {
      const plan = link.dataset.plan ? ` (${link.dataset.plan} package)` : "";
      const text = `Hello Infodius, I have an academic project enquiry${plan}.`;
      external(link, `https://wa.me/${config.whatsappNumber}?text=${encodeURIComponent(text)}`);
    }
  });

  document.querySelectorAll("[data-social-profile]").forEach((link) => {
    const profile = config.socialProfiles?.[link.dataset.socialProfile] || "";
    link.hidden = !profile;
    if (profile) external(link, profile);
  });
})();
