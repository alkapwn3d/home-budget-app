# Security & Best Practices

## Authentication

### Password Security
- Hash passwords with bcrypt (10 rounds minimum)
- Never store plain text passwords
- Minimum password length: 8 characters
- No maximum length (hash handles any length)

### JWT Tokens
- Sign with strong secret (minimum 32 characters)
- Set expiration: 7 days
- Store in localStorage or httpOnly cookies
- Include user ID in payload
- Verify on every protected route

### Session Management
- Implement token refresh (v2)
- Clear token on logout
- Validate token on server for every request

## Input Validation

### Server-Side
- Validate all inputs on backend (never trust client)
- Use express-validator or Zod
- Sanitize inputs to prevent XSS
- Validate data types, ranges, formats
- Return clear error messages

### Client-Side
- Validate forms before submission (UX)
- Use React Hook Form + Zod
- Show inline errors
- Disable submit until valid

## Database Security

### SQL Injection Prevention
- Use Prisma parameterized queries (built-in protection)
- Never concatenate user input into queries
- Validate UUIDs before queries

### Data Access Control
- Always filter by user_id in queries
- Users can only access their own data
- Verify ownership before update/delete operations

### Cascade Deletes
- ON DELETE CASCADE for user data cleanup
- ON DELETE SET NULL for soft references (e.g., expenses when category deleted)

## API Security

### CORS
- Configure allowed origins
- Production: specific domain only
- Development: localhost with specific port

### Rate Limiting
- Implement rate limiting per IP
- Stricter limits on auth endpoints
- Prevent brute force attacks

### HTTPS
- Require HTTPS in production
- Redirect HTTP to HTTPS
- Use secure cookies (secure flag)

## Error Handling

### Don't Expose Internals
- Never send stack traces to client
- Generic error messages for users
- Log detailed errors server-side only

### Consistent Error Format
```json
{
  "error": "User-friendly message",
  "details": ["Specific validation errors"]
}
```

### Status Codes
- 400: Bad Request (validation)
- 401: Unauthorized (auth required)
- 403: Forbidden (not allowed)
- 404: Not Found
- 500: Internal Server Error

## Environment Variables

### Required Variables

**Backend:**
```
DATABASE_URL=postgresql://user:pass@host:5432/dbname
JWT_SECRET=your-secret-key-min-32-chars
PORT=3000
NODE_ENV=development|production
CORS_ORIGIN=http://localhost:5173
```

**Frontend:**
```
VITE_API_URL=http://localhost:3000
```

### Best Practices
- Never commit .env files
- Use different secrets for dev/prod
- Rotate secrets periodically
- Use strong random secrets (crypto.randomBytes)

## Data Privacy

### User Data Isolation
- Users cannot see other users' data
- No shared data between accounts
- Complete data deletion on account removal

### Data Retention
- Keep data only as long as user has account
- No backups of deleted user data
- Clear audit trail in logs

## Code Quality

### TypeScript
- Enable strict mode
- No `any` types (use `unknown` if needed)
- Define interfaces for all data structures
- Type all function parameters and returns

### Linting
- Use ESLint with recommended rules
- Enforce consistent code style
- No unused variables
- No console.logs in production

### Code Organization
```
backend/
├─ src/
│  ├─ controllers/
│  ├─ middleware/
│  ├─ routes/
│  ├─ services/
│  ├─ utils/
│  └─ index.ts
├─ prisma/
│  └─ schema.prisma
└─ package.json

frontend/
├─ src/
│  ├─ components/
│  ├─ pages/
│  ├─ hooks/
│  ├─ context/
│  ├─ utils/
│  ├─ types/
│  └─ main.tsx
└─ package.json
```

## Performance

### Database
- Add indexes on frequently queried columns
- Use connection pooling
- Limit query results (pagination)
- Avoid N+1 queries (use Prisma includes)

### Frontend
- Lazy load routes
- Debounce search inputs
- Virtualize long lists
- Optimize images
- Code splitting

### API
- Implement caching where appropriate
- Compress responses (gzip)
- Minimize payload size
- Batch related requests

## Logging

### What to Log
- Authentication attempts (success/failure)
- API errors (with stack traces)
- Database errors
- Unusual activity

### What NOT to Log
- Passwords (plain or hashed)
- JWT tokens
- Sensitive user data
- Credit card info (not applicable here)

### Log Format
- Timestamp
- Log level (info, warn, error)
- User ID (if applicable)
- Action/endpoint
- Error details

## Deployment Checklist

- [ ] Environment variables configured
- [ ] HTTPS enabled
- [ ] CORS configured for production domain
- [ ] Rate limiting enabled
- [ ] Database backups configured
- [ ] Error logging set up
- [ ] Secrets rotated from development
- [ ] .env files not committed
- [ ] Production build tested
- [ ] Mobile responsiveness verified
