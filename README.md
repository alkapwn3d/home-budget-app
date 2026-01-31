# Home Budget App

A mobile-first web application for tracking expenses, managing budgets, and visualizing spending patterns.

## Tech Stack

- **Runtime:** Bun
- **Frontend:** React + TypeScript + Vite + TailwindCSS
- **Backend:** Express + TypeScript + Prisma
- **Database:** PostgreSQL
- **Testing:** Bun Test + Playwright

## Project Structure

```
├── backend/          # Express API server
├── frontend/         # React application
├── e2e/             # Playwright E2E tests
└── .kiro/           # Project requirements and documentation
```

## Setup

### Prerequisites

- Bun installed
- PostgreSQL running locally

### Installation

1. Install dependencies:
```bash
bun install
```

2. Set up backend environment:
```bash
cd backend
cp .env.example .env
# Edit .env with your database credentials
```

3. Set up database:
```bash
cd backend
bun run db:push
```

### Development

Run both frontend and backend:
```bash
bun run dev
```

Or run separately:
```bash
# Backend (http://localhost:3000)
bun run dev:backend

# Frontend (http://localhost:5173)
bun run dev:frontend
```

### Testing

```bash
# Backend tests
bun run test:backend

# E2E tests
bun run test:e2e

# E2E tests with UI
bun run test:e2e:ui
```

## Database

```bash
# Generate Prisma client
cd backend && bun run db:generate

# Push schema changes
cd backend && bun run db:push

# Create migration
cd backend && bun run db:migrate

# Open Prisma Studio
cd backend && bun run db:studio
```

## Documentation

See `.kiro/requirements/` for detailed project specifications:
- `overview.md` - Project goals and scope
- `tech-stack.md` - Technology choices
- `features.md` - Feature descriptions
- `database-schema.md` - Database structure
- `api-endpoints.md` - API documentation
- `ui-ux-design.md` - Design guidelines
- `development-plan.md` - Implementation phases
