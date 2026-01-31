# Follow Best Practices

## Testing
✅ Use Vitest, Playwright, Bun Test  
✅ Use npm-run-all, concurrently, wait-on  
❌ No bash scripts for orchestration  
❌ No `sleep` to wait for services

## Code
✅ TypeScript strict mode  
✅ `import type` for types  
✅ Separate concerns (controllers/services/utils)  
❌ No `any` type  
❌ No mixed business logic in routes

## Dependencies
✅ Stable packages with good docs  
✅ Check npm weekly downloads  
❌ No bleeding-edge for MVP  
❌ No deprecated packages

## Git
✅ Conventional commits (feat:, fix:, docs:)  
✅ Run `bun run validate` before commit  
❌ No broken code commits  
❌ No secrets in commits

## API
✅ RESTful conventions  
✅ Consistent error format  
✅ Proper HTTP status codes  
❌ No mixed REST/RPC  
❌ No trusting client input

## Frontend
✅ Context for global state  
✅ Custom hooks for logic  
✅ Handle loading/error states  
❌ No prop drilling  
❌ No logic in components

## Security
✅ Hash passwords (bcrypt)  
✅ JWT with expiration  
✅ Validate on server  
❌ No plain passwords  
❌ No weak secrets

## When Unsure
1. Search "[tech] best practices"
2. Check official docs
3. Look at popular projects
4. Prefer simple over clever
