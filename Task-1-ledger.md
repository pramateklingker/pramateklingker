# SDD ledger — plan: docs/superpowers/plans/2026-12-04-service-blocks-editorial-bands.md

## Task 1 — Verify baseline and protect the current tree ✅ COMPLETE
- Branch: `main`, no modified product files
- Baseline gates: `npm test` 65 pass, `npm run validate` 0 issues, `npm run check` 0 errors
- Spec commit `5cb61f3` present
- Commit fa1ab4b: docs(plan): add service blocks editorial bands implementation plan

## Global Constraints
- Never add new company facts, claims, images, CTA copy, certifications, or services
- Block IDs stay positive integers, unique within document
- Block-level Schema.org stays disabled (`allowedSchemaTypes: []`)
- No new dependencies (`marked` and `yaml` already present)
- Keep public class contracts tested: hero, service-card, cta-section, rich-text, contact-panel__list, button-link, section-heading, container--reading
- Every commit must leave repo green: run `npm test` before each commit
- TDD: add/update test first, watch it fail, then implement
- Browser QA only if tooling available; otherwise record manual checklist and don't claim passed
