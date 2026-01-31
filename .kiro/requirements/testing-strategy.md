# Backend Testing Strategy

## Test Pyramid

```
E2E (Playwright)     - 5-10 tests  - Critical user flows
Integration (Bun)    - 20-30 tests - API endpoints
Unit (Bun)           - 50+ tests   - Business logic
```

## What to Test

### Unit Tests (Most)
- **Services:** Business logic, calculations
- **Utils:** Helper functions, formatters
- **Validation:** Zod schemas

### Integration Tests (Medium)
- **API Endpoints:** Request/response
- **Database:** CRUD operations
- **Auth:** JWT, password hashing

### E2E Tests (Few)
- **Critical paths:** Login → Add expense → View dashboard
- **User flows:** Complete workflows

## File Structure

```
backend/src/
├── controllers/
│   └── auth.ts
├── services/
│   ├── budget.service.ts
│   └── budget.service.test.ts    ← Unit tests
├── routes/
│   └── auth.ts
├── utils/
│   ├── calculations.ts
│   └── calculations.test.ts      ← Unit tests
└── __tests__/
    ├── auth.integration.test.ts  ← Integration
    └── expenses.integration.test.ts
```

## Testing Approach

### 1. Unit Tests (Fast, Many)
Test pure functions in isolation:
```typescript
// budget.service.test.ts
test('calculateBudgetProgress', () => {
  const result = calculateBudgetProgress(100, 75);
  expect(result).toBe(75);
});
```

### 2. Integration Tests (Medium Speed)
Test API with real database:
```typescript
// auth.integration.test.ts
test('POST /api/auth/register creates user', async () => {
  const res = await fetch('/api/auth/register', {
    method: 'POST',
    body: JSON.stringify({ username, password })
  });
  expect(res.status).toBe(201);
});
```

### 3. E2E Tests (Slow, Few)
Test complete user flows:
```typescript
// auth.spec.ts (Playwright)
test('user can register and login', async ({ page }) => {
  await page.goto('/login');
  // ... full flow
});
```

## Best Practices

✅ **DO:**
- Test business logic thoroughly (unit)
- Test API contracts (integration)
- Test critical paths (E2E)
- Use test database for integration
- Mock external services

❌ **DON'T:**
- Test framework code (Express, Prisma)
- Test trivial getters/setters
- Over-test with E2E (slow)
- Test implementation details
- Share state between tests

## Current Status

- ✅ Auth integration tests
- ✅ E2E auth flow
- ⏳ Need: Service unit tests
- ⏳ Need: Utils unit tests
- ⏳ Need: More integration tests
