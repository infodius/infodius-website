# Infodius corporate website

The official Infodius website for business technology services and academic project guidance. The project uses Next.js App Router, TypeScript, Tailwind CSS 4 and the v0 CMS package.

## Requirements

- Node.js 24 (see `.nvmrc`)
- pnpm 12.3.4 (declared in `package.json`)

## Run locally

```bash
corepack enable
pnpm install --frozen-lockfile
pnpm dev
```

Open `http://localhost:3000` for the website.

### Type-check and build

```bash
pnpm exec tsc --noEmit
pnpm build
```

Run the type-check separately: the Next.js build configuration currently skips TypeScript build errors.

## Content management

Service information is stored as Markdown in `.v0-cms/services/`. The `v0-cms.config.ts` file defines and validates the collection. Published entries appear on the Services page and their individual detail pages.

Start the content editor locally in a second terminal:

```bash
pnpm exec v0-cms start --no-open --port 3030
```

Open `http://localhost:3030` to edit service entries. Keep the Markdown files and their frontmatter in Git; the website reads the published content from these files.

## Main routes

- `/` — Home
- `/services` — Services directory
- `/services/[slug]` — Service detail pages
- `/solutions` — Business and technology solutions
- `/industries` — Industries
- `/about` — About Infodius
- `/contact` — Corporate enquiries
- `/academic-project-assistance` — Student project guidance and packages

## Enquiry routing

- Corporate enquiries go to `/contact`. The form prepares a message in WhatsApp for the visitor to review and send.
- Academic enquiry buttons share `ACADEMIC_ENQUIRY_FORM_URL` in `lib/routing.ts`.
- Package browsing links to the `#packages` section and does not open the enquiry form.
- Social profile URLs are maintained in `SOCIAL_LINKS` in `lib/routing.ts`.

Before accepting student enquiries, replace the current Google Forms homepage URL in `ACADEMIC_ENQUIRY_FORM_URL` with the actual project form URL.

## Project structure

```text
app/                         Next.js routes, metadata and global styles
components/                  Shared site, hero, navigation and contact components
lib/routing.ts               Central enquiry and social link configuration
lib/cms.ts                   v0 CMS instance
.v0-cms/services/            Editable service content
public/                      Official brand assets and transparent hero illustration
v0-cms.config.ts              CMS collection schema
```

## Deployment

The site can be deployed to Vercel or Netlify. For GitHub setup and Netlify deployment, follow [README_GITHUB_NETLIFY.md](./README_GITHUB_NETLIFY.md).

## License

This repository is proprietary. See [LICENSE](./LICENSE) for the usage terms.
