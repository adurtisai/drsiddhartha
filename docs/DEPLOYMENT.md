# Deployment

The complete Next.js project is in application. No GitHub or Vercel account has been connected or verified in this environment. There is no configured Git remote, and no public deployment or domain assignment has been performed.

## Local preview on this machine

The project includes an ignored portable Node 24 LTS runtime. From PowerShell:

```powershell
cd D:\Annaya-web\application
.\run-local.ps1 dev
```

Open http://localhost:3000. To preview a production build:

```powershell
.\run-local.ps1 build
.\run-local.ps1 start
```

On another machine, install Node 24 LTS, then use npm ci and npm run dev. Portable tools, node_modules and .next are local conveniences, not source deliverables to upload.

## GitHub upload

A new local Git repository is initialized on main inside application; the original drsiddhartha directory is untouched. Review the source and content approvals before publishing. Create a repository named drsiddhartha in the intended GitHub account, then use its verified URL:

```bash
cd application
npm ci
npm run lint
npm run build
npm run typecheck
git status --short
git add .
git commit -m "Build doctor website with medical teal design"
git remote add origin https://github.com/YOUR_VERIFIED_ACCOUNT/drsiddhartha.git
git push -u origin main
```

Replace YOUR_VERIFIED_ACCOUNT; do not push to an unknown remote. No token or credential belongs in the source. If an organization requires a private repository, create it with the appropriate visibility. The original DOCX is outside the repository and *.docx is ignored as an additional safeguard.

If this application is instead committed in a larger parent repository, set Vercel Root Directory to application and adapt the CI workflow working-directory and npm cache path accordingly. For the standalone repository above, use the repository root.

## Vercel import

1. Sign into the intended Vercel account and connect the verified GitHub account.
2. Import the drsiddhartha repository.
3. Set project name to drsiddhartha and Framework Preset to Next.js.
4. Set Root Directory to the repository root (the contents of this application directory).
5. Use Node.js 24.x, Install Command npm ci, Build Command npm run build, and the default Next.js output directory. Do not set a static export output.
6. Production branch: main. No secret environment variables are required.
7. Set NEXT_PUBLIC_SITE_URL to the actual assigned origin. Initially keep NEXT_PUBLIC_SITE_APPROVED=false.
8. Deploy and verify the returned deployment URL before describing it as live.
9. Request drsiddhartha.vercel.app under Settings → Domains if available. This hostname is a target only; availability and ownership have not been verified here. If a different hostname is assigned, update NEXT_PUBLIC_SITE_URL and redeploy so canonicals and the sitemap match.
10. Confirm all routes, image optimization, search, mobile navigation, email/phone links, robots.txt and sitemap.xml on the deployment.

Optional CLI flow, only after authenticating and confirming the correct account:

```bash
npx vercel login
npx vercel whoami
npx vercel link
npx vercel deploy
# Review the preview URL and project settings, then deploy production:
npx vercel deploy --prod
```

Do not commit .vercel or credentials. No custom server or database is required.

## Before public indexing

Complete docs/CONTENT_REVIEW.md. Verify the temporary phone/email, clinical statements, current affiliations, service availability, photo rights and professional-conduct review. Update review-status labels after actual clinical approval. Set NEXT_PUBLIC_SITE_APPROVED=true only after approvals, then rebuild/redeploy. This permits indexing through metadata, headers and robots.txt. Keep the flag false for an unreviewed preview.

## Updates

Edit src/config/site.ts to change phone, phoneHref, email and location. Update phoneHref with the matching tel URI. WhatsApp is disabled until confirmed. No exact schedule or hospital address is currently published.

Edit src/data/doctor.ts for biography, qualifications and hospital associations. Edit src/data/procedures.ts for service content and availability; edit src/data/services.ts for categories and shared clinical context. Rebuild after changes.

For a custom domain, add it in Vercel Settings → Domains, follow Vercel’s current DNS instructions with your DNS provider, verify HTTPS, set NEXT_PUBLIC_SITE_URL to the final origin and redeploy. Redirect alternate domains through Vercel. Check canonical URLs and sitemap after the change.

A secure appointment backend or verified hospital booking integration can be added later. The current mailto workflow does not collect health records or create appointments.
