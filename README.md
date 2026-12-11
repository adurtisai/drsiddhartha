# Dr. Siddhartha — Medical website

Complete Next.js application built from ../prompt.md. The user-requested application folder replaces the prompt’s suggested drsiddhartha project folder. The application/package name remains drsiddhartha.

Medical teal **#176B70** is the primary brand colour, complemented by navy, mint and a restrained gold accent. Lora headings and Inter text are hosted locally.

The site uses the supplied doctor photograph and a rewritten biography based on the private DOCX. The original input files remain untouched in ../drsiddhartha. The DOCX is not in this application or its public directory.

## Run

Prerequisite: Node.js 24 LTS and npm.

```bash
npm ci
npm run dev
# http://localhost:3000
```

For this workspace, Node is also available in ignored .tools. PowerShell helper:

```powershell
.\run-local.ps1 dev
```

Production and checks:

```bash
npm run lint
npm run build
npm run typecheck
npm run start
npx playwright install chromium
npm run test:e2e
```

Use run-local.ps1 with build, start, lint, typecheck or test:e2e to use the portable runtime. If port 3000 is occupied, stop the existing server before starting another. Next build generates route types used by typecheck; on a clean checkout run build first, as in CI.

## Included

- 94 content pages: 11 core pages, nine specialty pages, 62 unique procedure pages and 12 educational articles.
- 51 procedures from the supplied catalog plus 11 clearly separated additional educational procedures. Congenital hand differences is linked from two specialties and has one canonical page.
- Doctor biography, training timeline, distinct current and previous associations, and authentic photograph.
- Searchable procedure directory with common-language aliases, specialty filters and reconstructive/aesthetic filters.
- Desktop services menu, expandable mobile navigation, accessible search dialog and native FAQ accordions.
- Telephone, email, copy-contact buttons and optional enquiry preparation through the visitor’s email application. No backend submission, payment or false booking confirmation.
- Metadata, canonicals, social preview image, original DS icon, structured data, sitemap, robots and custom 404.
- Playwright functional/responsive checks with axe accessibility integration, screenshot capture and GitHub CI.

## Stack

Installed versions are recorded exactly in package-lock.json. Core installed versions: Next.js 16.5.1, React 19.3.1, TypeScript 6.0.3, Tailwind CSS 4.3.5, Lucide React 1.90.0, Playwright 1.66.0 and axe integration 4.14.1. Local runtime Node 24.24.0 / npm 11.21.3. No database or paid API is required. Animation libraries are intentionally omitted; CSS hover transitions respect reduced motion.

## Structure

```text
src/app/                 App Router pages, dynamic routes and SEO endpoints
src/components/          Layout, reusable sections, directory and contact interactions
src/config/site.ts       Contact information, origin, indexing and WhatsApp config
src/data/                Doctor, hospitals, specialties, procedures, resources and FAQs
src/lib/metadata.ts      Shared metadata helper
public/images/doctor/    Optimized supplied photograph and portrait crop
public/images/services/  Nine original schematic SVG illustrations
tests/                   Functional, accessibility and responsive tests
scripts/                 Optional asset regeneration
docs/                    Research, image permissions, review, test and deployment notes
.github/workflows/       Build, lint, typecheck and browser checks
```

## Edit content

- Contact details: src/config/site.ts. Change phone, phoneHref and email together. All contact buttons read this configuration. Do not enable WhatsApp without confirming the number supports it.
- Profile, qualifications and hospital roles: src/data/doctor.ts. Current affiliations use current:true; previous associations use current:false. Do not add dates without a source.
- Categories and shared care context: src/data/services.ts.
- Procedures: src/data/procedures.ts. Add an entry with a unique title, original summary, correct category and useful aliases. Add additional educational procedures to the educational array; keep confirmedService false unless availability is confirmed. Dynamic pages and sitemap update from the data. Avoid changing a slug without adding a redirect for an existing public URL.
- Patient guides and FAQs: src/data/resources.ts and src/data/faqs.ts. Record article references and actual review status.
- Images: replace the final assets with an approved photograph. Adjust crop coordinates in scripts/prepare-assets.mjs if regenerating from a different source. To regenerate with the supplied original: node scripts/prepare-assets.mjs ../drsiddhartha/6C1A0132.jpg. The input original is not needed to run or deploy the site. Do not copy private clinical images into public.
- Styling: src/app/globals.css. --teal is #176B70; bronze text is darker than the decorative gold to preserve contrast.

## Preview and content approval

The default is a pre-launch preview: noindex metadata, X-Robots-Tag and robots.txt disallow indexing. Temporary contact details and medical review status are visible. See docs/CONTENT_REVIEW.md before enabling NEXT_PUBLIC_SITE_APPROVED=true. This flag enables indexing; it does not automatically approve articles or remove their individual review notices.

There are no tracking cookies, analytics, appointment records or authentication. Hosting providers may retain technical logs. Enquiry fields remain on the visitor’s device until the visitor sends an email through their own application. No medical records are requested.

## Screenshots and validation

Screenshots are generated by the browser suite into docs/screenshots. See docs/TEST_REPORT.md for actual results and limitations.

![Homepage desktop](docs/screenshots/home-desktop.png)
![Homepage mobile](docs/screenshots/home-mobile.png)

## Deployment and troubleshooting

See docs/DEPLOYMENT.md for GitHub, Vercel and custom-domain steps. The target drsiddhartha.vercel.app has not been assigned or verified. No authenticated deployment account is configured.

If node/npm is unavailable, use the provided PowerShell helper here or install Node 24 LTS on another machine. If browser executables are missing, run npx playwright install chromium; local browser tools are stored in .tools/browsers on this workspace. If fonts fail to appear, run npm ci and rebuild; no external font service is used. For stale generated route types, rerun npm run build. If an email client does not open, the site provides direct phone and email links as alternatives. No message has been sent merely by pressing the enquiry button.

Research and source limitations: docs/REFERENCES.md. Image permissions and licences: docs/IMAGE_ATTRIBUTIONS.md. No public launch should be described as complete until medical, contact and publication approvals and deployment URL verification are done.
