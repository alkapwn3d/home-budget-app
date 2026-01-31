# Pre-Completion Checklist

Use this checklist before reporting any phase or feature as complete.

## ✅ Automated Checks

```bash
bun run check:types  # Must pass
```

- [ ] Backend TypeScript: No errors
- [ ] Frontend TypeScript: No errors

## ✅ Manual Verification

- [ ] Servers start without errors
- [ ] No console errors in browser
- [ ] Feature works as expected
- [ ] Mobile responsive (if UI change)
- [ ] Dark mode works (if UI change)

## ✅ Code Quality

- [ ] No unused imports
- [ ] No commented-out code
- [ ] No console.log statements
- [ ] Proper error handling
- [ ] Types are correct (no `any`)

## ✅ Testing (when applicable)

- [ ] Backend tests pass (if backend changes)
- [ ] E2E tests pass (if user-facing changes)
- [ ] Tested happy path
- [ ] Tested error cases

## Quick Commands

```bash
# Full check (before reporting complete)
bun run check

# Quick type check (during development)
bun run check:types

# Test backend only
bun run test:backend

# Test E2E (servers must be running)
bun run test:e2e:ui
```

## When to Use

- ✅ Before marking phase complete
- ✅ Before reporting "it works"
- ✅ After fixing bugs
- ✅ After implementing features
