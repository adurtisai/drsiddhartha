# Test report

Date: 12 December 2026. Testing performed locally on Windows using the production Next.js server, Node 24.24.0 and Playwright Chromium 160.

## Final results

| Check                 | Actual result                                                                                                                                   |
| --------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------- |
| Clean npm ci          | Passed; 205 packages installed, 212 audited, zero reported vulnerabilities                                                                      |
| Dependency resolution | Passed with current ESLint 10 and directly configured Next.js, TypeScript and React Hooks plugins; no peer conflict in final clean installation |
| ESLint                | Passed with no errors or warnings                                                                                                               |
| Strict TypeScript     | Passed                                                                                                                                          |
| Production build      | Passed; 100 generated build entries including 94 content pages and framework/SEO routes                                                         |
| Production server     | Started successfully at http://127.0.0.1:3000                                                                                                   |
| Development server    | Started and served the homepage with HTTP 200 on port 3001; stopped after verification to keep one preview running                              |
| Final Playwright run  | 15 passed, 0 failed; duration 2.3 minutes                                                                                                       |
| WCAG automated checks | No axe WCAG 2 A/AA or 2.1 AA violations on 15 primary/representative pages, the expanded mobile menu and open search dialog                     |
| Responsive testing    | Passed at all six required viewport sizes                                                                                                       |
| Content route crawl   | All 94 pages HTTP 200; one H1, unique title, description and expected canonical on each                                                         |
| Internal links        | All discovered internal page links returned HTTP 200                                                                                            |
| Image checks          | No broken loaded images found in route crawl; screenshot pages explicitly decoded their images before capture                                   |
| Public deployment     | Not executed; no verified authenticated GitHub/Vercel account or remote configured                                                              |

## Functional coverage

The suite verifies desktop services navigation and its nine links, mobile menu and expandable services, dialog focus and Escape behaviour, search submission, common-language search aliases, specialty/type filters, empty state and reset, the educational-service distinction, keyboard-operated FAQs, contact URI formatting, contact copying, required name validation and email preparation. It verifies that the enquiry flow does not claim an appointment was booked. No email was sent by the tests.

All required page groups are present: homepage, doctor profile, specialty explanation, services directory, nine specialty categories, 62 unique procedure pages, 12 resources, FAQs, contact, consultation and three policy pages. Congenital hand differences is shared across two specialties using one canonical procedure route.

The metadata test covers sitemap.xml, robots.txt, sharing PNG, icon SVG, the custom HTTP 404, noindex metadata, reduced-motion CSS and an emergency notice on replantation information. The route crawler verifies canonical normalization, including Next.js normalization of the homepage’s trailing slash.

The responsive test visits six representative routes at each size: homepage, About Doctor, Department, Services, finger replantation and consultation. Sizes: 1920×1080, 1440×900, 1024×768, 768×1024, 390×844 and 360×800. No horizontal overflow or uncaught page exceptions were observed in those scenarios. The supplied doctor image rendered successfully at each size.

## Issues found and resolved

- Type errors in browser-test DOM image handling were fixed with HTMLImageElement types.
- Initial route assertion expected a homepage trailing slash; adjusted to Next.js canonical normalization.
- An ambiguous test label matched both the search dialog and directory textbox; replaced with a role-specific textbox selector.
- Decorative care-step numbers and resource numbers had insufficient contrast; foreground colours/opacity were corrected.
- A footer contact link inherited dark teal on navy; it now uses the readable footer foreground.
- Mobile hero line breaks were corrected to keep the ampersand separated from Confidence.
- The About Doctor portrait’s alignment was moved upward to avoid cutting the head in the desktop crop.
- The older complete Next lint preset brought plugins with ESLint 9 peer constraints. Replaced it with supported direct ESLint 10, Next.js, TypeScript and React Hooks configurations. Final npm ci and lint passed.

## Screenshot review

Captured and visually inspected desktop homepage, About Doctor, Department, Services and a procedure page, plus the mobile homepage. Reviewed image cropping, spacing, readable typography, service illustrations, navigation and responsive composition. Final captures are in docs/screenshots:

- home-desktop.png
- home-mobile.png
- about-desktop.png
- department-desktop.png
- services-desktop.png
- procedure-desktop.png

## Limits and remaining checks

- Lighthouse/Core Web Vitals scores were not measured. The requested scores remain targets, not claimed results.
- Browser tests used Chromium only; Safari, Firefox and physical-device checks were not performed.
- Automated axe checks do not establish complete accessibility conformance; manual assistive-technology review remains useful.
- The route crawler tests internal links. External references were researched separately; sources that were inaccessible are documented in REFERENCES.md.
- Uncaught page exceptions were asserted on representative responsive routes; a comprehensive browser-console audit of every page was not separately performed.
- The mailto workflow was tested as a draft-preparation interaction; email delivery, phone routing and real appointment availability cannot be validated with temporary contact details.
- Contact verification, clinician approval, professional-conduct review and photograph publication rights remain outstanding, as detailed in CONTENT_REVIEW.md. Indexing stays disabled.
- GitHub upload, Vercel production hosting, domain availability, DNS, real hosting logs and deployed HTTPS behaviour remain unverified until an account is connected and deployment is performed.
