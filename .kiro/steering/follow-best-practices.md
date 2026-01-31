# Follow Best Practices

## Rule
Always use industry-standard tools and patterns. Avoid custom scripts and hacky solutions.

## Testing

### ✅ DO
- Use proper test runners (Vitest, Playwright, Bun Test)
- Use npm-run-all for script orchestration
- Use concurrently for parallel processes
- Use wait-on for service dependencies
- Follow test pyramid (many unit, few E2E)

### ❌ DON'T
- Write bash scripts for test orchestration
- Use `&` for background processes
- Use `sleep` to wait for services
- Skip tests because "it works"

## Code Organization

### ✅ DO
- Separate concerns (controllers, services, utils)
- Use TypeScript strict mode
- Use `import type` for type-only imports
- Export types from dedicated files
- Use proper error handling

### ❌ DON'T
- Mix business logic with routes
- Use `any` type
- Ignore TypeScript errors
- Put everything in one file

## Dependencies

### ✅ DO
- Use stable, well-maintained packages
- Check npm weekly downloads
- Read documentation before using
- Use exact versions in production

### ❌ DON'T
- Use bleeding-edge versions for MVP
- Install packages without research
- Use deprecated packages
- Ignore security warnings

## Git Workflow

### ✅ DO
- Write clear commit messages
- Commit working code only
- Run `bun run validate` before commit
- Use conventional commits (feat:, fix:, etc.)

### ❌ DON'T
- Commit broken code
- Use vague messages ("fix stuff")
- Commit without testing
- Commit secrets or .env files

## API Design

### ✅ DO
- Use RESTful conventions
- Return consistent error format
- Use proper HTTP status codes
- Validate all inputs
- Use middleware for auth

### ❌ DON'T
- Mix REST and RPC styles
- Return different error formats
- Use 200 for errors
- Trust client input
- Repeat auth logic

## Frontend

### ✅ DO
- Use Context for global state
- Use custom hooks for logic
- Use TypeScript interfaces
- Handle loading/error states
- Make components reusable

### ❌ DON'T
- Use prop drilling
- Put logic in components
- Use `any` for API responses
- Ignore error states
- Duplicate code

## Performance

### ✅ DO
- Use database indexes
- Paginate large lists
- Use React.memo for expensive components
- Lazy load routes
- Optimize images

### ❌ DON'T
- Load all data at once
- Re-render unnecessarily
- Bundle everything
- Use large images

## Security

### ✅ DO
- Hash passwords (bcrypt)
- Use JWT with expiration
- Validate on server
- Use HTTPS in production
- Sanitize inputs

### ❌ DON'T
- Store plain passwords
- Use weak secrets
- Trust client validation
- Use HTTP in production
- Allow SQL injection

## When Unsure

1. Search "[technology] best practices"
2. Check official documentation
3. Look at popular open-source projects
4. Ask before implementing
5. Prefer simple over clever
