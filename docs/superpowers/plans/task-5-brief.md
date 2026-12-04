## Task 5 — Restyle the hero, service list, and homepage bands

**Files:**
- `src/styles/global.css`
- `tests/block-presentation.test.ts`

**Step 1 — Add failing presentation assertions:**

```ts
test('hero uses an editorial line label instead of a full pill', () => {
  const eyebrowRule = globalStyles.match(/\.hero__eyebrow\s*\{([^}]+)\}/)?.[1] ?? '';
  assert.match(eyebrowRule, /border-left:\s*2px solid var\(--color-brand-character\)/);
  assert.match(eyebrowRule, /border-radius:\s*0/);
  assert.doesNotMatch(eyebrowRule, /border-radius:\s*999px/);
});

test('service cards keep their hover and reduced-motion guards', () => {
  assert.match(globalStyles, /\.service-card:hover/);
  assert.match(globalStyles, /\.service-card:focus-within/);
});

test('homepage bands stack without double gutters', () => {
  assert.match(globalStyles, /\.block-section\s*\{[\s\S]*?padding-block:/);
  assert.match(globalStyles, /\.container\s*\{[\s\S]*?margin-inline:\s*auto/);
});
```

**Step 2 — Update the hero label.** Replace the `.hero__eyebrow` rule with:

```css
.hero__eyebrow {
  display: inline-flex;
  align-items: center;
  margin: 0 0 var(--space-4);
  padding: 0 0 0 var(--space-3);
  border-left: 2px solid var(--color-brand-character);
  border-radius: 0;
  color: var(--color-brand-character);
  font-size: var(--font-size-sm);
  font-weight: 800;
  letter-spacing: 0.12em;
  text-transform: uppercase;
}
```

**Step 3 — Keep the hero gradient but ensure the section padding is not doubled.** The hero keeps `padding-block` from `.hero`; `.block-section` also sets `padding-block`. The later `.hero` rule wins because it appears after the block foundation. Confirm the file order: block foundation is before the homepage art direction section. Do not add another padding rule.

**Step 4 — Restyle service cards** by adding an editorial numbered card treatment after the existing `.service-card` hover rules:

```css
.service-list-block .service-grid {
  counter-reset: service-card;
  gap: clamp(1.25rem, 2.4vw, 2rem);
}

.service-list-block .service-card {
  position: relative;
  padding: clamp(1.5rem, 2.4vw, 2rem);
  border: 1px solid var(--block-border);
  border-top: 3px solid var(--color-brand-primary);
  border-radius: var(--radius-card);
  background: var(--color-bg-surface);
  box-shadow: none;
}

.service-list-block .service-card::before {
  counter-increment: service-card;
  content: counter(service-card, decimal-leading-zero);
  display: block;
  margin-bottom: var(--space-4);
  color: var(--block-heading);
  font-size: var(--font-size-sm);
  font-weight: 800;
  letter-spacing: 0.12em;
}

.service-list-block .service-card h3 {
  font-size: clamp(1.15rem, 1.4vw, 1.35rem);
}

.service-list-block .service-card:hover,
.service-list-block .service-card:focus-within {
  border-top-color: var(--block-heading);
  box-shadow: var(--shadow-card-hover);
  transform: translateY(-3px);
}

@media (prefers-reduced-motion: reduce) {
  .service-list-block .service-card,
  .service-list-block .service-card:hover,
  .service-list-block .service-card:focus-within {
    transition: none;
    transform: none;
  }
}
```

**Step 5 — Run tests and commit.**

```bash
npm test
git add src/styles/global.css tests/block-presentation.test.ts
git commit -m "feat(homepage): apply editorial bands to hero and service list"
```

