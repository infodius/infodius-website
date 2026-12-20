# Contributing

Thank you for helping maintain the Infodius website. Keep changes scoped, accessible and consistent with the existing corporate brand and content standards.

## Development setup

1. Install Node.js 24 and pnpm 12.3.4.
2. Install dependencies with `pnpm install --frozen-lockfile`.
3. Start the website with `pnpm dev`.
4. When editing CMS-managed services, start the editor with `pnpm exec v0-cms start --no-open --port 3030`.

## Before submitting a change

Run the checks relevant to your change:

```bash
pnpm exec tsc --noEmit
pnpm build
```

The repository does not currently define a separate automated test or lint command. If you add one, document it here and in the README.

For visual changes, check the homepage, affected routes, and mobile layout. For navigation or enquiry changes, verify the destination and preserve the separation between corporate enquiries and academic enquiries.

## Content standards

- Use concise, factual, professional language.
- Avoid unsupported claims about clients, results, certifications, awards or company history.
- Keep service content in `.v0-cms/services/` and follow the schema in `v0-cms.config.ts`.
- Preserve the official brand assets and the established navy, blue, cyan and neutral palette.
- Keep academic package browsing on the packages section; route academic enquiries through the shared `ACADEMIC_ENQUIRY_FORM_URL` in `lib/routing.ts`.
- Keep profile and enquiry destinations centralized in `lib/routing.ts`.

## Pull requests

- Use a focused branch and a descriptive commit message.
- Include a concise summary of the change and the checks you ran.
- Include screenshots for visible layout changes and note any required content or environment configuration.
