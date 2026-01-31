# Backend Testing Setup

## Test Database

Separate database for tests: `budget_app_test`

```bash
# Create test database
psql -U postgres -c "CREATE DATABASE budget_app_test;"

# Push schema
cd backend
DATABASE_URL="postgresql://postgres:@localhost:5432/budget_app_test" bunx prisma db push
```

## Running Tests

```bash
# Run all tests
bun run test:backend

# Watch mode (during development)
cd backend && bun test --watch

# Run specific test file
cd backend && bun test src/__tests__/auth.test.ts
```

## Test Structure

```
backend/src/
├── __tests__/
│   ├── helpers.ts          # Test utilities
│   ├── auth.test.ts        # Auth integration tests
│   ├── categories.test.ts  # Categories tests
│   └── expenses.test.ts    # Expenses tests
└── services/
    └── budget.service.test.ts  # Unit tests
```

## Test Helpers

Located in `src/__tests__/helpers.ts`:

- `cleanDatabase()` - Clear all test data
- `createTestUser()` - Create user and get token
- `loginTestUser()` - Login and get token
- `API_URL` - Test server URL

## Writing Tests

### Integration Test Example
```typescript
import { describe, test, expect, beforeAll, afterEach } from 'bun:test';
import { cleanDatabase, createTestUser, API_URL } from './helpers';

describe('Expenses API', () => {
  beforeAll(async () => {
    await cleanDatabase();
  });

  afterEach(async () => {
    await cleanDatabase();
  });

  test('should create expense', async () => {
    const { token } = await createTestUser();
    
    const res = await fetch(`${API_URL}/api/expenses`, {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${token}`,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        amount: 100,
        date: '2026-01-31',
        notes: 'Test'
      })
    });

    expect(res.status).toBe(201);
  });
});
```

### Unit Test Example
```typescript
import { test, expect } from 'bun:test';
import { calculateBudgetProgress } from './budget.service';

test('calculates budget progress', () => {
  expect(calculateBudgetProgress(100, 75)).toBe(75);
});
```

## Best Practices

✅ Clean database after each test
✅ Use test helpers for common operations
✅ Test happy path and error cases
✅ Use descriptive test names
✅ Keep tests independent

❌ Don't share state between tests
❌ Don't test framework code
❌ Don't skip cleanup
