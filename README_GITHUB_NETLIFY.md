# Publish the static site with GitHub and Netlify

This project is plain HTML, CSS and JavaScript. It does not require Next.js, TypeScript, Node.js, a package manager or a build command.

## 1. Create a GitHub repository

Create a new empty repository in GitHub. Do not initialize it with a README, license or `.gitignore`; this project already includes them. Choose private or public visibility according to your organization’s requirements.

From a local checkout, inspect the branch and existing remote before adding GitHub:

```bash
git status --short --branch
git remote -v
```

Add the new GitHub repository as a separate remote and push the branch you want to publish:

```bash
git remote add github https://github.com/OWNER/REPOSITORY.git
git push -u github HEAD
```

Replace the URL with the one shown by GitHub. This pushes the current branch only. To publish another branch, check it out and push it explicitly. If the target repository already contains commits, review and reconcile them first; do not overwrite existing work. Set the intended production branch as the GitHub default branch.

If you use v0 to maintain this project, connect the GitHub repository through the project’s GitHub settings.

## 2. Connect GitHub to Netlify

1. Sign in to Netlify and choose **Add new project** or **Import an existing project**.
2. Connect your GitHub account and authorize access to the repository.
3. Select the Infodius repository and the production branch. Enable deploy previews for other branches if desired.
4. Set the base directory to the repository root.
5. Leave the build command blank and set the publish directory to `.` (the repository root). This project has no build step.
6. Start the deploy. Subsequent pushes to the connected branch will publish automatically.

The included `_headers` file provides response headers on Netlify. The site uses relative links and assets, so the same files can also be hosted by other static hosts.

## 3. Add the production domain

After confirming the Netlify deploy works, add `infodius.in` in the Netlify domain settings. Apply the DNS records Netlify provides at the domain’s DNS host. Wait for Netlify to verify the domain and issue its TLS certificate before moving production traffic.

## 4. Update site settings

Edit `assets/site.js` to set the actual academic Google Form URL and business WhatsApp number. Social profile links are in each HTML footer. Do not put private credentials in client-side files; static website code is public.

## Official references

- [Netlify: add a site from a Git repository](https://docs.netlify.com/welcome/add-new-site/)
- [Netlify build configuration](https://docs.netlify.com/build/configure-builds/overview/)
- [Netlify static site deployment](https://docs.netlify.com/site-deploys/create-deploys/)
