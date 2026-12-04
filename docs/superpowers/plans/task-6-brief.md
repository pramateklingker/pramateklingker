## Task 6 — Restyle rich text, contact panel, and Page/Service headers

**Files:**
- `src/styles/global.css`
- `tests/block-presentation.test.ts`

**Step 1 — Add failing assertions:**

```ts
test('wide page and service shells no longer constrain block bands', () => {
  const shellRule = globalStyles.match(/\.page-template,\s*\n\.service-page\s*\{([^}]+)\}/)?.[1] ?? '';
  assert.match(shellRule, /width:\s*100%/);
  assert.doesNotMatch(shellRule, /width:\s*min\(/);
});

test('rich-text keeps its reading-container contract and gains long-form spacing', () => {
  const richTextRule = globalStyles.match(/\.rich-text\s*\{([^}]+)\}/)?.[1] ?? '';
  assert.match(richTextRule, /width:\s*auto/);
  assert.match(richTextRule, /margin-inline:\s*0/);
  assert.match(globalStyles, /\.rich-text > :first-child/);
  assert.match(globalStyles, /\.rich-text blockquote/);
});
```

**Step 2 — Make the content shells full-width.** Replace the `.page-template, .service-page` rule:

```css
.page-template,
.service-page {
  width: 100%;
  margin-inline: 0;
  padding-block: 0;
}
```

Update the header rule to keep a reading column with its own gutter:

```css
.page-template__header,
.service-page__header {
  width: min(calc(100% - 2 * var(--layout-gutter)), var(--layout-content-reading));
  margin-inline: auto;
  padding-block: clamp(2.5rem, 6vw, 4.5rem) var(--space-8);
  border-bottom: 1px solid var(--color-border-default);
}
```

**Step 3 — Add long-form rich-text rules** after the existing `.rich-text li + li` rule. The block wrapper now owns vertical band padding, so the inner rich text no longer adds its own:

```css
.rich-text {
  padding-block: 0;
}

.rich-text p,
.rich-text ul,
.rich-text ol,
.rich-text blockquote {
  max-width: 68ch;
}

.rich-text h2 {
  font-size: clamp(1.6rem, 2.8vw, 2.25rem);
  letter-spacing: -0.02em;
}

.rich-text h3 {
  font-size: clamp(1.2rem, 1.8vw, 1.45rem);
}

.rich-text blockquote {
  margin-inline: 0;
  padding: var(--space-4) var(--space-6);
  border-left: 3px solid var(--color-brand-primary);
  background: color-mix(in srgb, var(--color-brand-primary) 8%, transparent);
}

.rich-text code {
  padding: 0.1em 0.35em;
  border-radius: 0.25rem;
  background: var(--color-bg-subtle);
}

.rich-text table {
  display: block;
  max-width: 100%;
  overflow-x: auto;
  border-collapse: collapse;
}

.rich-text th,
.rich-text td {
  padding: var(--space-2) var(--space-3);
  border: 1px solid var(--color-border-default);
  text-align: left;
}
```

**Step 4 — Tighten the contact panel** after the existing `.contact-panel__list strong` rule:

```css
.contact-panel .contact-panel__list li {
  padding: clamp(1.25rem, 2vw, 1.75rem);
  border: 1px solid var(--block-border);
  background: var(--color-bg-surface);
}
```

**Step 5 — Run tests and commit.**

```bash
npm test
git add src/styles/global.css tests/block-presentation.test.ts
git commit -m "feat(layout): apply editorial bands to content shells and rich text"
```

