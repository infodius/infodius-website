# Contributing

Thank you for helping maintain the Infodius website. This repository is a static site built with HTML, CSS and vanilla JavaScript. It has no framework router, TypeScript, package manager or build process.

## Making changes

- Edit the standalone HTML file for the page you are changing.
- Keep shared styles and design tokens in `styles.css`.
- Keep the enquiry destination and business WhatsApp number in `assets/site.js`; keep footer social links consistent across pages.
- Keep service detail pages in `service-details/` and update links from `services.html` when adding or renaming a page.
- Use relative links between local HTML files so the site can be hosted from a subdirectory.
- Use semantic HTML, meaningful image alternative text, visible focus styles and keyboard-accessible controls.
- Keep copy concise, factual and professional. Do not add unsupported client, result, certification or company-history claims.
- Preserve the Infodius logo and mark without changing their proportions, colors or background.

## Review checklist

Before submitting a change:

1. Open the affected HTML page and follow each changed link.
2. Review the page at desktop and mobile widths.
3. Check browser console errors and confirm assets load from `assets/`.
4. Confirm corporate enquiry messages remain user-reviewed in WhatsApp and academic links use the shared destination.
5. Review the diff for accidental generated files, credentials or unrelated changes.

There are no build or test scripts in this repository. The site can be previewed directly as static files or published by a static host.

## Pull requests

Use a focused branch and descriptive commit message. Summarize what changed, the pages reviewed, and any remaining configuration requirement.
