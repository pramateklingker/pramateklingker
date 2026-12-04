## Task 8 — Style the six content-section layouts

**Files:**
- `src/styles/global.css`
- `tests/block-presentation.test.ts`

**Step 1 — Add failing assertions:**

```ts
test('all content-section layouts have dedicated rules', () => {
  const layoutSelectors: Record<string, string> = {
    'numbered-grid': '.content-items--numbered',
    editorial: '.content-items--editorial',
    bento: '.content-items--bento',
    highlight: '.content-items--highlight',
    'feature-list': '.content-items--feature',
    comparison: '.content-items--comparison',
  };
  for (const [layout, selector] of Object.entries(layoutSelectors)) {
    assert.ok(globalStyles.includes(selector), `missing layout rule for ${layout}`);
  }
  assert.ok(globalStyles.includes('.content-item__number'));
  assert.ok(globalStyles.includes('.content-items--feature'));
});

test('content-section grids collapse on mobile', () => {
  assert.match(globalStyles, /@media \(max-width: 64rem\)/);
  assert.match(globalStyles, /@media \(max-width: 48rem\)/);
});
```

**Step 2 — Add the layout CSS** after the `.block-note` rules:

```css
.content-items {
  margin: 0;
  padding: 0;
  list-style: none;
}

.content-item h3 {
  margin: 0 0 var(--space-2);
  color: var(--block-heading);
  font-size: clamp(1.1rem, 1.5vw, 1.3rem);
  line-height: 1.3;
}

.content-item p {
  margin: 0;
  color: var(--block-muted);
}

/* Numbered grid */
.content-items--numbered {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: var(--space-8) var(--space-12);
}

.content-items--numbered .content-item {
  padding-top: var(--space-4);
  border-top: 1px solid var(--block-border);
}

.content-item__number {
  display: block;
  margin-bottom: var(--space-3);
  color: var(--block-accent);
  font-size: var(--font-size-sm);
  font-weight: 800;
  letter-spacing: 0.12em;
}

/* Editorial */
.content-items--editorial {
  margin-top: var(--space-8);
}

.content-items--editorial .content-item {
  display: grid;
  grid-template-columns: 4rem minmax(0, 1fr);
  gap: var(--space-4);
  padding-block: var(--space-6);
  border-top: 1px solid var(--block-border);
}

.content-items--editorial .content-item__number {
  margin: 0;
  font-size: clamp(1.5rem, 2.4vw, 2rem);
}

/* Bento */
.content-items--bento {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: var(--space-4);
}

.content-items--bento .content-item {
  padding: clamp(1.5rem, 2.4vw, 2rem);
  border: 1px solid var(--block-border);
  border-radius: var(--radius-card);
  background: color-mix(in srgb, var(--block-bg) 55%, var(--color-bg-surface));
}

.content-items--bento .content-item:first-child {
  grid-column: span 2;
  grid-row: span 2;
}

.content-items--bento .content-item:first-child h3 {
  font-size: clamp(1.4rem, 2.2vw, 1.8rem);
}

/* Highlight */
.content-items--highlight {
  display: grid;
  gap: var(--space-3);
  margin-top: var(--space-6);
  padding-left: var(--space-6);
  border-left: 3px solid var(--block-accent);
}

/* Feature list */
.content-items--feature {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: var(--space-5) var(--space-8);
}

.content-items--feature .content-item {
  position: relative;
  padding-left: var(--space-5);
}

.content-items--feature .content-item::before {
  position: absolute;
  top: 0.7em;
  left: 0;
  width: 0.75rem;
  height: 1px;
  background: var(--block-accent);
  content: "";
}

/* Comparison */
.content-items--comparison {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(100%, 18rem), 1fr));
  gap: var(--space-4);
}

.content-items--comparison .content-item {
  padding: clamp(1.5rem, 2.4vw, 2rem);
  border: 1px solid var(--block-border);
  border-radius: var(--radius-card);
  background: var(--color-bg-surface);
}

@media (max-width: 64rem) {
  .content-items--bento {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  .content-items--bento .content-item:first-child {
    grid-column: span 2;
    grid-row: auto;
  }
}

@media (max-width: 48rem) {
  .content-items--numbered,
  .content-items--bento,
  .content-items--feature {
    grid-template-columns: 1fr;
  }

  .content-items--numbered .content-item:first-child,
  .content-items--bento .content-item:first-child {
    grid-column: auto;
  }

  .content-items--editorial .content-item {
    grid-template-columns: 1fr;
  }
}
```

Add `--space-5: 1.25rem;` to the `:root` spacing scale because the rules above use it.

**Step 3 — Run tests and commit.**

```bash
npm test
git add src/styles/global.css tests/block-presentation.test.ts
git commit -m "feat(content-section): style six editorial layouts"
```

