# Tech Stack

## Runtime & Build

- **Bun** - Fast all-in-one JavaScript runtime
  - Replaces Node.js
  - Built-in package manager (replaces npm)
  - Built-in TypeScript support
  - Built-in test runner
  - Fast bundler

## Frontend

- **React 18** with **TypeScript** - UI framework
- **Vite** - Build tool and dev server
- **TailwindCSS** - Styling (mobile-first approach)
- **Recharts** - Data visualization and charts
- **React Router v6** - Client-side routing
- **Axios** - HTTP client for API calls
- **React Hook Form** - Form state management
- **Zod** - Schema validation

## Backend

- **Bun** with **Express** - Server framework
- **TypeScript** - Type safety
- **PostgreSQL** - Primary database
- **Prisma** - ORM and migrations
- **bcrypt** - Password hashing
- **jsonwebtoken (JWT)** - Authentication tokens
- **Zod** - Request validation
- **cors** - Cross-origin resource sharing

## Testing

- **Bun Test** - Unit and integration tests (backend API, utilities)
- **Playwright** - E2E tests for critical user flows
  - Mobile viewport testing
  - Touch interaction testing
  - Visual regression testing

## Development Tools

- **ESLint** - Code linting
- **Prettier** - Code formatting

## Deployment

### Frontend
- **Vercel** or **Netlify** (free tier)

### Backend
- **Railway**, **Render**, or **Fly.io** (free tier)

### Database
- **Railway PostgreSQL** or **Supabase** (free tier)

## Why This Stack

- Single language (TypeScript) across frontend and backend
- **Bun** provides fast runtime and eliminates multiple tools (Node + npm + test runner)
- Mobile-friendly by default (React + Tailwind)
- Type safety reduces bugs (TypeScript + Zod)
- **Playwright** ensures actual user experience works on mobile
- Free hosting options available
- Easy to deploy and maintain
- Good documentation and community support
