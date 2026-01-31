# Contributing

## Development Setup

1. Install Bun:
```bash
curl -fsSL https://bun.sh/install | bash
```

2. Install dependencies:
```bash
bun install
```

3. Set up database:
```bash
# Create PostgreSQL database
createdb budget_app

# Copy environment file
cd backend && cp .env.example .env
# Edit .env with your database credentials

# Push schema
bun run db:push
```

4. Start development servers:
```bash
bun run dev
```

## Testing

```bash
# Quick validation (types + unit tests)
bun run validate

# Full test suite
bun run test

# Watch mode during development
bun run test:types  # Fast feedback
```

## Code Quality

- TypeScript strict mode enabled
- ESLint configured
- All tests must pass before PR
- Run `bun run validate` before committing

## Commit Messages

Use conventional commits:
- `feat: add expense filtering`
- `fix: correct budget calculation`
- `docs: update README`
- `test: add auth E2E tests`
- `refactor: simplify category logic`

## Pull Request Process

1. Create feature branch from `main`
2. Make changes
3. Run `bun run validate`
4. Commit with clear messages
5. Push and create PR
6. Wait for CI to pass
7. Request review
