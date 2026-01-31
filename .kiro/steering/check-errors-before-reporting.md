# Check Errors Before Reporting

## Rule
Run `bun run validate` before reporting completion.

## Commands

```bash
bun run validate  # Quick: types + unit tests
bun run test      # Full: includes E2E
bun run test:types # TypeScript only
```

## Before Reporting Complete

1. Run `bun run validate`
2. Fix all errors
3. Verify in browser (no console errors)
4. Then report

## What It Catches

- Type errors (`import type` issues)
- API failures
- Component bugs
- Browser errors
