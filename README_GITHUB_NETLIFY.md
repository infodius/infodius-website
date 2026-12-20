# Move the site to GitHub and deploy with Netlify

This guide covers publishing a local copy of the Infodius repository to GitHub and connecting that repository to Netlify. The project is a Next.js 16 app at the repository root.

## 1. Create a GitHub repository

Create a new empty repository in GitHub. Do not initialize it with a README, license or `.gitignore`; this project already contains those files. Choose private or public visibility according to your organization’s requirements.

From a local clone of this repository, inspect the current branch and remotes:

```bash
git status --short --branch
git remote -v
```

Add the GitHub repository as a second remote. Replace the URL with the one shown by GitHub:

```bash
git remote add github https://github.com/OWNER/REPOSITORY.git
git push -u github HEAD
```

This pushes the checked-out branch. To push another branch, check it out locally and run `git push -u github BRANCH_NAME`. If you want GitHub to use `main` as its default branch, push `main` and set it as the default branch in the GitHub repository settings. Review the target repository before pushing if it already contains commits; do not overwrite existing work.

If you use v0 to maintain the project, connect the GitHub repository through the project’s GitHub settings rather than trying to change remotes from the hosted preview.

## 2. Connect the repository to Netlify

1. Sign in to Netlify and choose **Add new project** / **Import an existing project**.
2. Connect your GitHub account and authorize access to the repository.
3. Select the Infodius repository and the branch to deploy. Choose the production branch intentionally; other branches can be enabled for deploy previews.
4. Set the base directory to the repository root. This project is not a monorepo.
5. Allow Netlify to detect Next.js and pnpm from the repository. Netlify’s OpenNext adapter supports Next.js App Router and configures the runtime automatically; do not add or pin a legacy Next.js adapter.
6. Review the detected build settings before deploying. If Netlify asks for manual values, use `pnpm build` as the build command. Let Netlify manage the Next.js publish output; if a publish directory is required, use `.next` rather than a static export directory.
7. Start the first deploy. Future pushes to the connected branch trigger new deploys, and other branches can produce deploy previews.

Official references:

- [Next.js on Netlify](https://docs.netlify.com/frameworks/next-js/overview/)
- [Add a project from a Git repository](https://docs.netlify.com/welcome/add-new-site/)
- [Build configuration](https://docs.netlify.com/build/configure-builds/overview/)

## 3. Configure runtime details

- The repository includes `.nvmrc` with the Node.js major version used by the project. Keep Netlify’s Node.js version aligned with it if you override the detected version.
- Netlify detects pnpm from `pnpm-lock.yaml` and the `packageManager` field in `package.json`. Keep both files committed and in sync.
- No deployment secrets are required by the current application. If a future integration requires credentials, add them in Netlify’s site environment-variable settings; do not commit secrets to Git.
- The academic enquiry destination is centralized as `ACADEMIC_ENQUIRY_FORM_URL` in `lib/routing.ts`. Update it to the actual Google Form URL when available.
- Social profile URLs are centralized as `SOCIAL_LINKS` in `lib/routing.ts`.

## 4. Add the production domain

After confirming the Netlify deploy works, add `infodius.in` in the Netlify domain settings. Apply the DNS records Netlify provides at the domain’s DNS host, then wait for Netlify to verify the domain and issue its TLS certificate. Do not change the current DNS records until you are ready to move production traffic.

## 5. Troubleshooting

- Run `pnpm install --frozen-lockfile`, `pnpm exec tsc --noEmit` and `pnpm build` locally to isolate dependency, type or build errors.
- Confirm Netlify is using the repository root as the base directory and the intended production branch.
- Check the deploy log for the first failing command. Do not add static export settings to this app; it uses the Next.js server runtime for CMS-backed service pages.
- If the deploy requires a different Node.js version, update `.nvmrc` and align the Netlify runtime setting before redeploying.
