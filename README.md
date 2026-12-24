# Infodius corporate website

Static website (HTML, CSS, vanilla JavaScript) for https://infodius.in. No build step or dependencies.

Copyright (c) 2026 Infodius. All rights reserved. See `LICENSE`.

## Preview locally

```bash
python3 -m http.server 8000
```

Open `http://localhost:8000`. Opening the files directly will not load the fonts.

## Configuration (`assets/js/config.js`)

| Setting | Behaviour |
| --- | --- |
| `whatsappNumber` | Destination for WhatsApp enquiries |
| `contactEmail` | Destination for "Send by email instead" |
| `academicFormUrl` | Empty: academic buttons open WhatsApp |
| `corporateFormEndpoint` | Empty: the form uses WhatsApp or email. Otherwise an HTTPS endpoint accepting a JSON POST with CORS enabled |
| `socialProfiles` | Social links; an empty value hides the icon |

Contact details also appear in the HTML and structured data. To change them, search all files.

## Careers

Roles are listed in `careers.html`, grouped by department. Each role is one `<details>` block: to close a role, delete its block. When adding one, copy a block and update the title, details and the subject and body of its `mailto:` link.

## Deploy with GitHub Pages

1. Create a repository and upload the contents of this folder to the root of the `main` branch.
2. Settings > Pages > Build and deployment: "Deploy from a branch", `main`, `/ (root)`.
3. Settings > Pages > Custom domain: `infodius.in` (the `CNAME` file holds the same value).
4. At your DNS provider, add these records. Leave existing MX and TXT records untouched, or email will stop working.

| Type | Name | Value |
| --- | --- | --- |
| A | @ | 185.199.108.153 |
| A | @ | 185.199.109.153 |
| A | @ | 185.199.110.153 |
| A | @ | 185.199.111.153 |
| CNAME | www | `<your-github-username>.github.io` |

5. After DNS resolves (up to 24 hours), enable "Enforce HTTPS".

The repository's files, including this one, are publicly served. GitHub Pages does not support custom HTTP headers, so the content security policy is set with a meta tag in each page.
