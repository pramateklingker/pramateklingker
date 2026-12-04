## Task 9 — Style the FAQ accordion

**Files:**
- `src/styles/global.css`
- `tests/block-presentation.test.ts`

**Step 1 — Add failing assertions:**

```ts
test('faq uses a native details accordion with a CSS indicator', () => {
  assert.ok(globalStyles.includes('.faq-item'));
  assert.ok(globalStyles.includes('.faq-item__indicator'));
  assert.match(globalStyles, /\.faq-item\[open\]\s+\.faq-item__indicator/);
  assert.match(globalStyles, /\.faq-item summary\s*\{[\s\S]*?cursor:\s*pointer/);
});
```

**Step 2 — Add CSS** after the content-section rules:

```css
.faq-list {
  border-top: 1px solid var(--block-border);
}

.faq-item {
  border-bottom: 1px solid var(--block-border);
}

.faq-item summary {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: var(--space-6);
  padding-block: var(--space-6);
  cursor: pointer;
  list-style: none;
}

.faq-item summary::-webkit-details-marker {
  display: none;
}

.faq-item summary h3 {
  margin: 0;
  color: var(--block-heading);
  font-size: clamp(1.05rem, 1.5vw, 1.25rem);
  line-height: 1.4;
}

.faq-item__indicator {
  position: relative;
  flex: 0 0 auto;
  width: 1rem;
  height: 1rem;
  margin-top: 0.25rem;
}

.faq-item__indicator::before,
.faq-item__indicator::after {
  position: absolute;
  top: 50%;
  left: 0;
  width: 100%;
  height: 2px;
  background: var(--block-heading);
  content: "";
}

.faq-item__indicator::after {
  transform: rotate(90deg);
  transition: transform 160ms ease;
}

.faq-item[open] .faq-item__indicator::after {
  transform: rotate(0deg);
}

.faq-item__answer {
  padding: 0 0 var(--space-6);
  color: var(--block-muted);
}

.faq-item__answer p {
  margin: 0;
  max-width: 68ch;
}

.faq-item__answer p + p {
  margin-top: var(--space-4);
}

@media (prefers-reduced-motion: reduce) {
  .faq-item__indicator::after {
    transition: none;
  }
}
```

**Step 3 — Run tests and commit.**

```bash
npm test
git add src/styles/global.css tests/block-presentation.test.ts
git commit -m "feat(faq): style accessible native accordion"
```

