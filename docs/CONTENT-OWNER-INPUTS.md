# Content & Asset Inputs from Site Owner

> **Status:** Pending owner verification  
> **Purpose:** track missing source material without inventing company claims, credentials, or contact information.  
> **Related:** [Frontend Roadmap](FRONTEND-ROADMAP.md), [Content ID Registry](CONTENT-ID-REGISTRY.md)

## Rules

1. No statistic, certification, accreditation, project, client, testimonial, facility, equipment, or service outcome may be published without a source and owner approval.
2. Existing prototype text is not proof that the wording is legally approved or factually complete.
3. Original media must include usage rights, consent where people appear, and any required attribution.
4. Indonesian is the source language unless the owner confirms otherwise; English copy must be an approved translation, not an improvised claim.
5. An item marked pending is not to be filled with stock imagery or generated company evidence.

## Required inputs

| Priority | Input | Minimum required detail | Used by | Status |
|---|---|---|---|---|
| P0 | Legal/brand identity | Exact public-facing name, legal entity spelling, approved logo (SVG/PNG), brand usage restrictions | Header, footer, metadata, structured data | Pending |
| P0 | Company introduction | Approved short and long description, history/founding facts only if verified, operating scope | Homepage intro, About page | Pending |
| P0 | Service descriptions | Approved description for each active Service ID, scope, deliverables, prerequisites, limits, and intended audience | Homepage service cards, Service detail pages | Pending |
| P0 | Contact information | Public address, phone, WhatsApp, email, business hours, map pin, official social URLs | Contact page, footer, CTA destinations | Pending |
| P1 | Credentials and certifications | Original certificate/document, issuing institution, certificate number, validity dates, publication permission | Trust/credibility section, certificates page | Pending |
| P1 | Facilities and team media | Original photos, subjects/location captions, photographer/owner, release/consent, publication rights | Hero replacement, About page, service pages | Pending |
| P1 | Project/case study evidence | Project description, date, scope, outcome supported by evidence, client name permission | Credibility and case-study content | Pending |
| P1 | Process and differentiators | Approved process steps, service standards, response/turnaround commitments, differentiators with evidence | Homepage process/advantages section | Pending |
| P1 | Language review | Approved English translations for company, page, and service copy | English homepage and page templates | Pending |
| P2 | Production domain | Canonical HTTPS domain and preferred hostname (www/non-www) | Canonical URL, sitemap, hreflang, Open Graph | Pending |
| P2 | Privacy/legal content | Approved privacy notice, terms, cookie/analytics policy if applicable | Footer/legal pages | Pending |

## Service content checklist

Complete one row for every active service ID in `docs/CONTENT-ID-REGISTRY.md`.

| Service ID | Locale | Approved title | Approved description | Scope/deliverables | Evidence/source | Status |
|---:|---|---|---|---|---|---|
| 100–112 (ID locale) | id | Pending | Pending | Pending | Pending | Pending |
| 101–113 (EN locale) | en | Pending | Pending | Pending | Pending | Pending |

## Media handoff checklist

- [ ] Original logo in SVG plus transparent PNG fallback.
- [ ] Real company/facility/team photos with permission to publish.
- [ ] Original certificate scans with publication approval.
- [ ] Project images with client/subject consent and attribution.
- [ ] Captions, alt-text context, photographer/credit, and usage restrictions.
- [ ] Confirmation whether any provided image may be cropped or optimized.

## Current implementation safeguards

- Homepage hero no longer uses the placeholder logo as a final hero image; it uses CSS geometry until real media is approved.
- Service cards read existing Service documents by numeric ID and locale; they do not manufacture service descriptions.
- CTA destinations are validated against active Page/Homepage documents.
- Contact information is not added to the footer until the owner confirms it.
- Credibility/process sections remain unpopulated until supporting evidence is provided.
