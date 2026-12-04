## Task 2 — Add surface tokens and the block-section foundation

**Files:**
- `src/styles/global.css`
- `tests/block-presentation.test.ts` (new)

**Step 1 — Write the failing test.** Create `tests/block-presentation.test.ts`:

```ts
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const globalStyles = readFileSync(new URL('../src/styles/global.css', import.meta.url), 'utf8');

const SURFACES = ['canvas', 'surface', 'soft', 'brand', 'deep', 'accent'] as const;

test('surface tokens are semantic, not raw palette values', () => {
  for (const token of ['--color-surface-soft', '--color-surface-accent']) {
    assert.ok(globalStyles.includes(`${token}:`), `missing ${token}`);
  }
  assert.match(
    globalStyles,
    /--color-surface-soft:\s*color-mix\(in srgb,\s*var\(--color-brand-primary\)\s+14%,\s*var\(--color-bg-surface\)\)/,
  );
  assert.match(
    globalStyles,
    /--color-surface-accent:\s*color-mix\(in srgb,\s*var\(--color-soft-coral\)\s+22%,\s*var\(--color-bg-surface\)\)/,
  );
});

test('block-section defines one base rule and one modifier per surface', () => {
  assert.ok(globalStyles.includes('.block-section {'), 'missing .block-section base rule');
  for (const surface of SURFACES) {
    assert.ok(
      globalStyles.includes(`.block-section--${surface}`),
      `missing .block-section--${surface}`,
    );
  }
  for (const variable of ['--block-bg', '--block-fg', '--block-heading', '--block-muted', '--block-border', '--block-accent', '--block-accent-fg']) {
    assert.ok(globalStyles.includes(`${variable}:`), `missing ${variable}`);
  }
});
```

**Step 2 — Run it and watch it fail.**

```bash
node --import tsx --test tests/block-presentation.test.ts
```

Expected: fails on missing `--color-surface-soft`.

**Step 3 — Add the tokens.** Inside the existing `@theme { ... }` block in `src/styles/global.css`, after `--color-bg-subtle`, add:

```css
  --color-surface-soft: color-mix(in srgb, var(--color-brand-primary) 14%, var(--color-bg-surface));
  --color-surface-accent: color-mix(in srgb, var(--color-soft-coral) 22%, var(--color-bg-surface));
```

**Step 4 — Add the block foundation.** Replace the old `.content-section { ... }` rule (the width/margin rule near `/* Homepage prototype */`) with the following new section. Keep it before `/* Reusable block foundations */` so later component rules can override where intended.

```css
/* Block system — Editorial Bands */
.block-section {
  --block-bg: var(--color-bg-surface);
  --block-fg: var(--color-text-primary);
  --block-heading: var(--color-brand-character);
  --block-muted: var(--color-text-secondary);
  --block-border: var(--color-border-default);
  --block-accent: var(--color-brand-character);
  --block-accent-fg: var(--color-text-inverse);
  padding-block: clamp(3rem, 7vw, 5rem);
  background: var(--block-bg);
  color: var(--block-fg);
}

.block-section--canvas { --block-bg: var(--color-bg-canvas); }
.block-section--surface { --block-bg: var(--color-bg-surface); }
.block-section--soft {
  --block-bg: var(--color-surface-soft);
  --block-heading: var(--color-brand-character);
}
.block-section--brand {
  --block-bg: var(--color-brand-primary);
  --block-heading: var(--color-text-primary);
  --block-accent: var(--color-text-primary);
  --block-accent-fg: var(--color-bg-surface);
}
.block-section--deep {
  --block-bg: var(--color-brand-primary-strong);
  --block-fg: var(--color-text-inverse);
  --block-heading: var(--color-text-inverse);
  --block-muted: var(--color-text-inverse);
  --block-border: color-mix(in srgb, var(--color-text-inverse) 35%, transparent);
  --block-accent: var(--color-action-on-inverse-bg);
  --block-accent-fg: var(--color-text-primary);
}
.block-section--accent { --block-bg: var(--color-surface-accent); }

.block-section :is(h2, h3) { color: var(--block-heading); }
.block-section a { color: var(--color-text-link); }
.block-section--brand a { color: var(--color-text-primary); }
.block-section--deep a { color: var(--block-fg); }

.block-section--deep :focus-visible { outline-color: var(--color-action-on-inverse-bg); }
.block-section--brand :focus-visible { outline-color: var(--color-text-primary); }

.block-heading {
  max-width: var(--layout-content-reading);
  margin-bottom: var(--space-8);
}

.block-heading h2 {
  margin: 0;
  font-size: clamp(1.75rem, 3.4vw, 2.75rem);
  line-height: var(--line-height-heading);
  letter-spacing: -0.025em;
}

.block-eyebrow {
  margin: 0 0 var(--space-3);
  color: var(--block-heading);
  font-size: var(--font-size-sm);
  font-weight: 800;
  letter-spacing: 0.12em;
  text-transform: uppercase;
}

.block-description {
  margin-top: var(--space-4);
  color: var(--block-muted);
  font-size: clamp(1.05rem, 1.6vw, 1.2rem);
}

.block-description p,
.block-note p {
  margin: 0;
}

.block-description p + p,
.block-note p + p {
  margin-top: var(--space-4);
}

.block-note {
  margin-top: var(--space-8);
  padding-top: var(--space-4);
  border-top: 1px solid var(--block-border);
  color: var(--block-muted);
  font-size: var(--font-size-sm);
}
```

**Step 5 — Run the test.**

```bash
node --import tsx --test tests/block-presentation.test.ts
npm test
```

Expected: new test passes, all existing tests still pass.

**Step 6 — Commit.**

```bash
git add src/styles/global.css tests/block-presentation.test.ts
git commit -m "feat(blocks): add editorial surface tokens and block foundation"
```

