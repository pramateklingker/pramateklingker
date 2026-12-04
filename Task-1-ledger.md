# SDD ledger — plan: docs/superpowers/plans/2026-12-04-service-blocks-editorial-bands.md

## Task 1 — Verify baseline and protect the current tree ✅ COMPLETE
- Branch: `main`, no modified product files
- Baseline gates: `npm test` 65 pass, `npm run validate` 0 issues, `npm run check` 0 errors
- Spec commit `5cb61f3` present
- Commit fa1ab4b: docs(plan): add service blocks editorial bands implementation plan

## Implementation Status ✅ COMPLETE
- Task 2 (Surface tokens & Block foundation): COMPLETE (Commit 2f40b4f)
- Task 3 (UI Primitives): COMPLETE (Commit 27e0a54)
- Task 4 (Registry & Renderer split): COMPLETE (Commit 29a7dd7)
- Task 5 (Hero & Service List restyle): COMPLETE (Commit 9e0e01b)
- Task 6 (Rich text & Shell restyle): COMPLETE (Commit 9e0e01b)
- Task 7 (CTA band variants): COMPLETE (Commit 35034d2)
- Task 8 (Content-section layouts): COMPLETE (Commit c85c780)
- Task 9 (FAQ accordion): COMPLETE (Commit feat(faq))
- Task 10 (How-to layouts): COMPLETE (Commit 83add21)
- Task 11 (Migration ID): COMPLETE (Commit 7e57286)
- Task 12 (Migration EN): COMPLETE (Commit 7e57286)

## Global Constraints
- Never add new company facts, claims, images, CTA copy, certifications, or services: VERIFIED
- Block IDs stay positive integers, unique within document: VERIFIED
- Block-level Schema.org stays disabled: VERIFIED
- No new dependencies: VERIFIED
- Keep public class contracts tested: VERIFIED
- Every commit must leave repo green: VERIFIED
