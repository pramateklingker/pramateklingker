## Task 7 — Style the CTA variants as full-width bands

**Files:**
- `src/styles/global.css`
- `tests/block-presentation.test.ts`

**Step 1 — Add failing assertions:**

```ts
test('CTA variants map to distinct bands', () => {
  assert.ok(globalStyles.includes('.cta-section--primary'));
  assert.ok(globalStyles.includes('.cta-section--secondary'));
  assert.ok(globalStyles.includes('.cta-section--ghost'));
  assert.match(globalStyles, /\.cta-section--secondary\s*\{[\s\S]*?--block-bg:\s*var\(--color-brand-primary\)/);
});

test('CTA text colors follow the band, not one hardcoded inverse color', () => {
  assert.match(globalStyles, /\.cta-section--primary \.section-heading h2/);
  assert.match(globalStyles, /\.cta-section--secondary \.section-heading h2/);
});
```

**Step 2 — Remove the old contained-CTA overrides.** Delete the existing rules:

```css
.cta-section {
  width: min(calc(100% - 2 * var(--layout-gutter)), var(--layout-container-wide));
  margin-inline: auto;
  border-radius: var(--radius-panel);
}
```

the earlier `.cta-section { margin-top: ...; padding: ...; background: ...; color: ...; text-align: center; }` block, and the hardcoded heading color rule:

```css
.cta-section .section-heading h2,
.cta-section .section-heading__description {
  color: var(--color-text-inverse);
}
```

Replace them with:

```css
.cta-section {
  text-align: center;
}

.cta-section--primary { --block-bg: var(--color-brand-primary-strong); }
.cta-section--secondary { --block-bg: var(--color-brand-primary); }
.cta-section--ghost { --block-bg: var(--color-bg-canvas); }

.cta-section__inner {
  max-width: var(--layout-content-reading);
  margin-inline: auto;
}

.cta-section .section-heading {
  margin-bottom: var(--space-6);
}

.cta-section--primary .section-heading h2,
.cta-section--primary .section-heading__description {
  color: var(--color-text-inverse);
}

.cta-section--secondary .section-heading h2,
.cta-section--secondary .section-heading__description {
  color: var(--color-text-primary);
}

.cta-section--ghost {
  border-block: 1px solid var(--block-border);
  padding-block: clamp(2.5rem, 5vw, 4rem);
}

.cta-section--ghost .section-heading h2,
.cta-section--ghost .section-heading__description {
  color: var(--color-text-primary);
}

.cta-section--ghost .button-link--ghost {
  color: var(--color-text-link);
}
```

**Step 3 — Keep the existing focus and inverse-button rules.** Keep `.cta-section .button-link--primary` and `.cta-section .button-link:focus-visible`. Add the secondary overrides:

```css
.cta-section--secondary .button-link--primary {
  border-color: var(--color-text-primary);
  background: transparent;
  color: var(--color-text-primary);
}

.cta-section--secondary .button-link:focus-visible {
  outline-color: var(--color-text-primary);
}
```

**Step 4 — Run tests and commit.**

```bash
npm test
git add src/styles/global.css tests/block-presentation.test.ts
git commit -m "feat(cta): add primary, secondary, and ghost band variants"
```

