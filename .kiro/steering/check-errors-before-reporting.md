# Check for Errors Before Reporting

## Rule
Always run validation before reporting completion. Use proper npm scripts, not bash hacks.

## Mandatory Before Reporting

```bash
# Quick validation (types + unit tests)
bun run validate

# Full test suite (includes E2E)
bun run test
```

## Test Pyramid

```
       E2E Tests (Playwright)
      /                      \
   Unit Tests (Vitest/Bun)
  /                          \
Type Checking (TypeScript)
```

## Available Commands

### Development
```bash
bun run dev              # Start both servers
bun run dev:backend      # Backend only
bun run dev:frontend     # Frontend only
```

### Testing
```bash
bun run test             # Full suite (types + unit + E2E)
bun run validate         # Quick check (types + unit)
bun run test:types       # TypeScript only
bun run test:unit        # Unit tests only
bun run test:backend     # Backend tests
bun run test:frontend    # Frontend tests (Vitest)
bun run test:e2e         # E2E tests (headless)
bun run test:e2e:ui      # E2E with UI
```

### Linting
```bash
bun run lint             # Lint all code
```

## When to Run What

### During Development
```bash
bun run test:types       # Fast feedback
```

### Before Committing
```bash
bun run validate         # Types + unit tests
```

### Before Reporting Complete
```bash
bun run test             # Everything
```

### CI/CD
```bash
bun run test             # Full suite
```

## What Each Catches

**TypeScript:**
- Type errors
- Import issues
- Missing exports

**Unit Tests (Vitest/Bun):**
- Component logic
- API endpoints
- Utility functions
- Edge cases

**E2E Tests (Playwright):**
- User flows
- Integration issues
- Browser errors
- Visual bugs

## Best Practices

✅ **DO:**
- Run `validate` frequently
- Write tests as you code
- Fix errors immediately
- Use proper tools (npm-run-all, concurrently)

❌ **DON'T:**
- Use bash scripts for orchestration
- Skip tests "because it works"
- Report complete without running `test`
- Ignore TypeScript errors
