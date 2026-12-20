# Infodius website

A responsive static website for Infodius, built with plain HTML, CSS and JavaScript. It has no framework router, TypeScript, package manager or build step. Pages are standalone `.html` files, and all navigation uses direct file links.

## Open and deploy

Open `index.html` in a browser or publish the project root with a static web host. There is no compile step. For GitHub and Netlify setup, see [README_GITHUB_NETLIFY.md](./README_GITHUB_NETLIFY.md).

## Pages

- `index.html` — Home, services overview, solutions, delivery process and academic support summary
- `services.html` — Services directory
- `service-details/` — Individual service pages
- `solutions.html` — Business technology solutions
- `industries.html` — Industries served
- `about.html` — About Infodius
- `contact.html` — Corporate enquiries
- `academic-project-assistance.html` — Student guidance, project areas, packages and FAQs

## Assets and source files

```text
assets/                    Official logo, mark, hero art and site JavaScript
service-details/           Static service detail pages
styles.css                 Site styles and brand tokens
index.html                 Homepage
robots.txt                 Static crawler rules
sitemap.xml                Static page index
```

The homepage art is a transparent illustration of software interfaces, code and access-control panels, not a photo of Infodius equipment or offices. Geist and Geist Mono load from Google Fonts, with system font fallbacks.

## Enquiries

- Corporate enquiries use the form on `contact.html`. The form opens a WhatsApp draft for the visitor to review and send.
- Academic enquiry links share one URL in `assets/site.js`.
- Package browsing links to `#packages` on the academic page and does not open the enquiry form.
- Social profile links live in the footer markup on each page; keep them consistent when updating profiles.

The academic enquiry URL currently points to the Google Forms homepage. Set it to the actual project enquiry form URL before using it to collect submissions.

## Editing

- Update the HTML page that owns the content.
- Edit shared typography, spacing and colors in `styles.css`.
- Edit the academic form URL and business WhatsApp number in `assets/site.js`; update social profile links in each page footer.
- Keep the official brand artwork in `assets/` and preserve its proportions and colors.

## License

This repository is proprietary. See [LICENSE](./LICENSE) for the usage terms.
