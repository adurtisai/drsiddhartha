# Content review before public launch

Status: pending doctor approval. No medical content has been represented as doctor-reviewed.

- Confirm the biography, exact designation and degrees, institutions and named mentors.
- Confirm nearly 15 years of experience and over 500 free tissue transfers. These are fixed figures from the supplied profile, not counters or success rates.
- Confirm current Pinnacle Hospitals and HCG Cancer Centre associations; confirm previous associations and visiting roles.
- Verify or replace the temporary phone +91 9949715570 and email siddharth.rmc@gmail.com in src/config/site.ts.
- Confirm permission to publish the supplied doctor photo, including any background material. No hospital logo is used independently.
- Review all 62 procedure pages, nine specialty descriptions, department content, 12 patient guides and 14 FAQs for accuracy, risks, scope and current clinical practice.
- The 51 unique procedures in the supplied catalog are marked confirmedService=true to distinguish that supplied list from additional ASPS education. This means listed in the supplied catalog, not independently verified current availability. Public wording says listed clinical services and requires individual confirmation.
- Eleven additional procedures are marked confirmedService=false and displayed in a separate educational section. Their pages have no procedure-specific booking CTA. Confirm availability before changing this field.
- Confirm scope and appropriate specialist referrals for craniosynostosis, gender-affirming surgery, migraine surgery, orthognathic surgery, septoplasty and other educational entries.
- Clinical registration information was not provided and has not been fabricated. Add verified information if appropriate.
- Confirm exact consultation location, schedule and fees before adding any. None is invented.
- Review privacy policy and professional advertising requirements with appropriate local advice. The site is informational and makes no guarantee of compliance or legal clearance.
- WhatsApp remains disabled until the number is explicitly confirmed for that purpose.

After approvals: record the approver, date, scope and any edits here. Update relevant reviewStatus fields from pending to approved and the visible review statements in page components. Only then set NEXT_PUBLIC_SITE_APPROVED=true and rebuild to allow indexing. The flag controls indexing; it does not itself represent a medical review.

The contact-based workflow sends nothing through a backend. A secure hospital booking integration may be added later. No patient data database is present and no analytics or advertising trackers are enabled.
